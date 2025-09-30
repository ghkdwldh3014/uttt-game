// Achievement System Implementation
import { User, Achievement, DailyChallenge, WeeklyChallenge, MonthlyChallenge, GameHistory } from '../types/user';

export class AchievementSystem {
  private achievements: Map<string, Achievement> = new Map();
  private dailyChallenges: DailyChallenge[] = [];
  private weeklyChallenges: WeeklyChallenge[] = [];
  private monthlyChallenges: MonthlyChallenge[] = [];

  constructor() {
    this.initializeAchievements();
    this.generateDailyChallenges();
    this.generateWeeklyChallenges();
    this.generateMonthlyChallenges();
  }

  // Initialize all permanent achievements
  private initializeAchievements(): void {
    const permanentAchievements: Achievement[] = [
      // Victory Achievements
      {
        id: 'first_win',
        name: '첫 걸음',
        description: '첫 승리 달성',
        category: 'permanent',
        points: 100,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 1,
        icon: '🏆',
        rarity: 'common'
      },
      {
        id: 'victory_king_100',
        name: '승리의 제왕',
        description: '100승 달성',
        category: 'permanent',
        points: 500,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 100,
        icon: '👑',
        rarity: 'rare'
      },
      {
        id: 'victory_king_1000',
        name: '천승',
        description: '1,000승 달성',
        category: 'permanent',
        points: 1000,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 1000,
        icon: '💎',
        rarity: 'epic'
      },
      {
        id: 'victory_king_10000',
        name: '만승',
        description: '10,000승 달성',
        category: 'permanent',
        points: 5000,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 10000,
        icon: '🌟',
        rarity: 'legendary'
      },

      // Win Streak Achievements
      {
        id: 'win_streak_5',
        name: '연승 전설',
        description: '5연승 달성',
        category: 'permanent',
        points: 200,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 5,
        icon: '🔥',
        rarity: 'common'
      },
      {
        id: 'win_streak_10',
        name: '연승 전설',
        description: '10연승 달성',
        category: 'permanent',
        points: 500,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 10,
        icon: '🔥🔥',
        rarity: 'rare'
      },
      {
        id: 'win_streak_20',
        name: '연승 전설',
        description: '20연승 달성',
        category: 'permanent',
        points: 1000,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 20,
        icon: '🔥🔥🔥',
        rarity: 'epic'
      },
      {
        id: 'win_streak_50',
        name: '연승 전설',
        description: '50연승 달성',
        category: 'permanent',
        points: 2500,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 50,
        icon: '🔥🔥🔥🔥',
        rarity: 'legendary'
      },

      // Time Control Master Achievements
      {
        id: 'hyperbullet_killer',
        name: '하이퍼불렛 킬러',
        description: '하이퍼불렛에서 100승',
        category: 'permanent',
        points: 800,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 100,
        icon: '⚡',
        rarity: 'epic'
      },
      {
        id: 'blitz_master',
        name: '블리츠 마스터',
        description: '블리츠에서 레이팅 5000 달성',
        category: 'permanent',
        points: 1200,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 5000,
        icon: '⚡⚡',
        rarity: 'epic'
      },
      {
        id: 'rapid_king',
        name: '래피드 킹',
        description: '래피드에서 승률 80% (최소 100게임)',
        category: 'permanent',
        points: 1500,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 100,
        icon: '👑',
        rarity: 'legendary'
      },
      {
        id: 'ordinary_sage',
        name: '오디너리 현자',
        description: '오디너리에서 평균 이동 시간 30초 이하',
        category: 'permanent',
        points: 1000,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 30,
        icon: '🧠',
        rarity: 'epic'
      },

      // Game Type Achievements
      {
        id: 'ultimate_expert',
        name: '얼티밋 전문가',
        description: 'UTTT에서 레이팅 4000+',
        category: 'permanent',
        points: 1000,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 4000,
        icon: '🎯',
        rarity: 'epic'
      },
      {
        id: 'super_conqueror',
        name: '슈퍼 정복자',
        description: 'STTT에서 50승',
        category: 'permanent',
        points: 800,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 50,
        icon: '🏰',
        rarity: 'epic'
      },
      {
        id: 'hyper_legend',
        name: '하이퍼 전설',
        description: 'HTTT에서 10승',
        category: 'permanent',
        points: 2000,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 10,
        icon: '🌟',
        rarity: 'legendary'
      },

      // Special Achievements
      {
        id: 'extreme_situation',
        name: '극한 상황',
        description: '1초 이하 남은 상황에서 승리',
        category: 'permanent',
        points: 500,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 1,
        icon: '⏰',
        rarity: 'rare'
      },
      {
        id: 'counter_attack',
        name: '카운터 어택',
        description: '뒤처진 상황에서 역전승 100회',
        category: 'permanent',
        points: 1000,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 100,
        icon: '🔄',
        rarity: 'epic'
      },
      {
        id: 'tie_breaker',
        name: '동점 브레이커',
        description: '무승부 위기에서 승부 결정 50회',
        category: 'permanent',
        points: 800,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 50,
        icon: '⚖️',
        rarity: 'epic'
      },
      {
        id: 'mental_steel',
        name: '멘탈 강철',
        description: '레이팅 1000점 하락 후 원래 레이팅 회복',
        category: 'permanent',
        points: 1500,
        unlockedAt: 0,
        progress: 0,
        maxProgress: 1,
        icon: '🛡️',
        rarity: 'legendary'
      }
    ];

    permanentAchievements.forEach(achievement => {
      this.achievements.set(achievement.id, achievement);
    });
  }

