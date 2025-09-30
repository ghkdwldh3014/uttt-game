// Subscription and Monetization System
import { User, Subscription } from '../types/user';

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: 'monthly' | 'yearly';
  features: SubscriptionFeature[];
  popular?: boolean;
  badge?: string;
}

export interface SubscriptionFeature {
  id: string;
  name: string;
  description: string;
  included: boolean;
  limit?: number;
  unlimited?: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'subscription' | 'purchase' | 'refund';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  description: string;
  createdAt: number;
  subscriptionId?: string;
}

export interface VIPLevel {
  level: 'bronze' | 'silver' | 'gold';
  name: string;
  requiredMileage: number;
  benefits: string[];
  color: string;
}

export class MonetizationSystem {
  private subscriptionPlans: Map<string, SubscriptionPlan> = new Map();
  private vipLevels: VIPLevel[] = [];
  private transactions: Map<string, Transaction> = new Map();

  constructor() {
    this.initializeSubscriptionPlans();
    this.initializeVIPLevels();
  }

  // Initialize subscription plans
  private initializeSubscriptionPlans(): void {
    const plans: SubscriptionPlan[] = [
      {
        id: 'free',
        name: '무료',
        price: 0,
        currency: 'USD',
        interval: 'monthly',
        features: [
          { id: 'daily_games', name: '일일 게임', description: '하루 최대 10게임', included: true, limit: 10 },
          { id: 'daily_analysis', name: '일일 분석', description: '하루 최대 2번 분석', included: true, limit: 2 },
          { id: 'daily_puzzles', name: '일일 퍼즐', description: '하루 최대 5개 퍼즐', included: true, limit: 5 },
          { id: 'game_history', name: '게임 기록', description: '최대 20개 게임 저장', included: true, limit: 20 },
          { id: 'variants', name: '변형 게임', description: '하루 최대 1번 변형 게임', included: true, limit: 1 },
          { id: 'themes', name: '테마', description: '기본 테마만 사용 가능', included: true },
          { id: 'ad_free', name: '광고 제거', description: '광고 제거', included: false },
          { id: 'priority_support', name: '우선 지원', description: '우선 고객 지원', included: false },
          { id: 'advanced_stats', name: '고급 통계', description: '상세 통계 대시보드', included: false },
          { id: 'ai_coach', name: 'AI 코치', description: 'AI 전문 코치', included: false }
        ]
      },
      {
        id: 'ultimate',
        name: 'Ultimate Supporter',
        price: 5,
        currency: 'USD',
        interval: 'monthly',
        features: [
          { id: 'daily_games', name: '일일 게임', description: '하루 최대 25게임', included: true, limit: 25 },
          { id: 'daily_analysis', name: '일일 분석', description: '하루 최대 5번 분석', included: true, limit: 5 },
          { id: 'daily_puzzles', name: '일일 퍼즐', description: '하루 최대 20개 퍼즐', included: true, limit: 20 },
          { id: 'game_history', name: '게임 기록', description: '최대 100개 게임 저장', included: true, limit: 100 },
          { id: 'variants', name: '변형 게임', description: '하루 최대 5번 변형 게임', included: true, limit: 5 },
          { id: 'themes', name: '테마', description: '기본 테마 팩 5종', included: true },
          { id: 'ad_free', name: '광고 제거', description: '광고 제거', included: true },
          { id: 'priority_support', name: '우선 지원', description: '우선 고객 지원', included: true },
          { id: 'advanced_stats', name: '고급 통계', description: '상세 통계 대시보드', included: false },
          { id: 'ai_coach', name: 'AI 코치', description: 'AI 전문 코치', included: false }
        ],
        badge: '인기'
      },
      {
        id: 'super',
        name: 'Super Supporter',
        price: 10,
        currency: 'USD',
        interval: 'monthly',
        features: [
          { id: 'daily_games', name: '일일 게임', description: '무제한 게임', included: true, unlimited: true },
          { id: 'daily_analysis', name: '일일 분석', description: '무제한 분석', included: true, unlimited: true },
          { id: 'daily_puzzles', name: '일일 퍼즐', description: '무제한 퍼즐', included: true, unlimited: true },
          { id: 'game_history', name: '게임 기록', description: '무제한 게임 저장', included: true, unlimited: true },
          { id: 'variants', name: '변형 게임', description: '하루 최대 10번 변형 게임', included: true, limit: 10 },
          { id: 'themes', name: '테마', description: '프리미엄 테마 팩 15종', included: true },
          { id: 'ad_free', name: '광고 제거', description: '광고 제거', included: true },
          { id: 'priority_support', name: '우선 지원', description: '우선 고객 지원', included: true },
          { id: 'advanced_stats', name: '고급 통계', description: '상세 통계 대시보드', included: true },
          { id: 'ai_coach', name: 'AI 코치', description: 'AI 전문 코치', included: false }
        ],
        popular: true
      },
      {
        id: 'hyper',
        name: 'Hyper Supporter',
        price: 30,
        currency: 'USD',
        interval: 'monthly',
        features: [
          { id: 'daily_games', name: '일일 게임', description: '무제한 게임', included: true, unlimited: true },
          { id: 'daily_analysis', name: '일일 분석', description: '무제한 분석', included: true, unlimited: true },
          { id: 'daily_puzzles', name: '일일 퍼즐', description: '무제한 퍼즐', included: true, unlimited: true },
          { id: 'game_history', name: '게임 기록', description: '무제한 게임 저장', included: true, unlimited: true },
          { id: 'variants', name: '변형 게임', description: '무제한 변형 게임', included: true, unlimited: true },
          { id: 'themes', name: '테마', description: '모든 테마 무제한 접근', included: true },
          { id: 'ad_free', name: '광고 제거', description: '광고 제거', included: true },
          { id: 'priority_support', name: '우선 지원', description: '우선 고객 지원', included: true },
          { id: 'advanced_stats', name: '고급 통계', description: '상세 통계 대시보드', included: true },
          { id: 'ai_coach', name: 'AI 코치', description: 'AI 전문 코치', included: true }
        ],
        badge: '프리미엄'
      }
    ];

    plans.forEach(plan => {
      this.subscriptionPlans.set(plan.id, plan);
    });
  }

