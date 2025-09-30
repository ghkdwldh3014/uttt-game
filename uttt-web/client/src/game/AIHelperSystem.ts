// AI Helper System Implementation
import { GameState, Move, PlayerSymbol } from '../types/game';

export interface OpeningBookEntry {
  position: string;
  moves: Move[];
  evaluation: number;
  frequency: number;
}

export interface PuzzlePosition {
  id: string;
  position: string;
  solution: Move[];
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  hint: string;
  explanation: string;
}

export interface PositionAnalysis {
  evaluation: number;
  bestMove: Move | null;
  alternativeMoves: Move[];
  threats: Move[];
  opportunities: Move[];
  blunders: Move[];
  mistakes: Move[];
  inaccuracies: Move[];
}

export interface EndgamePosition {
  position: string;
  result: 'win' | 'loss' | 'draw';
  bestSequence: Move[];
  explanation: string;
}

export class AIHelperSystem {
  private openingBook: Map<string, OpeningBookEntry[]> = new Map();
  private puzzleDatabase: PuzzlePosition[] = [];
  private endgameDatabase: Map<string, EndgamePosition> = new Map();

  constructor() {
    this.initializeOpeningBook();
    this.initializePuzzleDatabase();
    this.initializeEndgameDatabase();
  }

  // Opening Book Implementation
  private initializeOpeningBook(): void {
    // UTTT Opening Book
    const utttOpenings: OpeningBookEntry[] = [
      {
        position: 'empty',
        moves: [
          { playerId: 'ai', boardIndex: 4, cellIndex: 4, timestamp: 0, timeUsed: 0 }
        ],
        evaluation: 0,
        frequency: 0.8
      },
      {
        position: 'center_taken',
        moves: [
          { playerId: 'ai', boardIndex: 0, cellIndex: 0, timestamp: 0, timeUsed: 0 },
          { playerId: 'ai', boardIndex: 2, cellIndex: 2, timestamp: 0, timeUsed: 0 },
          { playerId: 'ai', boardIndex: 6, cellIndex: 6, timestamp: 0, timeUsed: 0 },
          { playerId: 'ai', boardIndex: 8, cellIndex: 8, timestamp: 0, timeUsed: 0 }
        ],
        evaluation: 0.1,
        frequency: 0.6
      }
    ];

    this.openingBook.set('UTTT', utttOpenings);

    // STTT Opening Book (simplified)
    const stttOpenings: OpeningBookEntry[] = [
      {
        position: 'empty',
        moves: [
          { playerId: 'ai', boardIndex: 40, cellIndex: 4, timestamp: 0, timeUsed: 0 }
        ],
        evaluation: 0,
        frequency: 0.7
      }
    ];

    this.openingBook.set('STTT', stttOpenings);
  }

  // Get opening book suggestion
  getOpeningSuggestion(gameState: GameState, position: string): Move | null {
    const openings = this.openingBook.get(gameState.settings.mode);
    if (!openings) return null;

    const matchingOpening = openings.find(opening => 
      opening.position === position || opening.position === 'empty'
    );

    if (matchingOpening && matchingOpening.moves.length > 0) {
      // Return a random move from the opening based on frequency
      const random = Math.random();
      if (random < matchingOpening.frequency) {
        return matchingOpening.moves[0];
      }
    }

    return null;
  }

  // Puzzle Database Implementation
  private initializePuzzleDatabase(): void {
    this.puzzleDatabase = [
      {
        id: 'puzzle_001',
        position: 'uttt_win_in_one',
        solution: [
          { playerId: 'ai', boardIndex: 0, cellIndex: 0, timestamp: 0, timeUsed: 0 }
        ],
        difficulty: 'easy',
        hint: '한 수로 승리를 확정지을 수 있습니다.',
        explanation: '이 수를 두면 3개의 보드에서 동시에 승리할 수 있습니다.'
      },
      {
        id: 'puzzle_002',
        position: 'uttt_block_win',
        solution: [
          { playerId: 'ai', boardIndex: 1, cellIndex: 1, timestamp: 0, timeUsed: 0 }
        ],
        difficulty: 'medium',
        hint: '상대방의 승리를 막아야 합니다.',
        explanation: '상대방이 다음 수에 승리할 수 있는 위치를 막아야 합니다.'
      },
      {
        id: 'puzzle_003',
        position: 'uttt_complex_tactic',
        solution: [
          { playerId: 'ai', boardIndex: 2, cellIndex: 2, timestamp: 0, timeUsed: 0 },
          { playerId: 'ai', boardIndex: 6, cellIndex: 6, timestamp: 0, timeUsed: 0 }
        ],
        difficulty: 'hard',
        hint: '복잡한 전술적 시퀀스가 필요합니다.',
        explanation: '두 수의 연속으로 상대방을 압박하고 우위를 확보할 수 있습니다.'
      },
      {
        id: 'puzzle_004',
        position: 'uttt_master_level',
        solution: [
          { playerId: 'ai', boardIndex: 3, cellIndex: 3, timestamp: 0, timeUsed: 0 },
          { playerId: 'ai', boardIndex: 4, cellIndex: 4, timestamp: 0, timeUsed: 0 },
          { playerId: 'ai', boardIndex: 5, cellIndex: 5, timestamp: 0, timeUsed: 0 }
        ],
        difficulty: 'expert',
        hint: '마스터급 플레이어만이 찾을 수 있는 수입니다.',
        explanation: '세 수의 정교한 시퀀스로 게임을 완전히 지배할 수 있습니다.'
      }
    ];
  }

