// Advanced UI/UX Components and Animations
import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion, AnimatePresence, useAnimation, useInView } from 'framer-motion';
import { ThemeProviderComponent, ThemeSelector, useTheme } from './ThemeSystem';

// Theme-aware styled components
const ThemeAwareContainer = styled.div<{ theme: any }>`
  background: ${props => props.theme.gradients.background};
  color: ${props => props.theme.colors.text};
  transition: all 0.3s ease;
`;

const ThemeAwareCard = styled.div<{ theme: any }>`
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.accent};
  border-radius: ${props => props.theme.borderRadius.medium};
  box-shadow: ${props => props.theme.shadows.medium};
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: ${props => props.theme.shadows.large};
    transform: translateY(-2px);
  }
`;

const ThemeAwareButton = styled.button<{ theme: any; variant?: 'primary' | 'secondary' }>`
  background: ${props => 
    props.variant === 'primary' 
      ? props.theme.gradients.primary 
      : props.theme.colors.surface
  };
  color: ${props => props.theme.colors.text};
  border: 1px solid ${props => props.theme.colors.accent};
  border-radius: ${props => props.theme.borderRadius.medium};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  font-family: ${props => props.theme.typography.fontFamily};
  font-size: ${props => props.theme.typography.fontSize.md};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.medium};
  }
  
  &:active {
    transform: translateY(0);
  }
`;

// Particle Animation System
const particleFloat = keyframes`
  0% {
    transform: translateY(0px) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(-100px) rotate(360deg);
    opacity: 0;
  }
`;

const ParticleContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
`;

const Particle = styled.div<{ delay: number; duration: number; x: number }>`
  position: absolute;
  width: 4px;
  height: 4px;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border-radius: 50%;
  left: ${props => props.x}%;
  bottom: -10px;
  animation: ${particleFloat} ${props => props.duration}s linear ${props => props.delay}s infinite;
