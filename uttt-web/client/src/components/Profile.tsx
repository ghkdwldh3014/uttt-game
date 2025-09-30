import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ProfileContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const ProfileHeader = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const Avatar = styled.div<{ rating: number }>`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(45deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: bold;
  color: white;
  border: 4px solid ${props => {
    if (props.rating >= 4000) return '#FFD700';
    if (props.rating >= 3000) return '#C0C0C0';
    if (props.rating >= 2000) return '#CD7F32';
    return '#808080';
  }};
`;

const ProfileInfo = styled.div`
  flex: 1;
`;

const Username = styled.h1`
  color: white;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const Title = styled.span`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  margin-bottom: 1rem;
  display: block;
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
`;

const StatValue = styled.div`
  color: white;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
`;

const RatingSection = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const SectionTitle = styled.h2`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
`;

const RatingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const RatingCard = styled.div<{ rating: number }>`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
  border: 2px solid ${props => {
    if (props.rating >= 4000) return '#FFD700';
    if (props.rating >= 3000) return '#C0C0C0';
    if (props.rating >= 2000) return '#CD7F32';
    return '#808080';
  }};
`;

const RatingMode = styled.h3`
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const RatingValue = styled.div`
  color: white;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const RatingTier = styled.div`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
`;

const AchievementsSection = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const AchievementGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
`;

const AchievementCard = styled.div<{ rarity: string }>`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
  border: 2px solid ${props => {
    switch (props.rarity) {
      case 'legendary': return '#FFD700';
      case 'epic': return '#9C27B0';
      case 'rare': return '#2196F3';
      default: return 'rgba(255, 255, 255, 0.2)';
    }
  }};
`;

const AchievementIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
`;

const AchievementName = styled.h4`
  color: white;
  font-size: 1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const AchievementDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
`;

const AchievementPoints = styled.span`
  color: #4ECDC4;
  font-size: 0.9rem;
  font-weight: bold;
`;

const Profile: React.FC = () => {
  // Mock data - 실제로는 useAuth 훅에서 가져올 것
  const user = {
    username: 'PlayerOne',
    rating: {
      UTTT: 2450,
      STTT: 2100,
      HTTT: 1800
    },
    stats: {
      gamesPlayed: 156,
      gamesWon: 89,
      gamesLost: 52,
      gamesDrawn: 15,
      winRate: 57.1,
      longestWinStreak: 8,
      currentWinStreak: 3
    },
    achievements: [
      {
        id: 'first_win',
        name: '첫 걸음',
        description: '첫 승리 달성',
        icon: '🏆',
        rarity: 'common',
        points: 100
      },
      {
        id: 'win_streak_5',
        name: '연승 전설',
        description: '5연승 달성',
        icon: '🔥',
        rarity: 'rare',
        points: 200
      },
      {
        id: 'ultimate_expert',
        name: '얼티밋 전문가',
        description: 'UTTT에서 레이팅 4000+',
        icon: '🎯',
        rarity: 'epic',
        points: 1000
      }
    ]
  };

  const getRatingTier = (rating: number) => {
    if (rating >= 4000) return 'Master';
    if (rating >= 3000) return 'Expert';
    if (rating >= 2000) return 'Advanced';
    return 'Beginner';
  };

  return (
    <ProfileContainer>
      <ProfileHeader>
        <Avatar rating={user.rating.UTTT}>
          {user.username.charAt(0).toUpperCase()}
        </Avatar>
        <ProfileInfo>
          <Username>{user.username}</Username>
          <Title>Advanced Player</Title>
          <Stats>
            <StatCard>
              <StatValue>{user.stats.gamesPlayed}</StatValue>
              <StatLabel>총 게임</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{user.stats.winRate}%</StatValue>
              <StatLabel>승률</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{user.stats.longestWinStreak}</StatValue>
              <StatLabel>최장 연승</StatLabel>
            </StatCard>
            <StatCard>
              <StatValue>{user.stats.currentWinStreak}</StatValue>
              <StatLabel>현재 연승</StatLabel>
            </StatCard>
          </Stats>
        </ProfileInfo>
      </ProfileHeader>

      <RatingSection>
        <SectionTitle>레이팅</SectionTitle>
        <RatingGrid>
          <RatingCard rating={user.rating.UTTT}>
            <RatingMode>Ultimate Tic Tac Toe</RatingMode>
            <RatingValue>{user.rating.UTTT}</RatingValue>
            <RatingTier>{getRatingTier(user.rating.UTTT)}</RatingTier>
          </RatingCard>
          <RatingCard rating={user.rating.STTT}>
            <RatingMode>Super Tic Tac Toe</RatingMode>
            <RatingValue>{user.rating.STTT}</RatingValue>
            <RatingTier>{getRatingTier(user.rating.STTT)}</RatingTier>
          </RatingCard>
          <RatingCard rating={user.rating.HTTT}>
            <RatingMode>Hyper Tic Tac Toe</RatingMode>
            <RatingValue>{user.rating.HTTT}</RatingValue>
            <RatingTier>{getRatingTier(user.rating.HTTT)}</RatingTier>
          </RatingCard>
        </RatingGrid>
      </RatingSection>

      <AchievementsSection>
        <SectionTitle>업적</SectionTitle>
        <AchievementGrid>
          {user.achievements.map((achievement) => (
            <AchievementCard key={achievement.id} rarity={achievement.rarity}>
              <AchievementIcon>{achievement.icon}</AchievementIcon>
              <AchievementName>{achievement.name}</AchievementName>
              <AchievementDescription>{achievement.description}</AchievementDescription>
              <AchievementPoints>+{achievement.points} 포인트</AchievementPoints>
            </AchievementCard>
          ))}
        </AchievementGrid>
      </AchievementsSection>
    </ProfileContainer>
  );
};

export default Profile;
