const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  rating: {
    UTTT: { type: Number, default: 2000 },
    STTT: { type: Number, default: 2000 },
    HTTT: { type: Number, default: 2000 }
  },
  profile: {
    avatar: { type: String, default: '' },
    title: { type: String, default: 'Beginner' },
    country: { type: String, default: '' },
    joinDate: { type: Date, default: Date.now },
    lastActive: { type: Date, default: Date.now }
  },
  stats: {
    gamesPlayed: { type: Number, default: 0 },
    gamesWon: { type: Number, default: 0 },
    gamesLost: { type: Number, default: 0 },
    gamesDrawn: { type: Number, default: 0 },
    winRate: { type: Number, default: 0 },
    averageGameTime: { type: Number, default: 0 },
    longestWinStreak: { type: Number, default: 0 },
    currentWinStreak: { type: Number, default: 0 }
  },
  achievements: [{
    id: String,
    name: String,
    description: String,
    category: { type: String, enum: ['daily', 'weekly', 'monthly', 'permanent'] },
    points: Number,
    unlockedAt: { type: Date, default: null },
    progress: { type: Number, default: 0 },
    maxProgress: Number,
    icon: String,
    rarity: { type: String, enum: ['common', 'rare', 'epic', 'legendary'] }
  }],
  subscription: {
    type: { type: String, enum: ['free', 'ultimate', 'super', 'hyper'], default: 'free' },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, default: Date.now },
    autoRenew: { type: Boolean, default: false }
  },
  points: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  experience: { type: Number, default: 0 },
  isOnline: { type: Boolean, default: false },
  socketId: { type: String, default: null }
}, {
  timestamps: true
});

// Indexes
userSchema.index({ username: 1 });
userSchema.index({ email: 1 });
userSchema.index({ 'rating.UTTT': -1 });
userSchema.index({ 'rating.STTT': -1 });
userSchema.index({ 'rating.HTTT': -1 });

// Virtual for win rate calculation
userSchema.virtual('calculatedWinRate').get(function() {
  if (this.stats.gamesPlayed === 0) return 0;
  return (this.stats.gamesWon / this.stats.gamesPlayed) * 100;
});

// Method to update stats after a game
userSchema.methods.updateStats = function(gameResult, gameMode, ratingChange) {
  this.stats.gamesPlayed++;
  
  switch (gameResult) {
    case 'win':
      this.stats.gamesWon++;
      this.stats.currentWinStreak++;
      this.stats.longestWinStreak = Math.max(
        this.stats.longestWinStreak,
        this.stats.currentWinStreak
      );
      break;
    case 'loss':
      this.stats.gamesLost++;
      this.stats.currentWinStreak = 0;
      break;
    case 'draw':
      this.stats.gamesDrawn++;
      this.stats.currentWinStreak = 0;
      break;
  }
  
  // Update rating
  this.rating[gameMode] += ratingChange;
  
  // Update win rate
  this.stats.winRate = this.calculatedWinRate;
  
  // Update last active
  this.profile.lastActive = new Date();
  
  return this.save();
};

// Method to add achievement
userSchema.methods.addAchievement = function(achievement) {
  const existingAchievement = this.achievements.find(a => a.id === achievement.id);
  
  if (existingAchievement) {
    existingAchievement.progress = Math.min(
      existingAchievement.progress + 1,
      achievement.maxProgress
    );
    
    if (existingAchievement.progress >= achievement.maxProgress && !existingAchievement.unlockedAt) {
      existingAchievement.unlockedAt = new Date();
      this.points += achievement.points;
    }
  } else {
    const newAchievement = {
      ...achievement,
      progress: Math.min(1, achievement.maxProgress),
      unlockedAt: achievement.maxProgress === 1 ? new Date() : null
    };
    
    if (newAchievement.unlockedAt) {
      this.points += achievement.points;
    }
    
    this.achievements.push(newAchievement);
  }
  
  return this.save();
};

// Method to check if user can play rated games
userSchema.methods.canPlayRated = function() {
  return this.stats.gamesPlayed >= 10 || this.subscription.type !== 'free';
};

// Method to get rating tier
userSchema.methods.getRatingTier = function(gameMode) {
  const rating = this.rating[gameMode];
  
  if (rating >= 10000) return 'master';
  if (rating >= 9000) return 'red';
  if (rating >= 8000) return 'pink';
  if (rating >= 7000) return 'orange';
  if (rating >= 6000) return 'yellow';
  if (rating >= 5500) return 'light green';
  if (rating >= 5000) return 'green';
  if (rating >= 4500) return 'light blue';
  if (rating >= 4000) return 'blue';
  if (rating >= 3500) return 'purple';
  if (rating >= 3000) return 'brown';
  if (rating >= 2500) return 'white';
  if (rating >= 2000) return 'gray';
  return 'black';
};

module.exports = mongoose.model('User', userSchema);