`;

// Confetti Animation
const confettiFall = keyframes`
  0% {
    transform: translateY(-100vh) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
`;

const ConfettiContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 9999;
`;

const ConfettiPiece = styled.div<{ delay: number; x: number; color: string }>`
  position: absolute;
  width: 10px;
  height: 10px;
  background: ${props => props.color};
  left: ${props => props.x}%;
  top: -10px;
  animation: ${confettiFall} 3s linear ${props => props.delay}s infinite;
`;

// Loading Spinner with Custom Animation
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const LoadingSpinner = styled.div<{ size?: number; color?: string }>`
  width: ${props => props.size || 40}px;
  height: ${props => props.size || 40}px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top: 3px solid ${props => props.color || '#4ECDC4'};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const PulseLoader = styled.div`
  width: 20px;
  height: 20px;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border-radius: 50%;
  animation: ${pulse} 1.5s ease-in-out infinite;
`;

// Progress Bar with Animation
const progressFill = keyframes`
  0% { width: 0%; }
  100% { width: var(--progress-width); }
`;

const ProgressBar = styled.div<{ progress: number; animated?: boolean }>`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  overflow: hidden;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: ${props => props.progress}%;
    background: linear-gradient(90deg, #FF6B6B, #4ECDC4);
    border-radius: 4px;
    ${props => props.animated && css`
      animation: ${progressFill} 1s ease-out;
    `}
  }
`;

// Floating Action Button
const FloatingButton = styled(motion.button)`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// Notification System
const slideIn = keyframes`
  0% {
    transform: translateX(100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
`;

const slideOut = keyframes`
  0% {
    transform: translateX(0);
    opacity: 1;
  }
  100% {
    transform: translateX(100%);
    opacity: 0;
  }
`;

const NotificationContainer = styled.div<{ type: 'success' | 'error' | 'warning' | 'info' }>`
  position: fixed;
  top: 2rem;
  right: 2rem;
  background: ${props => {
    switch (props.type) {
      case 'success': return 'rgba(76, 175, 80, 0.9)';
      case 'error': return 'rgba(244, 67, 54, 0.9)';
      case 'warning': return 'rgba(255, 152, 0, 0.9)';
      case 'info': return 'rgba(33, 150, 243, 0.9)';
      default: return 'rgba(255, 255, 255, 0.9)';
    }
  }};
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  z-index: 1000;
  animation: ${slideIn} 0.3s ease-out;
  max-width: 400px;
`;

// Tooltip Component
const TooltipContainer = styled.div`
  position: relative;
  display: inline-block;
`;

const TooltipContent = styled.div<{ visible: boolean; position: 'top' | 'bottom' | 'left' | 'right' }>`
  position: absolute;
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.8rem;
  white-space: nowrap;
  z-index: 1000;
  opacity: ${props => props.visible ? 1 : 0};
  visibility: ${props => props.visible ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
  
  ${props => {
    switch (props.position) {
      case 'top':
        return css`
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          margin-bottom: 0.5rem;
        `;
      case 'bottom':
        return css`
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          margin-top: 0.5rem;
        `;
      case 'left':
        return css`
          right: 100%;
          top: 50%;
          transform: translateY(-50%);
          margin-right: 0.5rem;
        `;
      case 'right':
        return css`
          left: 100%;
          top: 50%;
          transform: translateY(-50%);
          margin-left: 0.5rem;
        `;
    }
  }}
  
  &::after {
    content: '';
    position: absolute;
    border: 5px solid transparent;
    ${props => {
      switch (props.position) {
        case 'top':
          return css`
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-top-color: rgba(0, 0, 0, 0.9);
          `;
        case 'bottom':
          return css`
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-bottom-color: rgba(0, 0, 0, 0.9);
          `;
        case 'left':
          return css`
            left: 100%;
            top: 50%;
            transform: translateY(-50%);
            border-left-color: rgba(0, 0, 0, 0.9);
          `;
        case 'right':
          return css`
            right: 100%;
            top: 50%;
            transform: translateY(-50%);
            border-right-color: rgba(0, 0, 0, 0.9);
          `;
      }
    }}
  }
`;

// Modal Component with Backdrop Blur
const ModalBackdrop = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(5px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ModalContent = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
`;

// Card Component with Hover Effects
const Card = styled(motion.div)<{ hover?: boolean }>`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  
  ${props => props.hover && css`
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      border-color: rgba(255, 255, 255, 0.4);
    }
  `}
`;

// Button with Ripple Effect
const RippleButton = styled(motion.button)<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  position: relative;
  background: ${props => {
    switch (props.variant) {
      case 'primary': return 'linear-gradient(45deg, #FF6B6B, #4ECDC4)';
      case 'secondary': return 'rgba(255, 255, 255, 0.1)';
      case 'danger': return 'linear-gradient(45deg, #F44336, #E91E63)';
      default: return 'linear-gradient(45deg, #FF6B6B, #4ECDC4)';
    }
  }};
  border: none;
  border-radius: 10px;
  padding: 1rem 2rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

// Particle System Component
export const ParticleSystem: React.FC<{ count?: number; active?: boolean }> = ({ 
  count = 20, 
  active = true 
}) => {
  if (!active) return null;

  return (
    <ParticleContainer>
      {Array.from({ length: count }, (_, i) => (
        <Particle
          key={i}
          delay={Math.random() * 2}
          duration={3 + Math.random() * 2}
          x={Math.random() * 100}
        />
      ))}
    </ParticleContainer>
  );
};

// Confetti Component
export const Confetti: React.FC<{ active?: boolean; count?: number }> = ({ 
  active = false, 
  count = 50 
}) => {
  if (!active) return null;

  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];

  return (
    <ConfettiContainer>
      {Array.from({ length: count }, (_, i) => (
        <ConfettiPiece
          key={i}
          delay={Math.random() * 2}
          x={Math.random() * 100}
          color={colors[Math.floor(Math.random() * colors.length)]}
        />
      ))}
    </ConfettiContainer>
  );
};

// Loading Component
export const Loading: React.FC<{ 
  size?: number; 
  color?: string; 
  type?: 'spinner' | 'pulse' | 'dots';
}> = ({ size = 40, color = '#4ECDC4', type = 'spinner' }) => {
  switch (type) {
    case 'pulse':
      return <PulseLoader />;
    case 'dots':
      return <div>Loading...</div>; // Implement dots animation
    default:
      return <LoadingSpinner size={size} color={color} />;
  }
};

// Progress Component
export const Progress: React.FC<{ 
  progress: number; 
  animated?: boolean;
  label?: string;
}> = ({ progress, animated = true, label }) => {
  return (
    <div>
      {label && <div style={{ color: 'white', marginBottom: '0.5rem' }}>{label}</div>}
      <ProgressBar progress={progress} animated={animated} />
    </div>
  );
};

// Floating Action Button Component
export const FloatingActionButton: React.FC<{
  icon: string;
  onClick: () => void;
  tooltip?: string;
}> = ({ icon, onClick, tooltip }) => {
  return (
    <Tooltip tooltip={tooltip} position="left">
      <FloatingButton
        onClick={onClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        {icon}
      </FloatingButton>
    </Tooltip>
  );
};

// Notification Component
export const Notification: React.FC<{
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  visible: boolean;
  onClose: () => void;
  duration?: number;
}> = ({ type, message, visible, onClose, duration = 5000 }) => {
  useEffect(() => {
    if (visible && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onClose]);

  if (!visible) return null;

  return (
    <NotificationContainer type={type}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{message}</span>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            marginLeft: '1rem'
          }}
        >
          ×
        </button>
      </div>
    </NotificationContainer>
  );
};

// Tooltip Component
export const Tooltip: React.FC<{
  children: React.ReactNode;
  tooltip: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}> = ({ children, tooltip, position = 'top' }) => {
  const [visible, setVisible] = useState(false);

  return (
    <TooltipContainer
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      <TooltipContent visible={visible} position={position}>
        {tooltip}
      </TooltipContent>
    </TooltipContainer>
  );
};

// Modal Component
export const Modal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}> = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <ModalBackdrop
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <ModalContent
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {title && (
              <h2 style={{ color: 'white', marginBottom: '1rem', textAlign: 'center' }}>
                {title}
              </h2>
            )}
            {children}
          </ModalContent>
        </ModalBackdrop>
      )}
    </AnimatePresence>
  );
};

// Enhanced Card Component
export const EnhancedCard: React.FC<{
  children: React.ReactNode;
  hover?: boolean;
  onClick?: () => void;
}> = ({ children, hover = true, onClick }) => {
  return (
    <Card
      hover={hover}
      onClick={onClick}
      whileHover={hover ? { scale: 1.02 } : {}}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </Card>
  );
};

// Button with Ripple Effect
export const RippleButtonComponent: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}> = ({ children, onClick, variant = 'primary', disabled = false }) => {
  return (
    <RippleButton
      variant={variant}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </RippleButton>
  );
};

// Scroll Reveal Hook
export const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [isInView, controls]);

  return { ref, controls };
};

// Scroll Reveal Component
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
}> = ({ children, direction = 'up', delay = 0 }) => {
  const { ref, controls } = useScrollReveal();

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0,
      x: direction === 'left' ? 50 : direction === 'right' ? -50 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

// Theme Showcase Component
export const ThemeShowcase: React.FC = () => {
  const { currentTheme, availableThemes, setTheme } = useTheme();

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: '1rem' 
    }}>
      {availableThemes.map((theme) => (
        <div
          key={theme.name}
          onClick={() => setTheme(theme.name.toLowerCase())}
          style={{
            background: theme.gradients.background,
            borderRadius: theme.borderRadius.medium,
            padding: '1rem',
            cursor: 'pointer',
            border: currentTheme.name === theme.name ? '2px solid' : '1px solid',
            borderColor: currentTheme.name === theme.name ? theme.colors.accent : theme.colors.primary,
            transition: 'all 0.3s ease',
            transform: currentTheme.name === theme.name ? 'scale(1.05)' : 'scale(1)',
            boxShadow: currentTheme.name === theme.name ? theme.shadows.large : theme.shadows.medium
          }}
        >
          <div style={{
            width: '100%',
            height: '60px',
            background: theme.gradients.primary,
            borderRadius: theme.borderRadius.small,
            marginBottom: '0.5rem'
          }} />
          <h3 style={{ 
            color: theme.colors.text,
            fontSize: theme.typography.fontSize.md,
            fontWeight: theme.typography.fontWeight.medium,
            marginBottom: '0.25rem'
          }}>
            {theme.name}
          </h3>
          <p style={{ 
            color: theme.colors.textSecondary,
            fontSize: theme.typography.fontSize.sm
          }}>
            {theme.name === '클래식' && '전통적인 디자인'}
            {theme.name === '다크' && '어두운 테마'}
            {theme.name === '네온' && '네온 효과'}
            {theme.name === '우드' && '나무 질감'}
            {theme.name === '미니멀' && '심플한 디자인'}
            {theme.name === '우주' && '우주 테마'}
            {theme.name === '사이버펑크' && '사이버펑크 스타일'}
            {theme.name === '레트로' && '레트로 스타일'}
            {theme.name === '자연' && '자연 친화적'}
          </p>
        </div>
      ))}
    </div>
  );
};

// Main Advanced UI Component with Theme Integration
export const AdvancedUI: React.FC = () => {
  const { currentTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('particles');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const tabs = [
    { id: 'particles', label: '파티클 효과', icon: '✨' },
    { id: 'animations', label: '애니메이션', icon: '🎬' },
    { id: 'interactions', label: '인터랙션', icon: '🎮' },
    { id: 'visualizations', label: '시각화', icon: '📊' },
    { id: 'themes', label: '테마', icon: '🎨' },
  ];

  return (
    <ThemeAwareContainer theme={currentTheme}>
      <div style={{ 
        padding: '2rem', 
        minHeight: '100vh',
        background: currentTheme.gradients.background 
      }}>
        {/* Header with Theme Selector */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem',
          padding: '1rem',
          background: currentTheme.colors.surface,
          borderRadius: currentTheme.borderRadius.medium,
          boxShadow: currentTheme.shadows.medium
        }}>
          <h1 style={{ 
            fontSize: currentTheme.typography.fontSize.xxl,
            fontWeight: currentTheme.typography.fontWeight.bold,
            color: currentTheme.colors.text
          }}>
            고급 UI/UX 시스템
          </h1>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <ThemeSelector />
            <ThemeAwareButton
              theme={currentTheme}
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen ? '창 모드' : '전체 화면'}
            </ThemeAwareButton>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          {tabs.map((tab) => (
            <ThemeAwareButton
              key={tab.id}
              theme={currentTheme}
              variant={activeTab === tab.id ? 'primary' : 'secondary'}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </ThemeAwareButton>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ 
          background: currentTheme.colors.surface,
          borderRadius: currentTheme.borderRadius.large,
          padding: '2rem',
          boxShadow: currentTheme.shadows.large,
          minHeight: '500px'
        }}>
          <AnimatePresence mode="wait">
            {activeTab === 'particles' && (
              <motion.div
                key="particles"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ParticleSystem />
              </motion.div>
            )}
            
            {activeTab === 'animations' && (
              <motion.div
                key="animations"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <AnimationShowcase />
              </motion.div>
            )}
            
            {activeTab === 'interactions' && (
              <motion.div
                key="interactions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <InteractionShowcase />
              </motion.div>
            )}
            
            {activeTab === 'visualizations' && (
              <motion.div
                key="visualizations"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <VisualizationShowcase />
              </motion.div>
            )}
            
            {activeTab === 'themes' && (
              <motion.div
                key="themes"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ThemeShowcase />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ThemeAwareContainer>
  );
};

// Wrapper Component with Theme Provider
export const AdvancedUIWithTheme: React.FC = () => {
  return (
    <ThemeProviderComponent>
      <AdvancedUI />
    </ThemeProviderComponent>
  );
};