  // Initialize VIP levels
  private initializeVIPLevels(): void {
    this.vipLevels = [
      {
        level: 'bronze',
        name: '브론즈 VIP',
        requiredMileage: 3500,
        benefits: [
          '신규 패키지 24시간 먼저 구매 가능',
          'VIP 전용 할인 쿠폰 월 1회 제공'
        ],
        color: '#CD7F32'
      },
      {
        level: 'silver',
        name: '실버 VIP',
        requiredMileage: 10500,
        benefits: [
          '모든 패키지 10% 자동 할인',
          '베타 패키지 테스트 참여 권한',
          'VIP 전용 고객지원'
        ],
        color: '#C0C0C0'
      },
      {
        level: 'gold',
        name: '골드 VIP',
        requiredMileage: 28000,
        benefits: [
          '커스텀 패키지 제작 요청권 연 2회',
          '프리미엄 패키지 무료 체험 월 1회',
          '개발팀과의 직접 피드백 세션'
        ],
        color: '#FFD700'
      }
    ];
  }

  // Get all subscription plans
  getSubscriptionPlans(): SubscriptionPlan[] {
    return Array.from(this.subscriptionPlans.values());
  }

  // Get subscription plan by ID
  getSubscriptionPlan(planId: string): SubscriptionPlan | null {
    return this.subscriptionPlans.get(planId) || null;
  }

  // Check if user has feature access
  hasFeatureAccess(user: User, featureId: string): boolean {
    const plan = this.getSubscriptionPlan(user.subscription.type);
    if (!plan) return false;

    const feature = plan.features.find(f => f.id === featureId);
    if (!feature) return false;

    return feature.included;
  }

  // Check feature usage limit
  checkFeatureLimit(user: User, featureId: string, currentUsage: number): boolean {
    const plan = this.getSubscriptionPlan(user.subscription.type);
    if (!plan) return false;

    const feature = plan.features.find(f => f.id === featureId);
    if (!feature) return false;

    if (!feature.included) return false;
    if (feature.unlimited) return true;
    if (feature.limit && currentUsage >= feature.limit) return false;

    return true;
  }

  // Get user's VIP level
  getUserVIPLevel(user: User): VIPLevel | null {
    const mileage = user.points / 20; // 20 points = 1 mileage
    
    for (let i = this.vipLevels.length - 1; i >= 0; i--) {
      if (mileage >= this.vipLevels[i].requiredMileage) {
        return this.vipLevels[i];
      }
    }
    
    return null;
  }

