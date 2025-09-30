import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { MonetizationSystem, SubscriptionPlan, VIPLevel } from '../game/MonetizationSystem';
import { useAuth } from '../hooks/useAuth';

const SubscriptionContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const SubscriptionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const SubscriptionTitle = styled.h1`
  color: white;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const SubscriptionSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const PlanCard = styled(motion.div)<{ isPopular?: boolean; isCurrent?: boolean }>`
  background: ${props => props.isPopular ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 255, 255, 0.1)'};
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 2px solid ${props => {
    if (props.isCurrent) return '#4CAF50';
    if (props.isPopular) return '#4CAF50';
    return 'rgba(255, 255, 255, 0.2)';
  }};
  position: relative;
  overflow: hidden;

  ${props => props.isPopular && `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(45deg, #4CAF50, #8BC34A);
    }
  `}
`;

const PopularBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: linear-gradient(45deg, #4CAF50, #8BC34A);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const CurrentBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: linear-gradient(45deg, #2196F3, #21CBF3);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const PlanName = styled.h3`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const PlanPrice = styled.div`
  color: white;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const PlanCurrency = styled.span`
  font-size: 1rem;
  opacity: 0.8;
`;

const PlanInterval = styled.div`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin-bottom: 2rem;
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
`;

const FeatureItem = styled.li<{ included: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  color: ${props => props.included ? 'white' : 'rgba(255, 255, 255, 0.5)'};
`;

const FeatureIcon = styled.span<{ included: boolean }>`
  color: ${props => props.included ? '#4CAF50' : 'rgba(255, 255, 255, 0.3)'};
  font-size: 1rem;
`;

const FeatureText = styled.span`
  font-size: 0.9rem;
`;

const SubscribeButton = styled(motion.button)<{ isCurrent?: boolean }>`
  background: ${props => props.isCurrent ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(45deg, #FF6B6B, #4ECDC4)'};
  border: none;
  border-radius: 10px;
  padding: 1rem 2rem;
  color: white;
  font-weight: bold;
  cursor: ${props => props.isCurrent ? 'default' : 'pointer'};
  width: 100%;
  transition: all 0.3s ease;
  opacity: ${props => props.isCurrent ? 0.5 : 1};
`;

const VIPSection = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const VIPTitle = styled.h2`
  color: white;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
  text-align: center;
`;

const VIPLevelsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const VIPLevelCard = styled.div<{ color: string; isActive?: boolean }>`
  background: ${props => props.isActive ? `${props.color}20` : 'rgba(255, 255, 255, 0.05)'};
  border: 2px solid ${props => props.isActive ? props.color : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
`;

const VIPLevelName = styled.h3`
  color: white;
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const VIPLevelMileage = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const VIPBenefits = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const VIPBenefit = styled.li`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
  
  &::before {
    content: '✓';
    color: #4CAF50;
    margin-right: 0.5rem;
  }
`;

const PaymentModal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const PaymentCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const PaymentTitle = styled.h3`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  text-align: center;
`;

const PaymentForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const PaymentInput = styled.input`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 1rem;
  color: white;
  font-size: 1rem;

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const PaymentButton = styled(motion.button)`
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border: none;
  border-radius: 10px;
  padding: 1rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  margin-top: 1rem;
`;

