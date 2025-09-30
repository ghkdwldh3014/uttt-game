// Rating System Implementation
import { User, GameHistory, GameMode } from '../types/user';
import { RATING_TIERS, getRatingTier } from '../types/game';

export class RatingSystem {
  private readonly INITIAL_RATING = 2000;
  private readonly MIN_RATING = 100;
  private readonly MAX_RATING = 10000;
  private readonly K_FACTOR = 32; // Standard K-factor for rating calculations

  // Calculate rating change after a game
  calculateRatingChange(
    playerRating: number,
    opponentRating: number,
    result: 'win' | 'loss' | 'draw',
    gameMode: GameMode
  ): number {
    const expectedScore = this.calculateExpectedScore(playerRating, opponentRating);
    const actualScore = this.getActualScore(result);
    
    // Adjust K-factor based on player's rating and game mode
    const kFactor = this.getKFactor(playerRating, gameMode);
    
    const ratingChange = Math.round(kFactor * (actualScore - expectedScore));
    
    return ratingChange;
  }

  // Calculate expected score based on rating difference
  private calculateExpectedScore(playerRating: number, opponentRating: number): number {
    const ratingDiff = opponentRating - playerRating;
    return 1 / (1 + Math.pow(10, ratingDiff / 400));
  }

  // Get actual score based on game result
  private getActualScore(result: 'win' | 'loss' | 'draw'): number {
    switch (result) {
      case 'win': return 1;
      case 'loss': return 0;
      case 'draw': return 0.5;
      default: return 0;
    }
  }

  // Get K-factor based on player rating and game mode
  private getKFactor(playerRating: number, gameMode: GameMode): number {
    let baseKFactor = this.K_FACTOR;
    
    // Adjust K-factor based on rating
    if (playerRating < 2000) {
      baseKFactor = 40; // Higher K-factor for lower rated players
    } else if (playerRating > 3000) {
      baseKFactor = 20; // Lower K-factor for higher rated players
    }
    
    // Adjust K-factor based on game mode
    switch (gameMode) {
      case 'UTTT':
        return baseKFactor;
      case 'STTT':
        return baseKFactor * 0.8; // Slightly lower for STTT
      case 'HTTT':
        return baseKFactor * 0.6; // Much lower for HTTT
      default:
        return baseKFactor;
    }
  }

  // Update user rating after a game
  updateUserRating(
    user: User,
    opponentRating: number,
    result: 'win' | 'loss' | 'draw',
    gameMode: GameMode
  ): { newRating: number; ratingChange: number; newTier: string } {
    const currentRating = user.rating[gameMode];
    const ratingChange = this.calculateRatingChange(currentRating, opponentRating, result, gameMode);
    
    const newRating = Math.max(
      this.MIN_RATING,
      Math.min(this.MAX_RATING, currentRating + ratingChange)
    );
    
    // Update user rating
    user.rating[gameMode] = newRating;
    
    // Update user stats
    this.updateUserStats(user, result, gameMode);
    
    // Get new tier
    const newTier = getRatingTier(newRating).name;
    
    return {
      newRating,
      ratingChange,
      newTier
    };
  }

  // Update user statistics
  private updateUserStats(user: User, result: 'win' | 'loss' | 'draw', gameMode: GameMode): void {
    user.stats.gamesPlayed++;
    
    switch (result) {
      case 'win':
        user.stats.gamesWon++;
        user.stats.currentWinStreak++;
        user.stats.longestWinStreak = Math.max(
          user.stats.longestWinStreak,
          user.stats.currentWinStreak
        );
        break;
      case 'loss':
        user.stats.gamesLost++;
        user.stats.currentWinStreak = 0;
        break;
      case 'draw':
        user.stats.gamesDrawn++;
        user.stats.currentWinStreak = 0;
        break;
    }
    
    // Calculate win rate
    user.stats.winRate = user.stats.gamesWon / user.stats.gamesPlayed;
  }

  // Get rating tier information
  getRatingTierInfo(rating: number): { name: string; color: string; min: number; max: number } {
    const tier = getRatingTier(rating);
    return {
      name: tier.name,
      color: tier.color,
      min: tier.min,
      max: tier.max
    };
  }

  // Check if user can participate in tournament
  canParticipateInTournament(user: User, tournament: any): boolean {
    const userRating = user.rating[tournament.mode];
    return userRating >= tournament.minRating && userRating <= tournament.maxRating;
  }

  // Calculate provisional rating for new players
  calculateProvisionalRating(gamesPlayed: number, wins: number, losses: number, draws: number): number {
    if (gamesPlayed === 0) return this.INITIAL_RATING;
    
    // For first 10 games, use a different calculation
    if (gamesPlayed < 10) {
      const winRate = wins / gamesPlayed;
      const baseRating = this.INITIAL_RATING;
      const adjustment = (winRate - 0.5) * 400; // Adjust based on win rate
      return Math.max(this.MIN_RATING, Math.min(this.MAX_RATING, baseRating + adjustment));
    }
    
    return this.INITIAL_RATING;
  }

  // Get rating distribution for leaderboard
  getRatingDistribution(users: User[], gameMode: GameMode): { tier: string; count: number; percentage: number }[] {
    const distribution: { [key: string]: number } = {};
    
    users.forEach(user => {
      const tier = getRatingTier(user.rating[gameMode]).name;
      distribution[tier] = (distribution[tier] || 0) + 1;
    });
    
    const total = users.length;
    return Object.entries(distribution).map(([tier, count]) => ({
      tier,
      count,
      percentage: (count / total) * 100
    }));
  }

  // Calculate performance rating
  calculatePerformanceRating(
    games: GameHistory[],
    gameMode: GameMode
  ): number {
    if (games.length === 0) return this.INITIAL_RATING;
    
    let totalRating = 0;
    let totalScore = 0;
    
    games.forEach(game => {
      if (game.mode === gameMode) {
        totalRating += game.opponent.rating;
        totalScore += this.getActualScore(game.result);
      }
    });
    
    if (totalRating === 0) return this.INITIAL_RATING;
    
    const averageOpponentRating = totalRating / games.length;
    const averageScore = totalScore / games.length;
    
    // Calculate performance rating
    const performanceRating = averageOpponentRating + 400 * Math.log10(
      averageScore / (1 - averageScore)
    );
    
    return Math.round(performanceRating);
  }

  // Get rating change history
  getRatingHistory(user: User, gameMode: GameMode, limit: number = 50): { date: number; rating: number; change: number }[] {
    // This would typically come from a database query
    // For now, return empty array
    return [];
  }

  // Calculate rating volatility
  calculateRatingVolatility(user: User, gameMode: GameMode): number {
    // This would calculate how much a player's rating fluctuates
    // Higher volatility means more inconsistent performance
    return 0; // Placeholder
  }
}