  // Generate daily challenges
  private generateDailyChallenges(): void {
    const today = new Date();
    today.setHours(23, 59, 59, 999); // End of day

    this.dailyChallenges = [
      {
        id: 'daily_quick_wins',
        name: '빠른 승부사',
        description: '30초 이내로 게임 3판 승리',
        points: 100,
        progress: 0,
        maxProgress: 3,
        completed: false,
        expiresAt: today.getTime()
      },
      {
        id: 'daily_win_streak',
        name: '연승 도전',
        description: '오늘 3연승 달성',
        points: 100,
        progress: 0,
        maxProgress: 3,
        completed: false,
        expiresAt: today.getTime()
      },
      {
        id: 'daily_variety',
        name: '다양성 추구',
        description: '3가지 다른 시간 제어로 각각 승리',
        points: 100,
        progress: 0,
        maxProgress: 3,
        completed: false,
        expiresAt: today.getTime()
      },
      {
        id: 'daily_analysis',
        name: '분석왕',
        description: '패배한 게임 2개 분석 완료',
        points: 100,
        progress: 0,
        maxProgress: 2,
        completed: false,
        expiresAt: today.getTime()
      }
    ];
  }

  // Generate weekly challenges
  private generateWeeklyChallenges(): void {
    const endOfWeek = new Date();
    endOfWeek.setDate(endOfWeek.getDate() + (7 - endOfWeek.getDay()));
    endOfWeek.setHours(23, 59, 59, 999);

    this.weeklyChallenges = [
      {
        id: 'weekly_win_rate',
        name: '승부의 신',
        description: '주간 승률 70% 이상 유지 (최소 20게임)',
        points: 300,
        progress: 0,
        maxProgress: 20,
        completed: false,
        expiresAt: endOfWeek.getTime()
      },
      {
        id: 'weekly_marathon',
        name: '마라토너',
        description: '이번 주 총 플레이 시간 10시간 달성',
        points: 300,
        progress: 0,
        maxProgress: 36000, // 10 hours in seconds
        completed: false,
        expiresAt: endOfWeek.getTime()
      },
      {
        id: 'weekly_all_rounder',
        name: '올라운더',
        description: 'Ultimate, Super, Hyper 각각에서 3승씩',
        points: 300,
        progress: 0,
        maxProgress: 9,
        completed: false,
        expiresAt: endOfWeek.getTime()
      },
      {
        id: 'weekly_clutch',
        name: '클러치 마스터',
        description: '시간 10초 이하 상황에서 5번 승리',
        points: 300,
        progress: 0,
        maxProgress: 5,
        completed: false,
        expiresAt: endOfWeek.getTime()
      },
      {
        id: 'weekly_revenge',
        name: '리벤지 헌터',
        description: '같은 상대에게 3번 이상 승리',
        points: 300,
        progress: 0,
        maxProgress: 3,
        completed: false,
        expiresAt: endOfWeek.getTime()
      }
    ];
  }

