// Time Management System
import { GameState, TimeControl, GameMode, Player } from '../types/game';
import { TIME_CONTROLS } from '../types/game';

export class TimeManager {
  private gameState: GameState;
  private timeouts: Map<string, NodeJS.Timeout> = new Map();
  private intervals: Map<string, NodeJS.Timeout> = new Map();

  constructor(gameState: GameState) {
    this.gameState = gameState;
  }

  // Initialize player times based on time control
  initializePlayerTimes(): void {
    const timeControl = this.gameState.settings.timeControl;
    const mode = this.gameState.settings.mode;
    const timeSettings = TIME_CONTROLS[mode];

    this.gameState.players.forEach(player => {
      switch (timeControl) {
        case 'light':
          player.timeRemaining = timeSettings.light;
          break;
        case 'hyperbullet':
        case 'bullet':
        case 'blitz':
        case 'rapid':
        case 'ordinary':
          player.timeRemaining = timeSettings[timeControl].initial;
          break;
      }
    });
  }

  // Start the game timer
  startGameTimer(): void {
    if (this.gameState.status !== 'playing') return;

    // Start countdown for current player
    this.startPlayerTimer(this.gameState.currentPlayer);
  }

  // Start timer for a specific player
  private startPlayerTimer(playerId: string): void {
    const player = this.gameState.players.find(p => p.id === playerId);
    if (!player || this.gameState.status !== 'playing') return;

    // Clear any existing timer for this player
    this.clearPlayerTimer(playerId);

    // Start countdown
    const timer = setInterval(() => {
      player.timeRemaining = Math.max(0, player.timeRemaining - 1);
      
      // Check for time out
      if (player.timeRemaining <= 0) {
        this.handleTimeOut(playerId);
      }
    }, 1000);

    this.intervals.set(playerId, timer);
  }

  // Stop timer for a specific player
  private stopPlayerTimer(playerId: string): void {
    this.clearPlayerTimer(playerId);
  }

  // Clear timer for a specific player
  private clearPlayerTimer(playerId: string): void {
    const timer = this.intervals.get(playerId);
    if (timer) {
      clearInterval(timer);
      this.intervals.delete(playerId);
    }
  }

  // Handle time out for a player
  private handleTimeOut(playerId: string): void {
    this.stopPlayerTimer(playerId);
    
    // Determine winner (the other player)
    const winner = this.gameState.players.find(p => p.id !== playerId);
    if (winner) {
      this.gameState.winner = winner.id;
      this.gameState.status = 'finished';
      this.gameState.result = 'win';
    }
  }

  // Handle move time calculation
  handleMove(playerId: string, moveStartTime: number): void {
    const player = this.gameState.players.find(p => p.id === playerId);
    if (!player) return;

    const moveTime = Date.now() - moveStartTime;
    const timeUsed = Math.floor(moveTime / 1000); // Convert to seconds
    
    // Deduct time used
    player.timeRemaining = Math.max(0, player.timeRemaining - timeUsed);

    // Add increment if applicable
    const timeControl = this.gameState.settings.timeControl;
    const mode = this.gameState.settings.mode;
    const timeSettings = TIME_CONTROLS[mode];
    
    if (timeSettings[timeControl]?.increment) {
      player.timeRemaining += timeSettings[timeControl].increment;
    }

    // Switch to next player
    this.switchToNextPlayer();
  }

  // Switch to next player
  private switchToNextPlayer(): void {
    // Stop current player's timer
    this.stopPlayerTimer(this.gameState.currentPlayer);

    // Switch to next player
    const currentPlayerIndex = this.gameState.players.findIndex(p => p.id === this.gameState.currentPlayer);
    const nextPlayerIndex = (currentPlayerIndex + 1) % this.gameState.players.length;
    this.gameState.currentPlayer = this.gameState.players[nextPlayerIndex].id;

    // Start next player's timer
    this.startPlayerTimer(this.gameState.currentPlayer);
  }

  // Pause the game
  pauseGame(): void {
    this.gameState.status = 'paused';
    this.gameState.players.forEach(player => {
      this.stopPlayerTimer(player.id);
    });
  }

  // Resume the game
  resumeGame(): void {
    if (this.gameState.status === 'paused') {
      this.gameState.status = 'playing';
      this.startPlayerTimer(this.gameState.currentPlayer);
    }
  }

  // Get time remaining for a player
  getTimeRemaining(playerId: string): number {
    const player = this.gameState.players.find(p => p.id === playerId);
    return player ? player.timeRemaining : 0;
  }

  // Format time for display
  formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    } else {
      return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }
  }

  // Check if player is in time trouble
  isTimeTrouble(playerId: string): boolean {
    const timeRemaining = this.getTimeRemaining(playerId);
    const timeControl = this.gameState.settings.timeControl;
    
    // Define time trouble thresholds based on time control
    const thresholds = {
      light: 3,
      hyperbullet: 3,
      bullet: 10,
      blitz: 30,
      rapid: 60,
      ordinary: 300
    };

    return timeRemaining <= thresholds[timeControl];
  }

  // Clean up all timers
  cleanup(): void {
    this.intervals.forEach(timer => clearInterval(timer));
    this.timeouts.forEach(timer => clearTimeout(timer));
    this.intervals.clear();
    this.timeouts.clear();
  }

  // Get time control display name
  getTimeControlDisplayName(timeControl: TimeControl): string {
    const names = {
      light: '빛',
      hyperbullet: '하이퍼불렛',
      bullet: '불렛',
      blitz: '블리츠',
      rapid: '래피드',
      ordinary: '오디너리'
    };
    return names[timeControl];
  }

  // Get time control description
  getTimeControlDescription(timeControl: TimeControl, mode: GameMode): string {
    const timeSettings = TIME_CONTROLS[mode];
    
    switch (timeControl) {
      case 'light':
        return `${timeSettings.light}초`;
      case 'hyperbullet':
      case 'bullet':
      case 'blitz':
      case 'rapid':
      case 'ordinary':
        const setting = timeSettings[timeControl];
        return `${setting.initial}초${setting.increment > 0 ? ` + ${setting.increment}초` : ''}`;
      default:
        return '';
    }
  }
}
