const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  settings: {
    mode: { type: String, enum: ['UTTT', 'STTT', 'HTTT'], required: true },
    timeControl: { type: String, enum: ['light', 'hyperbullet', 'bullet', 'blitz', 'rapid', 'ordinary'], required: true },
    variant: { type: String, enum: ['classic', 'tagTeam', 'countdownChaos', 'timeThief', 'diceRoll', 'swapMode'], default: 'classic' },
    rated: { type: Boolean, default: true },
    timeSettings: {
      light: Number,
      hyperbullet: { initial: Number, increment: Number },
      bullet: { initial: Number, increment: Number },
      blitz: { initial: Number, increment: Number },
      rapid: { initial: Number, increment: Number },
      ordinary: { initial: Number, increment: Number }
    }
  },
  players: [{
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: { type: String, required: true },
    rating: { type: Number, required: true },
    symbol: { type: String, enum: ['X', 'O'], required: true },
    timeRemaining: { type: Number, required: true },
    isActive: { type: Boolean, default: true }
  }],
  currentPlayer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['waiting', 'playing', 'finished', 'paused'], default: 'waiting' },
  moves: [{
    playerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    boardIndex: { type: Number, required: true },
    cellIndex: { type: Number, required: true },
    timestamp: { type: Date, default: Date.now },
    timeUsed: { type: Number, default: 0 }
  }],
  boards: [[[String]]], // 3D array for game boards
  activeBoard: { type: Number, default: null },
  winner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  result: { type: String, enum: ['win', 'draw', 'ongoing'], default: 'ongoing' },
  createdAt: { type: Date, default: Date.now },
  lastMoveAt: { type: Date, default: Date.now },
  finishedAt: { type: Date, default: null },
  analysis: {
    accuracy: Number,
    blunders: Number,
    mistakes: Number,
    inaccuracies: Number,
    bestMove: String,
    worstMove: String,
    opening: String,
    timeUsage: {
      average: Number,
      total: Number,
      efficiency: Number
    }
  },
  chat: [{
    playerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    message: String,
    timestamp: { type: Date, default: Date.now }
  }],
  spectators: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isPrivate: { type: Boolean, default: false },
  joinCode: { type: String, default: null }
}, {
  timestamps: true
});

// Indexes
gameSchema.index({ status: 1 });
gameSchema.index({ 'players.id': 1 });
gameSchema.index({ createdAt: -1 });
gameSchema.index({ finishedAt: -1 });

// Virtual for game duration
gameSchema.virtual('duration').get(function() {
  if (this.finishedAt) {
    return this.finishedAt - this.createdAt;
  }
  return Date.now() - this.createdAt;
});

// Method to add a move
gameSchema.methods.addMove = function(playerId, boardIndex, cellIndex, timeUsed = 0) {
  const move = {
    playerId,
    boardIndex,
    cellIndex,
    timestamp: new Date(),
    timeUsed
  };
  
  this.moves.push(move);
  this.lastMoveAt = new Date();
  
  return this.save();
};

// Method to update player time
gameSchema.methods.updatePlayerTime = function(playerId, timeRemaining) {
  const player = this.players.find(p => p.id.toString() === playerId.toString());
  if (player) {
    player.timeRemaining = timeRemaining;
  }
  return this.save();
};

// Method to switch current player
gameSchema.methods.switchPlayer = function() {
  const currentPlayerIndex = this.players.findIndex(p => p.id.toString() === this.currentPlayer.toString());
  const nextPlayerIndex = (currentPlayerIndex + 1) % this.players.length;
  this.currentPlayer = this.players[nextPlayerIndex].id;
  return this.save();
};

// Method to finish game
gameSchema.methods.finishGame = function(winnerId = null, result = 'draw') {
  this.status = 'finished';
  this.result = result;
  this.winner = winnerId;
  this.finishedAt = new Date();
  return this.save();
};

// Method to pause game
gameSchema.methods.pauseGame = function() {
  this.status = 'paused';
  return this.save();
};

// Method to resume game
gameSchema.methods.resumeGame = function() {
  this.status = 'playing';
  return this.save();
};

// Method to add spectator
gameSchema.methods.addSpectator = function(userId) {
  if (!this.spectators.includes(userId)) {
    this.spectators.push(userId);
  }
  return this.save();
};

// Method to remove spectator
gameSchema.methods.removeSpectator = function(userId) {
  this.spectators = this.spectators.filter(id => id.toString() !== userId.toString());
  return this.save();
};

// Method to add chat message
gameSchema.methods.addChatMessage = function(playerId, message) {
  this.chat.push({
    playerId,
    message,
    timestamp: new Date()
  });
  return this.save();
};

// Static method to find active games
gameSchema.statics.findActiveGames = function() {
  return this.find({ status: { $in: ['waiting', 'playing'] } })
    .populate('players.id', 'username rating')
    .populate('currentPlayer', 'username')
    .sort({ createdAt: -1 });
};

// Static method to find games by player
gameSchema.statics.findByPlayer = function(playerId) {
  return this.find({ 'players.id': playerId })
    .populate('players.id', 'username rating')
    .populate('winner', 'username')
    .sort({ createdAt: -1 });
};

// Static method to create new game
gameSchema.statics.createGame = function(settings, players) {
  const game = new this({
    settings,
    players,
    currentPlayer: players[0].id,
    boards: this.initializeBoards(settings.mode)
  });
  
  return game.save();
};

// Static method to initialize boards based on game mode
gameSchema.statics.initializeBoards = function(mode) {
  let boardCount;
  switch (mode) {
    case 'UTTT':
      boardCount = 9;
      break;
    case 'STTT':
      boardCount = 81;
      break;
    case 'HTTT':
      boardCount = 729;
      break;
    default:
      boardCount = 9;
  }
  
  const boards = [];
  for (let i = 0; i < boardCount; i++) {
    boards[i] = new Array(9).fill(null);
  }
  
  return boards;
};

module.exports = mongoose.model('Game', gameSchema);
