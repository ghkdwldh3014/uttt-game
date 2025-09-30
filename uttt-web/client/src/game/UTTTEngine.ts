// Ultimate Tic Tac Toe Game Engine
import { GameState, PlayerSymbol, Move, GameMode, GameVariant } from '../types/game';

export class UTTTGameEngine {
  private gameState: GameState;
  private boardSize: number;

  constructor(gameState: GameState) {
    this.gameState = gameState;
    this.boardSize = this.getBoardSize(gameState.settings.mode);
  }

  private getBoardSize(mode: GameMode): number {
    switch (mode) {
      case 'UTTT': return 9; // 3x3 boards
      case 'STTT': return 81; // 9x9 boards  
      case 'HTTT': return 729; // 27x27 boards
      default: return 9;
    }
  }

  // Initialize empty boards
  initializeBoards(): PlayerSymbol[][] {
    const boards: PlayerSymbol[][] = [];
    for (let i = 0; i < this.boardSize; i++) {
      boards[i] = new Array(9).fill(null);
    }
    return boards;
  }

  // Check if a move is valid
  isValidMove(boardIndex: number, cellIndex: number, playerId: string): boolean {
    // Check if it's the player's turn
    if (this.gameState.currentPlayer !== playerId) {
      return false;
    }

    // Check if the game is still ongoing
    if (this.gameState.status !== 'playing') {
      return false;
    }

    // Check if the board index is valid
    if (boardIndex < 0 || boardIndex >= this.boardSize) {
      return false;
    }

    // Check if the cell is already occupied
    if (this.gameState.boards[boardIndex][cellIndex] !== null) {
      return false;
    }

    // Check active board rule (if applicable)
    if (this.gameState.activeBoard !== null && this.gameState.activeBoard !== boardIndex) {
      return false;
    }

    return true;
  }

  // Make a move
  makeMove(boardIndex: number, cellIndex: number, playerId: string): boolean {
    if (!this.isValidMove(boardIndex, cellIndex, playerId)) {
      return false;
    }

    const player = this.gameState.players.find(p => p.id === playerId);
    if (!player) return false;

    // Place the move
    this.gameState.boards[boardIndex][cellIndex] = player.symbol;

    // Record the move
    const move: Move = {
      playerId,
      boardIndex,
      cellIndex,
      timestamp: Date.now(),
      timeUsed: 0 // Will be calculated by time management
    };
    this.gameState.moves.push(move);

    // Check for win in this board
    const boardWinner = this.checkBoardWinner(boardIndex);
    if (boardWinner) {
      // Mark this board as won
      this.gameState.boards[boardIndex] = new Array(9).fill(boardWinner);
    }

    // Check for overall game win
    const gameWinner = this.checkGameWinner();
    if (gameWinner) {
      this.gameState.winner = gameWinner;
      this.gameState.status = 'finished';
      this.gameState.result = 'win';
    } else if (this.isGameDraw()) {
      this.gameState.status = 'finished';
      this.gameState.result = 'draw';
    } else {
      // Determine next active board
      this.gameState.activeBoard = this.getNextActiveBoard(cellIndex);
      
      // Switch to next player
      this.gameState.currentPlayer = this.gameState.players.find(p => p.id !== playerId)?.id || '';
    }

    this.gameState.lastMoveAt = Date.now();
    return true;
  }