  // Get daily puzzle
  getDailyPuzzle(): PuzzlePosition | null {
    const today = new Date().toDateString();
    const puzzleIndex = this.hashString(today) % this.puzzleDatabase.length;
    return this.puzzleDatabase[puzzleIndex];
  }

  // Get puzzle by difficulty
  getPuzzleByDifficulty(difficulty: string): PuzzlePosition[] {
    return this.puzzleDatabase.filter(puzzle => puzzle.difficulty === difficulty);
  }

  // Position Analysis Implementation
  analyzePosition(gameState: GameState): PositionAnalysis {
    const analysis: PositionAnalysis = {
      evaluation: 0,
      bestMove: null,
      alternativeMoves: [],
      threats: [],
      opportunities: [],
      blunders: [],
      mistakes: [],
      inaccuracies: []
    };

    // Simple evaluation based on board control
    analysis.evaluation = this.evaluatePosition(gameState);
    
    // Find best move
    analysis.bestMove = this.findBestMove(gameState);
    
    // Find alternative moves
    analysis.alternativeMoves = this.findAlternativeMoves(gameState);
    
    // Find threats and opportunities
    analysis.threats = this.findThreats(gameState);
    analysis.opportunities = this.findOpportunities(gameState);

    return analysis;
  }

  // Evaluate position strength
  private evaluatePosition(gameState: GameState): number {
    let evaluation = 0;
    
    // Count controlled boards
    for (let i = 0; i < gameState.boards.length; i++) {
      const boardWinner = this.checkBoardWinner(gameState.boards[i]);
      if (boardWinner === 'X') evaluation += 1;
      else if (boardWinner === 'O') evaluation -= 1;
      else {
        // Evaluate board control
        evaluation += this.evaluateBoardControl(gameState.boards[i]);
      }
    }

    return evaluation;
  }

  // Find best move using simple heuristics
  private findBestMove(gameState: GameState): Move | null {
    const availableMoves = this.getAvailableMoves(gameState);
    let bestMove: Move | null = null;
    let bestScore = -Infinity;

    for (const move of availableMoves) {
      const score = this.evaluateMove(gameState, move);
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }

    return bestMove;
  }

  // Evaluate a specific move
  private evaluateMove(gameState: GameState, move: Move): number {
    // Create a copy of the game state
    const testState = JSON.parse(JSON.stringify(gameState));
    
    // Make the move
    testState.boards[move.boardIndex][move.cellIndex] = 'X';
    
    // Evaluate the resulting position
    return this.evaluatePosition(testState);
  }

  // Find alternative moves
  private findAlternativeMoves(gameState: GameState): Move[] {
    const availableMoves = this.getAvailableMoves(gameState);
    const moveScores = availableMoves.map(move => ({
      move,
      score: this.evaluateMove(gameState, move)
    }));

    // Sort by score and return top 3 alternatives
    moveScores.sort((a, b) => b.score - a.score);
    return moveScores.slice(1, 4).map(item => item.move);
  }

  // Find threats (opponent's winning moves)
  private findThreats(gameState: GameState): Move[] {
    const threats: Move[] = [];
    const availableMoves = this.getAvailableMoves(gameState);

    for (const move of availableMoves) {
      const testState = JSON.parse(JSON.stringify(gameState));
      testState.boards[move.boardIndex][move.cellIndex] = 'O';
      
      if (this.checkBoardWinner(testState.boards[move.boardIndex]) === 'O') {
        threats.push(move);
      }
    }

    return threats;
  }

  // Find opportunities (our winning moves)
  private findOpportunities(gameState: GameState): Move[] {
    const opportunities: Move[] = [];
    const availableMoves = this.getAvailableMoves(gameState);

    for (const move of availableMoves) {
      const testState = JSON.parse(JSON.stringify(gameState));
      testState.boards[move.boardIndex][move.cellIndex] = 'X';
      
      if (this.checkBoardWinner(testState.boards[move.boardIndex]) === 'X') {
        opportunities.push(move);
      }
    }

    return opportunities;
  }