const Subscription: React.FC = () => {
  const { user } = useAuth();
  const [monetizationSystem] = useState(() => new MonetizationSystem());
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const plans = monetizationSystem.getSubscriptionPlans();
  const vipLevels = monetizationSystem.getVIPLevels();
  const userVIPLevel = user ? monetizationSystem.getUserVIPLevel(user) : null;

  const handleSubscribe = (plan: SubscriptionPlan) => {
    if (plan.id === user?.subscription.type) return; // Already subscribed
    
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !user) return;

    setLoading(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update user subscription
      // In a real implementation, this would update the user's subscription
      
      setShowPaymentModal(false);
      setSelectedPlan(null);
      alert('구독이 성공적으로 처리되었습니다!');
    } catch (error) {
      alert('결제 처리 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number): string => {
    if (price === 0) return '무료';
    return `$${price}`;
  };

  const getCurrentPlan = (): SubscriptionPlan | null => {
    if (!user) return null;
    return monetizationSystem.getSubscriptionPlan(user.subscription.type);
  };

  const currentPlan = getCurrentPlan();

  return (
    <SubscriptionContainer>
      <SubscriptionHeader>
        <SubscriptionTitle>구독 플랜</SubscriptionTitle>
        <SubscriptionSubtitle>
          더 나은 게임 경험을 위해 프리미엄 플랜을 선택하세요!
        </SubscriptionSubtitle>
      </SubscriptionHeader>

      <PlansGrid>
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            isPopular={plan.popular}
            isCurrent={plan.id === user?.subscription.type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: plans.indexOf(plan) * 0.1 }}
          >
            {plan.popular && <PopularBadge>{plan.badge}</PopularBadge>}
            {plan.id === user?.subscription.type && <CurrentBadge>현재 플랜</CurrentBadge>}
            
            <PlanName>{plan.name}</PlanName>
            <PlanPrice>
              {formatPrice(plan.price)}
              <PlanCurrency>/월</PlanCurrency>
            </PlanPrice>
            <PlanInterval>월간 구독</PlanInterval>

            <FeaturesList>
              {plan.features.map((feature) => (
                <FeatureItem key={feature.id} included={feature.included}>
                  <FeatureIcon included={feature.included}>
                    {feature.included ? '✓' : '✗'}
                  </FeatureIcon>
                  <FeatureText>
                    {feature.name}
                    {feature.limit && ` (${feature.limit}개)`}
                    {feature.unlimited && ' (무제한)'}
                  </FeatureText>
                </FeatureItem>
              ))}
            </FeaturesList>

            <SubscribeButton
              isCurrent={plan.id === user?.subscription.type}
              onClick={() => handleSubscribe(plan)}
              whileHover={plan.id !== user?.subscription.type ? { scale: 1.02 } : {}}
              whileTap={plan.id !== user?.subscription.type ? { scale: 0.98 } : {}}
            >
              {plan.id === user?.subscription.type ? '현재 플랜' : '구독하기'}
            </SubscribeButton>
          </PlanCard>
        ))}
      </PlansGrid>

      <VIPSection>
        <VIPTitle>VIP 등급 시스템</VIPTitle>
        <VIPLevelsGrid>
          {vipLevels.map((level) => (
            <VIPLevelCard
              key={level.level}
              color={level.color}
              isActive={userVIPLevel?.level === level.level}
            >
              <VIPLevelName style={{ color: level.color }}>
                {level.name}
              </VIPLevelName>
              <VIPLevelMileage>
                {level.requiredMileage.toLocaleString()} 마일리지 필요
              </VIPLevelMileage>
              <VIPBenefits>
                {level.benefits.map((benefit, index) => (
                  <VIPBenefit key={index}>{benefit}</VIPBenefit>
                ))}
              </VIPBenefits>
            </VIPLevelCard>
          ))}
        </VIPLevelsGrid>
      </VIPSection>

      <AnimatePresence>
        {showPaymentModal && selectedPlan && (
          <PaymentModal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPaymentModal(false)}
          >
            <PaymentCard onClick={(e) => e.stopPropagation()}>
              <PaymentTitle>{selectedPlan.name} 구독</PaymentTitle>
              <PaymentForm onSubmit={handlePayment}>
                <PaymentInput
                  type="text"
                  placeholder="카드 번호"
                  required
                />
                <PaymentInput
                  type="text"
                  placeholder="만료일 (MM/YY)"
                  required
                />
                <PaymentInput
                  type="text"
                  placeholder="CVC"
                  required
                />
                <PaymentInput
                  type="text"
                  placeholder="카드 소유자 이름"
                  required
                />
                <PaymentButton
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? '처리 중...' : `$${selectedPlan.price}/월 구독하기`}
                </PaymentButton>
              </PaymentForm>
            </PaymentCard>
          </PaymentModal>
        )}
      </AnimatePresence>
    </SubscriptionContainer>
  );
};

export default Subscription;