  // Calculate subscription price with VIP discount
  calculatePrice(planId: string, user: User): number {
    const plan = this.getSubscriptionPlan(planId);
    if (!plan) return 0;

    const vipLevel = this.getUserVIPLevel(user);
    let discount = 0;

    if (vipLevel) {
      switch (vipLevel.level) {
        case 'bronze': discount = 0; break;
        case 'silver': discount = 0.1; break;
        case 'gold': discount = 0.15; break;
      }
    }

    return plan.price * (1 - discount);
  }

  // Process subscription purchase
  async processSubscription(userId: string, planId: string, paymentMethodId: string): Promise<Transaction> {
    const plan = this.getSubscriptionPlan(planId);
    if (!plan) throw new Error('Invalid subscription plan');

    const transaction: Transaction = {
      id: this.generateTransactionId(),
      userId,
      type: 'subscription',
      amount: plan.price,
      currency: plan.currency,
      status: 'pending',
      description: `${plan.name} 구독`,
      createdAt: Date.now(),
      subscriptionId: planId
    };

    // Simulate payment processing
    try {
      // In a real implementation, this would integrate with Stripe, PayPal, etc.
      await this.processPayment(paymentMethodId, plan.price, plan.currency);
      
      transaction.status = 'completed';
      this.transactions.set(transaction.id, transaction);
      
      return transaction;
    } catch (error) {
      transaction.status = 'failed';
      this.transactions.set(transaction.id, transaction);
      throw error;
    }
  }

  // Process payment (mock implementation)
  private async processPayment(paymentMethodId: string, amount: number, currency: string): Promise<void> {
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate random failure (5% chance)
    if (Math.random() < 0.05) {
      throw new Error('Payment failed');
    }
  }

  // Get user transactions
  getUserTransactions(userId: string): Transaction[] {
    return Array.from(this.transactions.values())
      .filter(transaction => transaction.userId === userId)
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  // Cancel subscription
  async cancelSubscription(userId: string, subscriptionId: string): Promise<boolean> {
    // In a real implementation, this would cancel the subscription with the payment provider
    return true;
  }

  // Refund transaction
  async refundTransaction(transactionId: string): Promise<Transaction | null> {
    const transaction = this.transactions.get(transactionId);
    if (!transaction) return null;

    if (transaction.status !== 'completed') {
      throw new Error('Cannot refund non-completed transaction');
    }

    const refundTransaction: Transaction = {
      id: this.generateTransactionId(),
      userId: transaction.userId,
      type: 'refund',
      amount: -transaction.amount,
      currency: transaction.currency,
      status: 'completed',
      description: `환불: ${transaction.description}`,
      createdAt: Date.now(),
      subscriptionId: transaction.subscriptionId
    };

    this.transactions.set(refundTransaction.id, refundTransaction);
    transaction.status = 'refunded';

    return refundTransaction;
  }

  // Generate transaction ID
  private generateTransactionId(): string {
    return 'txn_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Get subscription analytics
  getSubscriptionAnalytics(): {
    totalRevenue: number;
    activeSubscriptions: number;
    planDistribution: { planId: string; count: number; revenue: number }[];
    monthlyRecurringRevenue: number;
  } {
    const transactions = Array.from(this.transactions.values())
      .filter(t => t.type === 'subscription' && t.status === 'completed');

    const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);
    const activeSubscriptions = transactions.length;
    
    const planDistribution = new Map<string, { count: number; revenue: number }>();
    transactions.forEach(t => {
      if (t.subscriptionId) {
        const existing = planDistribution.get(t.subscriptionId) || { count: 0, revenue: 0 };
        existing.count++;
        existing.revenue += t.amount;
        planDistribution.set(t.subscriptionId, existing);
      }
    });

    return {
      totalRevenue,
      activeSubscriptions,
      planDistribution: Array.from(planDistribution.entries()).map(([planId, data]) => ({
        planId,
        ...data
      })),
      monthlyRecurringRevenue: totalRevenue
    };
  }

  // Get VIP levels
  getVIPLevels(): VIPLevel[] {
    return this.vipLevels;
  }

  // Calculate points to mileage conversion
  pointsToMileage(points: number): number {
    return Math.floor(points / 20);
  }

  // Calculate mileage to points conversion
  mileageToPoints(mileage: number): number {
    return mileage * 20;
  }
}
