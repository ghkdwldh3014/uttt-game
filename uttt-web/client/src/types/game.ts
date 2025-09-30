// Game Types and Interfaces
export type GameMode = 'UTTT' | 'STTT' | 'HTTT';
export type TimeControl = 'light' | 'hyperbullet' | 'bullet' | 'blitz' | 'rapid' | 'ordinary';
export type GameVariant = 'classic' | 'tagTeam' | 'countdownChaos' | 'timeThief' | 'diceRoll' | 'swapMode';
export type PlayerSymbol = 'X' | 'O' | null;
export type GameStatus = 'waiting' | 'playing' | 'finished' | 'paused';

export interface TimeSettings {
  light: number;
  hyperbullet: { initial: number; increment: number };
  bullet: { initial: number; increment: number };
  blitz: { initial: number; increment: number };
  rapid: { initial: number; increment: number };
  ordinary: { initial: number; increment: number };
}

export interface GameSettings {
  mode: GameMode;
  timeControl: TimeControl;
  variant: GameVariant;
  rated: boolean;
  timeSettings: TimeSettings;
}

export interface Player {
  id: string;
  username: string;
  rating: number;
  symbol: PlayerSymbol;
  timeRemaining: number;
  isActive: boolean;
}

export interface Move {
  playerId: string;
  boardIndex: number;
  cellIndex: number;
  timestamp: number;
  timeUsed: number;
}

export interface GameState {
  id: string;
  settings: GameSettings;
  players: Player[];
  currentPlayer: string;
  status: GameStatus;
  moves: Move[];
  boards: PlayerSymbol[][];
  activeBoard: number | null;
  winner: string | null;
  result: 'win' | 'draw' | 'ongoing';
  createdAt: number;
  lastMoveAt: number;
}

// Time Control Settings
export const TIME_CONTROLS: Record<GameMode, TimeSettings> = {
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

// Rating Tiers
export const RATING_TIERS = [
  { name: 'black', min: 0, max: 2000, color: '#000000' },
  { name: 'gray', min: 2000, max: 2500, color: '#808080' },
  { name: 'white', min: 2500, max: 3000, color: '#FFFFFF' },
  { name: 'brown', min: 3000, max: 3500, color: '#8B4513' },
  { name: 'purple', min: 3500, max: 4000, color: '#800080' },
  { name: 'blue', min: 4000, max: 4500, color: '#0000FF' },
  { name: 'light blue', min: 4500, max: 5000, color: '#ADD8E6' },
  { name: 'green', min: 5000, max: 5500, color: '#008000' },
  { name: 'light green', min: 5500, max: 6000, color: '#90EE90' },
  { name: 'yellow', min: 6000, max: 7000, color: '#FFFF00' },
  { name: 'orange', min: 7000, max: 8000, color: '#FFA500' },
  { name: 'pink', min: 8000, max: 9000, color: '#FFC0CB' },
  { name: 'red', min: 9000, max: 10000, color: '#FF0000' },
  { name: 'master', min: 10000, max: Infinity, color: '#FFD700' }
];

export function getRatingTier(rating: number): typeof RATING_TIERS[0] {
  return RATING_TIERS.find(tier => rating >= tier.min && rating < tier.max) || RATING_TIERS[RATING_TIERS.length - 1];
}
