// Game Variants Implementation
import { GameState, GameVariant, PlayerSymbol } from '../types/game';
import { UTTTGameEngine } from './UTTTEngine';

export class GameVariantEngine {
  private baseEngine: UTTTGameEngine;
  private gameState: GameState;

  constructor(gameState: GameState) {
    this.gameState = gameState;
    this.baseEngine = new UTTTGameEngine(gameState);
  }

  // Tag Team Variant: Players switch every turn
  handleTagTeamMove(boardIndex: number, cellIndex: number, playerId: string): boolean {
    // In tag team, the move is made by the current player
    const success = this.baseEngine.makeMove(boardIndex, cellIndex, playerId);
    
    if (success) {
      // Switch to the other player for the next turn
      const otherPlayer = this.gameState.players.find(p => p.id !== playerId);
      if (otherPlayer) {
        this.gameState.currentPlayer = otherPlayer.id;
      }
    }
    
    return success;
  }

  // Countdown Chaos: Random moves when time runs out
  handleCountdownChaosMove(boardIndex: number, cellIndex: number, playerId: string): boolean {
    const success = this.baseEngine.makeMove(boardIndex, cellIndex, playerId);
    
    if (success) {
      // Reduce countdown time for next turn
      const reductionPercent = this.gameState.settings.mode === 'UTTT' ? 0.03 : 0.003;
      const player = this.gameState.players.find(p => p.id === playerId);
      if (player) {
        player.timeRemaining = Math.max(0, player.timeRemaining * (1 - reductionPercent));
      }
    }
    
    return success;
  }

  // Time Thief: Special squares that steal opponent's time
  handleTimeThiefMove(boardIndex: number, cellIndex: number, playerId: string): boolean {
    const success = this.baseEngine.makeMove(boardIndex, cellIndex, playerId);
    
    if (success) {
      // Check if this is a time thief square
      if (this.isTimeThiefSquare(boardIndex, cellIndex)) {
        const player = this.gameState.players.find(p => p.id === playerId);
        const opponent = this.gameState.players.find(p => p.id !== playerId);
        
        if (player && opponent) {
          const stolenTime = opponent.timeRemaining * 0.25;
          player.timeRemaining += stolenTime;
          opponent.timeRemaining -= stolenTime;
        }
      }
    }
    
    return success;
  }

  // Check if a square is a time thief square
  private isTimeThiefSquare(boardIndex: number, cellIndex: number): boolean {
    // Define time thief squares based on game mode
    const timeThiefSquares = this.getTimeThiefSquares();
    return timeThiefSquares.some(square => 
      square.boardIndex === boardIndex && square.cellIndex === cellIndex
    );
  }

  // Get time thief squares for current game mode
  private getTimeThiefSquares(): { boardIndex: number; cellIndex: number }[] {
    const squares: { boardIndex: number; cellIndex: number }[] = [];
    
    if (this.gameState.settings.mode === 'UTTT') {
      // 18 time thief squares for UTTT
      for (let i = 0; i < 18; i++) {
        squares.push({
          boardIndex: Math.floor(Math.random() * 9),
          cellIndex: Math.floor(Math.random() * 9)
        });
      }
    } else if (this.gameState.settings.mode === 'STTT') {
      // 162 time thief squares for STTT
      for (let i = 0; i < 162; i++) {
        squares.push({
          boardIndex: Math.floor(Math.random() * 81),
          cellIndex: Math.floor(Math.random() * 9)
        });
      }
    }
    
    return squares;
  }

  // Dice Roll: Random board selection each turn
  handleDiceRollMove(boardIndex: number, cellIndex: number, playerId: string): boolean {
    // In dice roll, the board is determined by dice roll
    const availableBoards = this.getAvailableBoards();
    const randomBoard = availableBoards[Math.floor(Math.random() * availableBoards.length)];
    
    // Override the boardIndex with the dice roll result
    return this.baseEngine.makeMove(randomBoard, cellIndex, playerId);
  }

  // Swap Mode: Players swap roles every 5 turns
  handleSwapModeMove(boardIndex: number, cellIndex: number, playerId: string): boolean {
    const success = this.baseEngine.makeMove(boardIndex, cellIndex, playerId);
    
    if (success) {
      // Check if it's time to swap (every 5 moves)
      if (this.gameState.moves.length % 5 === 0) {
        this.swapPlayerRoles();
      }
    }
    
    return success;
  }

  // Swap X and O roles between players
  private swapPlayerRoles(): void {
    const players = this.gameState.players;
    if (players.length === 2) {
      const tempSymbol = players[0].symbol;
      players[0].symbol = players[1].symbol;
      players[1].symbol = tempSymbol;
    }
  }

  // Get available boards for dice roll
  private getAvailableBoards(): number[] {
    const availableBoards: number[] = [];
    
    for (let i = 0; i < this.gameState.boards.length; i++) {
      const boardWinner = this.baseEngine['checkBoardWinner'](i);
      const isBoardFull = this.gameState.boards[i].every(cell => cell !== null);
      
      if (!boardWinner && !isBoardFull) {
        availableBoards.push(i);
      }
    }
    
    return availableBoards;
  }

  // Main move handler that routes to appropriate variant
  makeMove(boardIndex: number, cellIndex: number, playerId: string): boolean {
    switch (this.gameState.settings.variant) {
      case 'tagTeam':
        return this.handleTagTeamMove(boardIndex, cellIndex, playerId);
      case 'countdownChaos':
        return this.handleCountdownChaosMove(boardIndex, cellIndex, playerId);
      case 'timeThief':
        return this.handleTimeThiefMove(boardIndex, cellIndex, playerId);
      case 'diceRoll':
        return this.handleDiceRollMove(boardIndex, cellIndex, playerId);
      case 'swapMode':
        return this.handleSwapModeMove(boardIndex, cellIndex, playerId);
      default:
        return this.baseEngine.makeMove(boardIndex, cellIndex, playerId);
    }
  }

  // Get variant-specific game state
  getVariantState(): any {
    switch (this.gameState.settings.variant) {
      case 'timeThief':
        return {
          timeThiefSquares: this.getTimeThiefSquares()
        };
      case 'diceRoll':
        return {
          availableBoards: this.getAvailableBoards()
        };
      case 'swapMode':
        return {
          movesUntilSwap: 5 - (this.gameState.moves.length % 5)
        };
      default:
        return {};
    }
  }
}
