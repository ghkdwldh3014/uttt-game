const express = require('express');
const Game = require('../models/Game');
const User = require('../models/User');
const router = express.Router();

// Middleware to authenticate JWT token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  const jwt = require('jsonwebtoken');
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

// Create new game
router.post('/create', authenticateToken, async (req, res) => {
  try {
    const { settings } = req.body;
    const userId = req.user.userId;

    // Validate settings
    if (!settings || !settings.mode || !settings.timeControl) {
      return res.status(400).json({ message: 'Game settings are required' });
    }

    // Get user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Create game
    const game = new Game({
      settings,
      players: [{
        id: userId,
        username: user.username,
        rating: user.rating[settings.mode],
        symbol: 'X',
        timeRemaining: getInitialTime(settings.mode, settings.timeControl),
        isActive: true
      }],
      currentPlayer: userId,
      boards: Game.initializeBoards(settings.mode)
    });

    await game.save();

    res.status(201).json({
      message: 'Game created successfully',
      game
    });

  } catch (error) {
    console.error('Create game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Join game
router.post('/join/:gameId', authenticateToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const userId = req.user.userId;

    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    if (game.status !== 'waiting') {
      return res.status(400).json({ message: 'Game is not available for joining' });
    }

    if (game.players.length >= 2) {
      return res.status(400).json({ message: 'Game is full' });
    }

    // Check if user is already in the game
    const existingPlayer = game.players.find(p => p.id.toString() === userId.toString());
    if (existingPlayer) {
      return res.status(400).json({ message: 'You are already in this game' });
    }

    // Get user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Add player to game
    game.players.push({
      id: userId,
      username: user.username,
      rating: user.rating[game.settings.mode],
      symbol: 'O',
      timeRemaining: getInitialTime(game.settings.mode, game.settings.timeControl),
      isActive: true
    });

    // Start game if both players are present
    if (game.players.length === 2) {
      game.status = 'playing';
    }

    await game.save();

    res.json({
      message: 'Joined game successfully',
      game
    });

  } catch (error) {
    console.error('Join game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get game by ID
router.get('/:gameId', authenticateToken, async (req, res) => {
  try {
    const { gameId } = req.params;

    const game = await Game.findById(gameId)
      .populate('players.id', 'username rating')
      .populate('currentPlayer', 'username')
      .populate('winner', 'username');

    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    res.json({ game });
  } catch (error) {
    console.error('Get game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get active games
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status, mode, timeControl } = req.query;
    
    let query = {};
    if (status) query.status = status;
    if (mode) query['settings.mode'] = mode;
    if (timeControl) query['settings.timeControl'] = timeControl;

    const games = await Game.find(query)
      .populate('players.id', 'username rating')
      .populate('currentPlayer', 'username')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ games });
  } catch (error) {
    console.error('Get games error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Make a move
router.post('/:gameId/move', authenticateToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const { boardIndex, cellIndex } = req.body;
    const userId = req.user.userId;

    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    if (game.status !== 'playing') {
      return res.status(400).json({ message: 'Game is not active' });
    }

    if (game.currentPlayer.toString() !== userId.toString()) {
      return res.status(400).json({ message: 'Not your turn' });
    }

    // Validate move
    if (!isValidMove(game, boardIndex, cellIndex)) {
      return res.status(400).json({ message: 'Invalid move' });
    }

    // Make the move
    const player = game.players.find(p => p.id.toString() === userId.toString());
    game.boards[boardIndex][cellIndex] = player.symbol;

    // Add move to history
    game.moves.push({
      playerId: userId,
      boardIndex,
      cellIndex,
      timestamp: new Date(),
      timeUsed: 0 // This would be calculated based on time management
    });

    // Check for win
    const winner = checkWinner(game);
    if (winner) {
      game.status = 'finished';
      game.result = 'win';
      game.winner = winner;
      game.finishedAt = new Date();
    } else if (isGameDraw(game)) {
      game.status = 'finished';
      game.result = 'draw';
      game.finishedAt = new Date();
    } else {
      // Switch to next player
      game.switchPlayer();
    }

    game.lastMoveAt = new Date();
    await game.save();

    res.json({
      message: 'Move made successfully',
      game
    });

  } catch (error) {
    console.error('Make move error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Pause game
router.post('/:gameId/pause', authenticateToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const userId = req.user.userId;

    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    // Check if user is a player in this game
    const player = game.players.find(p => p.id.toString() === userId.toString());
    if (!player) {
      return res.status(403).json({ message: 'You are not a player in this game' });
    }

    await game.pauseGame();

    res.json({ message: 'Game paused successfully' });
  } catch (error) {
    console.error('Pause game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Resume game
router.post('/:gameId/resume', authenticateToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const userId = req.user.userId;

    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    // Check if user is a player in this game
    const player = game.players.find(p => p.id.toString() === userId.toString());
    if (!player) {
      return res.status(403).json({ message: 'You are not a player in this game' });
    }

    await game.resumeGame();

    res.json({ message: 'Game resumed successfully' });
  } catch (error) {
    console.error('Resume game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Leave game
router.post('/:gameId/leave', authenticateToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const userId = req.user.userId;

    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    // Remove player from game
    game.players = game.players.filter(p => p.id.toString() !== userId.toString());

    if (game.players.length === 0) {
      // Delete game if no players left
      await Game.findByIdAndDelete(gameId);
    } else {
      // Update game status
      game.status = 'waiting';
      await game.save();
    }

    res.json({ message: 'Left game successfully' });
  } catch (error) {
    console.error('Leave game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Helper functions
function getInitialTime(mode, timeControl) {
  const timeSettings = {
    UTTT: {
      light: 10,
      hyperbullet: { initial: 10, increment: 0 },
      bullet: { initial: 60, increment: 0 },
      blitz: { initial: 180, increment: 0 },
      rapid: { initial: 600, increment: 0 },
      ordinary: { initial: 1800, increment: 0 }
    },
    STTT: {
      light: 100,
      hyperbullet: { initial: 100, increment: 0 },
      bullet: { initial: 600, increment: 0 },
      blitz: { initial: 1800, increment: 0 },
      rapid: { initial: 6000, increment: 0 },
      ordinary: { initial: 18000, increment: 0 }
    },
    HTTT: {
      light: 1000,
      hyperbullet: { initial: 1000, increment: 0 },
      bullet: { initial: 6000, increment: 0 },
      blitz: { initial: 18000, increment: 0 },
      rapid: { initial: 60000, increment: 0 },
      ordinary: { initial: 180000, increment: 0 }
    }
  };

  const settings = timeSettings[mode];
  if (timeControl === 'light') {
    return settings.light;
  }
  return settings[timeControl].initial;
}

function isValidMove(game, boardIndex, cellIndex) {
  // Check if board index is valid
  if (boardIndex < 0 || boardIndex >= game.boards.length) {
    return false;
  }

  // Check if cell is already occupied
  if (game.boards[boardIndex][cellIndex] !== null) {
    return false;
  }

  // Check active board rule
  if (game.activeBoard !== null && game.activeBoard !== boardIndex) {
    return false;
  }

  return true;
}

function checkWinner(game) {
  // This is a simplified winner check
  // In a real implementation, you would use the game engine logic
  return null;
}

function isGameDraw(game) {
  // This is a simplified draw check
  // In a real implementation, you would use the game engine logic
  return false;
}

module.exports = router;
