// User Types and Interfaces
export interface User {
  id: string;
  username: string;
  email: string;
  rating: {
    UTTT: number;
    STTT: number;
    HTTT: number;
  };
  profile: {
    avatar: string;
    title: string;
    country: string;
    joinDate: number;
    lastActive: number;
  };
  stats: {
    gamesPlayed: number;
    gamesWon: number;
    gamesLost: number;
    gamesDrawn: number;
    winRate: number;
    averageGameTime: number;
    longestWinStreak: number;
    currentWinStreak: number;
  };
  achievements: Achievement[];
  subscription: Subscription;
  points: number;
  level: number;
  experience: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: 'daily' | 'weekly' | 'monthly' | 'permanent';
  points: number;
  unlockedAt: number;
  progress: number;
  maxProgress: number;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface Subscription {
  type: 'free' | 'ultimate' | 'super' | 'hyper';
  startDate: number;
  endDate: number;
  autoRenew: boolean;
}

export interface DailyChallenge {
  id: string;
  name: string;
  description: string;
  points: number;
  progress: number;
  maxProgress: number;
  completed: boolean;
  expiresAt: number;
}

export interface WeeklyChallenge {
  id: string;
  name: string;
  description: string;
  points: number;
  progress: number;
  maxProgress: number;
  completed: boolean;
  expiresAt: number;
}

export interface MonthlyChallenge {
  id: string;
  name: string;
  description: string;
  points: number;
  progress: number;
  maxProgress: number;
  completed: boolean;
  expiresAt: number;
}

export interface GameHistory {
  id: string;
  mode: 'UTTT' | 'STTT' | 'HTTT';
  timeControl: string;
  variant: string;
  opponent: {
    id: string;
    username: string;
    rating: number;
  };
  result: 'win' | 'loss' | 'draw';
  ratingChange: number;
  duration: number;
  moves: number;
  playedAt: number;
  analysis?: GameAnalysis;
}

export interface GameAnalysis {
  accuracy: number;
  blunders: number;
  mistakes: number;
  inaccuracies: number;
  bestMove: string;
  worstMove: string;
  opening: string;
  timeUsage: {
    average: number;
    total: number;
    efficiency: number;
  };
}

export interface Tournament {
  id: string;
  name: string;
  type: 'single' | 'double';
  mode: 'UTTT' | 'STTT' | 'HTTT';
  timeControl: string;
  entryFee: number;
  prizePool: number;
  maxParticipants: number;
  currentParticipants: number;
  startDate: number;
  endDate: number;
  status: 'upcoming' | 'ongoing' | 'finished';
  minRating: number;
  maxRating: number;
  rounds: TournamentRound[];
}

export interface TournamentRound {
  round: number;
  matches: TournamentMatch[];
  status: 'upcoming' | 'ongoing' | 'finished';
}

export interface TournamentMatch {
  id: string;
  player1: string;
  player2: string;
  result: 'player1' | 'player2' | 'draw' | 'ongoing';
  gameId?: string;
}

export interface Club {
  id: string;
  name: string;
  description: string;
  owner: string;
  members: string[];
  maxMembers: number;
  createdAt: number;
  isPrivate: boolean;
  joinCode?: string;
}

export interface Puzzle {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  mode: 'UTTT' | 'STTT' | 'HTTT';
  position: string; // FEN-like notation
  solution: string[];
  points: number;
  solvedBy: number;
  createdAt: number;
}

export interface Friend {
  id: string;
  username: string;
  rating: number;
  status: 'online' | 'offline' | 'playing';
  lastActive: number;
  avatar: string;
}

export interface Notification {
  id: string;
  type: 'friend_request' | 'game_invite' | 'tournament' | 'achievement' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: number;
  actionUrl?: string;
}