  // Endgame Database Implementation
  private initializeEndgameDatabase(): void {
    // Simple endgame positions
    this.endgameDatabase.set('uttt_2_boards_controlled', {
      position: 'two_boards_controlled',
      result: 'win',
      bestSequence: [
        { playerId: 'ai', boardIndex: 0, cellIndex: 0, timestamp: 0, timeUsed: 0 }
      ],
      explanation: '두 개의 보드를 통제하고 있으므로 승리가 확실합니다.'
    });
  }

  // Get endgame analysis
  getEndgameAnalysis(position: string): EndgamePosition | null {
    return this.endgameDatabase.get(position) || null;
  }

  // Blunder Detection
  detectBlunders(gameState: GameState, lastMove: Move): {
    isBlunder: boolean;
    severity: 'blunder' | 'mistake' | 'inaccuracy' | 'good';
    betterMoves: Move[];
    explanation: string;
  } {
    const analysis = this.analyzePosition(gameState);
    const moveScore = this.evaluateMove(gameState, lastMove);
    const bestMoveScore = analysis.bestMove ? this.evaluateMove(gameState, analysis.bestMove) : 0;
    
    const scoreDifference = bestMoveScore - moveScore;
    
    if (scoreDifference > 2) {
      return {
        isBlunder: true,
        severity: 'blunder',
        betterMoves: analysis.alternativeMoves.slice(0, 2),
        explanation: '이 수는 심각한 실수입니다. 더 나은 수가 있었습니다.'
      };
    } else if (scoreDifference > 1) {
      return {
        isBlunder: true,
        severity: 'mistake',
        betterMoves: analysis.alternativeMoves.slice(0, 1),
        explanation: '이 수는 실수입니다. 개선의 여지가 있습니다.'
      };
    } else if (scoreDifference > 0.5) {
      return {
        isBlunder: true,
        severity: 'inaccuracy',
        betterMoves: analysis.alternativeMoves.slice(0, 1),
        explanation: '이 수는 부정확합니다. 더 정확한 수가 있었습니다.'
      };
    } else {
      return {
        isBlunder: false,
        severity: 'good',
        betterMoves: [],
        explanation: '좋은 수입니다!'
      };
    }
  }

  // Helper methods
  private getAvailableMoves(gameState: GameState): Move[] {
    const moves: Move[] = [];
    
    for (let boardIndex = 0; boardIndex < gameState.boards.length; boardIndex++) {
      for (let cellIndex = 0; cellIndex < 9; cellIndex++) {
        if (gameState.boards[boardIndex][cellIndex] === null) {
          moves.push({
            playerId: 'ai',
            boardIndex,
            cellIndex,
            timestamp: 0,
            timeUsed: 0
          });
        }
      }
    }
    
    return moves;
  }

  private checkBoardWinner(board: PlayerSymbol[]): PlayerSymbol | null {
    // Check rows
    for (let i = 0; i < 3; i++) {
      const rowStart = i * 3;
      if (board[rowStart] && board[rowStart] === board[rowStart + 1] && board[rowStart + 1] === board[rowStart + 2]) {
        return board[rowStart];
      }
    }

    // Check columns
    for (let i = 0; i < 3; i++) {
      if (board[i] && board[i] === board[i + 3] && board[i + 3] === board[i + 6]) {
        return board[i];
      }
    }

    // Check diagonals
    if (board[0] && board[0] === board[4] && board[4] === board[8]) {
      return board[0];
    }
    if (board[2] && board[2] === board[4] && board[4] === board[6]) {
      return board[2];
    }

    return null;
  }

  private evaluateBoardControl(board: PlayerSymbol[]): number {
    let control = 0;
    
    // Count pieces
    const xCount = board.filter(cell => cell === 'X').length;
    const oCount = board.filter(cell => cell === 'O').length;
    
    control += (xCount - oCount) * 0.1;
    
    // Check for threats
    for (let i = 0; i < 3; i++) {
      const rowStart = i * 3;
      const row = [board[rowStart], board[rowStart + 1], board[rowStart + 2]];
      control += this.evaluateLine(row);
    }
    
    return control;
  }

  private evaluateLine(line: PlayerSymbol[]): number {
    const xCount = line.filter(cell => cell === 'X').length;
    const oCount = line.filter(cell => cell === 'O').length;
    const emptyCount = line.filter(cell => cell === null).length;
    
    if (xCount === 2 && emptyCount === 1) return 0.5;
    if (oCount === 2 && emptyCount === 1) return -0.5;
    if (xCount === 1 && emptyCount === 2) return 0.1;
    if (oCount === 1 && emptyCount === 2) return -0.1;
    
    return 0;
  }

  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  }
}
