import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useAuth';

const HeaderContainer = styled.header`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: white;
`;

const UserAvatar = styled.div<{ rating: number }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(45deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: white;
  border: 2px solid ${props => {
    if (props.rating >= 4000) return '#FFD700';
    if (props.rating >= 3000) return '#C0C0C0';
    if (props.rating >= 2000) return '#CD7F32';
    return '#808080';
  }};
`;

const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const Username = styled.span`
  font-weight: 600;
  font-size: 0.9rem;
`;

const UserRating = styled.span`
  font-size: 0.8rem;
  opacity: 0.8;
`;

const NotificationButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const NotificationBadge = styled.div`
  position: absolute;
  top: -5px;
  right: -5px;
  background: #FF6B6B;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: bold;
`;

const SettingsButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useApp();

  const handleLogout = () => {
    logout();
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const getRatingTier = (rating: number) => {
    if (rating >= 4000) return 'Master';
    if (rating >= 3000) return 'Expert';
    if (rating >= 2000) return 'Advanced';
    return 'Beginner';
  };

  return (
    <HeaderContainer>
      <Logo>
        <LogoIcon>🎯</LogoIcon>
        <span>UTTT Pro</span>
      </Logo>

      <HeaderActions>
        <NotificationButton>
          🔔
          <NotificationBadge>3</NotificationBadge>
        </NotificationButton>

        <SettingsButton onClick={toggleTheme}>
          {theme === 'light' ? '🌙' : '☀️'}
        </SettingsButton>

        {user && (
          <UserInfo>
            <UserAvatar rating={user.rating.UTTT}>
              {user.username.charAt(0).toUpperCase()}
            </UserAvatar>
            <UserDetails>
              <Username>{user.username}</Username>
              <UserRating>
                {getRatingTier(user.rating.UTTT)} ({user.rating.UTTT})
              </UserRating>
            </UserDetails>
            <SettingsButton onClick={handleLogout}>
              🚪
            </SettingsButton>
          </UserInfo>
        )}
      </HeaderActions>
    </HeaderContainer>
  );
};

export default Header;