  // Generate monthly challenges
  private generateMonthlyChallenges(): void {
    const endOfMonth = new Date();
    endOfMonth.setMonth(endOfMonth.getMonth() + 1, 0);
    endOfMonth.setHours(23, 59, 59, 999);

    this.monthlyChallenges = [
      {
        id: 'monthly_rating_climber',
        name: '레이팅 클라이머',
        description: '이번 달 레이팅 1000점 이상 상승',
        points: 700,
        progress: 0,
        maxProgress: 1000,
        completed: false,
        expiresAt: endOfMonth.getTime()
      },
      {
        id: 'monthly_ironman',
        name: '철인왕',
        description: '한 달 동안 매일 최소 1게임씩 플레이',
        points: 700,
        progress: 0,
        maxProgress: 30,
        completed: false,
        expiresAt: endOfMonth.getTime()
      },
      {
        id: 'monthly_puzzle_master',
        name: '퍼즐 마스터',
        description: '월간 퍼즐 30개 모두 해결',
        points: 700,
        progress: 0,
        maxProgress: 30,
        completed: false,
        expiresAt: endOfMonth.getTime()
      },
      {
        id: 'monthly_social',
        name: '소셜 플레이어',
        description: '친구와 50게임 이상 플레이',
        points: 700,
        progress: 0,
        maxProgress: 50,
        completed: false,
        expiresAt: endOfMonth.getTime()
      },
      {
        id: 'monthly_tournament',
        name: '토너먼트 파이터',
        description: '토너먼트에서 상위 10% 진입',
        points: 700,
        progress: 0,
        maxProgress: 1,
        completed: false,
        expiresAt: endOfMonth.getTime()
      }
    ];
  }

  // Update achievements based on game result
  updateAchievements(user: User, gameHistory: GameHistory): void {
    // Update permanent achievements
    this.updatePermanentAchievements(user, gameHistory);
    
    // Update daily challenges
    this.updateDailyChallenges(user, gameHistory);
    
    // Update weekly challenges
    this.updateWeeklyChallenges(user, gameHistory);
    
    // Update monthly challenges
    this.updateMonthlyChallenges(user, gameHistory);
  }

  // Update permanent achievements
  private updatePermanentAchievements(user: User, gameHistory: GameHistory): void {
    const userAchievements = new Map(user.achievements.map(a => [a.id, a]));

    // First win
    if (gameHistory.result === 'win' && user.stats.gamesWon === 1) {
      this.unlockAchievement(user, 'first_win');
    }

    // Victory counts
    this.updateAchievementProgress(user, 'victory_king_100', user.stats.gamesWon);
    this.updateAchievementProgress(user, 'victory_king_1000', user.stats.gamesWon);
    this.updateAchievementProgress(user, 'victory_king_10000', user.stats.gamesWon);

    // Win streaks
    this.updateAchievementProgress(user, 'win_streak_5', user.stats.currentWinStreak);
    this.updateAchievementProgress(user, 'win_streak_10', user.stats.currentWinStreak);
    this.updateAchievementProgress(user, 'win_streak_20', user.stats.currentWinStreak);
    this.updateAchievementProgress(user, 'win_streak_50', user.stats.currentWinStreak);

    // Time control specific achievements
    if (gameHistory.timeControl === 'hyperbullet' && gameHistory.result === 'win') {
      this.updateAchievementProgress(user, 'hyperbullet_killer', this.getTimeControlWins(user, 'hyperbullet'));
    }

    // Rating achievements
    this.updateAchievementProgress(user, 'ultimate_expert', user.rating.UTTT);
    this.updateAchievementProgress(user, 'super_conqueror', this.getModeWins(user, 'STTT'));
    this.updateAchievementProgress(user, 'hyper_legend', this.getModeWins(user, 'HTTT'));

    // Special achievements
    if (gameHistory.duration < 1000 && gameHistory.result === 'win') { // Less than 1 second
      this.unlockAchievement(user, 'extreme_situation');
    }
  }

  // Update daily challenges
  private updateDailyChallenges(user: User, gameHistory: GameHistory): void {
    // Quick wins (30 seconds or less)
    if (gameHistory.duration <= 30000 && gameHistory.result === 'win') {
      this.updateChallengeProgress('daily_quick_wins');
    }

    // Win streak
    if (gameHistory.result === 'win') {
      this.updateChallengeProgress('daily_win_streak');
    }

    // Variety (different time controls)
    // This would need to track which time controls were used today

    // Analysis completion
    if (gameHistory.analysis) {
      this.updateChallengeProgress('daily_analysis');
    }
  }

