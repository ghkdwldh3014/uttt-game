import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useAuth';

const SidebarContainer = styled.aside<{ isOpen: boolean }>`
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: 250px;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  z-index: 200;
  transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  transition: transform 0.3s ease;

  @media (max-width: 768px) {
    transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  }
`;

const SidebarHeader = styled.div`
  padding: 2rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const SidebarTitle = styled.h2`
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0;
`;

const Navigation = styled.nav`
  flex: 1;
  padding: 1rem 0;
`;

const NavSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 1.5rem 1rem;
`;

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }

  &.active {
    background: rgba(255, 255, 255, 0.15);
    color: white;
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
    }
  }
`;

const NavIcon = styled.span`
  font-size: 1.2rem;
  width: 20px;
  text-align: center;
`;

const NavText = styled.span`
  font-weight: 500;
`;

const SidebarFooter = styled.div`
  padding: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
`;

const UserStats = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.8rem;
`;

const StatItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.span`
  opacity: 0.7;
`;

const StatValue = styled.span`
  font-weight: 600;
`;

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useApp();
  const location = useLocation();

  const navigationItems = [
    {
      section: '게임',
      items: [
        { path: '/', icon: '🏠', text: '홈', exact: true },
        { path: '/lobby', icon: '🎮', text: '로비' },
        { path: '/puzzles', icon: '🧩', text: '퍼즐' },
        { path: '/analysis', icon: '📊', text: '분석' },
      ]
    },
    {
      section: '커뮤니티',
      items: [
        { path: '/leaderboard', icon: '🏆', text: '리더보드' },
        { path: '/tournaments', icon: '🎯', text: '토너먼트' },
        { path: '/profile', icon: '👤', text: '프로필' },
      ]
    },
    {
      section: '설정',
      items: [
        { path: '/settings', icon: '⚙️', text: '설정' },
        { path: '/ai-helper', icon: '🤖', text: 'AI 도움' },
        { path: '/subscription', icon: '💎', text: '구독' },
        { path: '/advanced-ui', icon: '🎨', text: '고급 UI' },
      ]
    }
  ];

  const getWinRate = () => {
    if (!user || user.stats.gamesPlayed === 0) return '0%';
    return `${Math.round((user.stats.gamesWon / user.stats.gamesPlayed) * 100)}%`;
  };

  const getCurrentStreak = () => {
    return user?.stats.currentWinStreak || 0;
  };

  return (
    <SidebarContainer isOpen={sidebarOpen}>
      <SidebarHeader>
        <SidebarTitle>UTTT Pro</SidebarTitle>
      </SidebarHeader>

      <Navigation>
        {navigationItems.map((section, sectionIndex) => (
          <NavSection key={sectionIndex}>
            <SectionTitle>{section.section}</SectionTitle>
            {section.items.map((item, itemIndex) => (
              <NavItem
                key={itemIndex}
                to={item.path}
                end={item.exact}
                onClick={() => {
                  if (window.innerWidth <= 768) {
                    setSidebarOpen(false);
                  }
                }}
              >
                <NavIcon>{item.icon}</NavIcon>
                <NavText>{item.text}</NavText>
              </NavItem>
            ))}
          </NavSection>
        ))}
      </Navigation>

      {user && (
        <SidebarFooter>
          <UserStats>
            <StatItem>
              <StatLabel>승률</StatLabel>
              <StatValue>{getWinRate()}</StatValue>
            </StatItem>
            <StatItem>
              <StatLabel>연승</StatLabel>
              <StatValue>{getCurrentStreak()}</StatValue>
            </StatItem>
            <StatItem>
              <StatLabel>포인트</StatLabel>
              <StatValue>{user.points.toLocaleString()}</StatValue>
            </StatItem>
          </UserStats>
        </SidebarFooter>
      )}
    </SidebarContainer>
  );
};

export default Sidebar;