  // Check if a specific board has a winner
  private checkBoardWinner(boardIndex: number): PlayerSymbol | null {
    const board = this.gameState.boards[boardIndex];
    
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

  // Check for overall game winner
  private checkGameWinner(): string | null {
    // Create a meta-board representing the state of each sub-board
    const metaBoard: PlayerSymbol[] = new Array(this.boardSize).fill(null);
    
    for (let i = 0; i < this.boardSize; i++) {
      const boardWinner = this.checkBoardWinner(i);
      metaBoard[i] = boardWinner;
    }

    // Check meta-board for winner using standard tic-tac-toe logic
    return this.checkMetaBoardWinner(metaBoard);
  }

  // Check meta-board for winner
  private checkMetaBoardWinner(metaBoard: PlayerSymbol[]): string | null {
    const size = Math.sqrt(this.boardSize);
    
    // Check rows
    for (let i = 0; i < size; i++) {
      const rowStart = i * size;
      if (metaBoard[rowStart] && 
          metaBoard[rowStart] === metaBoard[rowStart + 1] && 
          metaBoard[rowStart + 1] === metaBoard[rowStart + 2]) {
        return this.gameState.players.find(p => p.symbol === metaBoard[rowStart])?.id || null;
      }
    }

    // Check columns
    for (let i = 0; i < size; i++) {
      if (metaBoard[i] && 
          metaBoard[i] === metaBoard[i + size] && 
          metaBoard[i + size] === metaBoard[i + 2 * size]) {
        return this.gameState.players.find(p => p.symbol === metaBoard[i])?.id || null;
      }
    }

    // Check diagonals
    if (metaBoard[0] && 
        metaBoard[0] === metaBoard[size + 1] && 
        metaBoard[size + 1] === metaBoard[2 * size + 2]) {
      return this.gameState.players.find(p => p.symbol === metaBoard[0])?.id || null;
    }
    
    if (metaBoard[size - 1] && 
        metaBoard[size - 1] === metaBoard[2 * size - 1] && 
        metaBoard[2 * size - 1] === metaBoard[3 * size - 3]) {
      return this.gameState.players.find(p => p.symbol === metaBoard[size - 1])?.id || null;
    }

    return null;
  }

  // Check if game is a draw
  private isGameDraw(): boolean {
    // Check if all boards are full or won
    for (let i = 0; i < this.boardSize; i++) {
      const boardWinner = this.checkBoardWinner(i);
      if (!boardWinner && this.gameState.boards[i].every(cell => cell !== null)) {
        continue; // Board is full but no winner
      }
      if (!boardWinner) {
        return false; // At least one board is still playable
      }
    }
    
    // If we reach here, all boards are either won or full
    // Check if there's a meta-board winner
    return this.checkGameWinner() === null;
  }

  // Determine next active board based on the move
  private getNextActiveBoard(cellIndex: number): number | null {
    // In UTTT, the next active board is determined by the cell index of the previous move
    // If the target board is already won or full, player can choose any available board
    
    const targetBoard = cellIndex;
    
    // Check if target board is available
    if (targetBoard >= 0 && targetBoard < this.boardSize) {
      const boardWinner = this.checkBoardWinner(targetBoard);
      const isBoardFull = this.gameState.boards[targetBoard].every(cell => cell !== null);
      
      if (!boardWinner && !isBoardFull) {
        return targetBoard;
      }
    }
    
    // If target board is not available, return null (player can choose any available board)
    return null;
  }

  // Get available moves for current player
  getAvailableMoves(playerId: string): { boardIndex: number; cellIndex: number }[] {
    if (this.gameState.currentPlayer !== playerId || this.gameState.status !== 'playing') {
      return [];
    }

    const moves: { boardIndex: number; cellIndex: number }[] = [];
    
    // Determine which boards are available
    const availableBoards = this.gameState.activeBoard !== null 
      ? [this.gameState.activeBoard]
      : Array.from({ length: this.boardSize }, (_, i) => i).filter(i => {
          const boardWinner = this.checkBoardWinner(i);
          const isBoardFull = this.gameState.boards[i].every(cell => cell !== null);
          return !boardWinner && !isBoardFull;
        });

    // Get available cells in each available board
    for (const boardIndex of availableBoards) {
      for (let cellIndex = 0; cellIndex < 9; cellIndex++) {
        if (this.gameState.boards[boardIndex][cellIndex] === null) {
          moves.push({ boardIndex, cellIndex });
        }
      }
    }

    return moves;
  }

  // Get current game state
  getGameState(): GameState {
    return { ...this.gameState };
  }

  // Update game state (for external modifications)
  updateGameState(updates: Partial<GameState>): void {
    this.gameState = { ...this.gameState, ...updates };
  }
}