  // Update weekly challenges
  private updateWeeklyChallenges(user: User, gameHistory: GameHistory): void {
    // Win rate challenge
    if (gameHistory.result === 'win' || gameHistory.result === 'loss') {
      this.updateChallengeProgress('weekly_win_rate');
    }

    // Marathon (play time)
    this.updateChallengeProgress('weekly_marathon', gameHistory.duration);

    // All rounder (different modes)
    if (gameHistory.result === 'win') {
      this.updateChallengeProgress('weekly_all_rounder');
    }

    // Clutch master (time trouble wins)
    if (gameHistory.duration <= 10000 && gameHistory.result === 'win') {
      this.updateChallengeProgress('weekly_clutch');
    }
  }

  // Update monthly challenges
  private updateMonthlyChallenges(user: User, gameHistory: GameHistory): void {
    // Rating climber
    if (gameHistory.ratingChange > 0) {
      this.updateChallengeProgress('monthly_rating_climber', gameHistory.ratingChange);
    }

    // Ironman (daily play)
    this.updateChallengeProgress('monthly_ironman');

    // Social player (friend games)
    // This would need to track friend games

    // Tournament fighter
    // This would need to track tournament participation
  }

  // Helper methods
  private updateAchievementProgress(user: User, achievementId: string, progress: number): void {
    const achievement = this.achievements.get(achievementId);
    if (!achievement) return;

    const userAchievement = user.achievements.find(a => a.id === achievementId);
    if (userAchievement) {
      userAchievement.progress = Math.min(progress, achievement.maxProgress);
      if (userAchievement.progress >= achievement.maxProgress && userAchievement.unlockedAt === 0) {
        userAchievement.unlockedAt = Date.now();
        user.points += achievement.points;
      }
    } else {
      const newAchievement = { ...achievement };
      newAchievement.progress = Math.min(progress, achievement.maxProgress);
      if (newAchievement.progress >= achievement.maxProgress) {
        newAchievement.unlockedAt = Date.now();
        user.points += achievement.points;
      }
      user.achievements.push(newAchievement);
    }
  }

  private unlockAchievement(user: User, achievementId: string): void {
    const achievement = this.achievements.get(achievementId);
    if (!achievement) return;

    const userAchievement = user.achievements.find(a => a.id === achievementId);
    if (!userAchievement) {
      const newAchievement = { ...achievement };
      newAchievement.progress = achievement.maxProgress;
      newAchievement.unlockedAt = Date.now();
      user.achievements.push(newAchievement);
      user.points += achievement.points;
    }
  }

  private updateChallengeProgress(challengeId: string, progress: number = 1): void {
    // Update challenge progress
    // This would typically update a database
  }

  private getTimeControlWins(user: User, timeControl: string): number {
    // This would query game history for wins in specific time control
    return 0; // Placeholder
  }

  private getModeWins(user: User, mode: string): number {
    // This would query game history for wins in specific mode
    return 0; // Placeholder
  }

  // Get all achievements
  getAllAchievements(): Achievement[] {
    return Array.from(this.achievements.values());
  }

  // Get daily challenges
  getDailyChallenges(): DailyChallenge[] {
    return this.dailyChallenges;
  }

  // Get weekly challenges
  getWeeklyChallenges(): WeeklyChallenge[] {
    return this.weeklyChallenges;
  }

  // Get monthly challenges
  getMonthlyChallenges(): MonthlyChallenge[] {
    return this.monthlyChallenges;
  }

  // Check if challenges need to be refreshed
  refreshChallengesIfNeeded(): void {
    const now = Date.now();
    
    // Check daily challenges
    if (this.dailyChallenges.some(c => c.expiresAt <= now)) {
      this.generateDailyChallenges();
    }
    
    // Check weekly challenges
    if (this.weeklyChallenges.some(c => c.expiresAt <= now)) {
      this.generateWeeklyChallenges();
    }
    
    // Check monthly challenges
    if (this.monthlyChallenges.some(c => c.expiresAt <= now)) {
      this.generateMonthlyChallenges();
    }
  }
}
