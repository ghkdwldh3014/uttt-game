import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const AnalysisContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const AnalysisHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const AnalysisTitle = styled.h1`
  color: white;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const AnalysisSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
`;

const AnalysisTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const TabButton = styled(motion.button)<{ isActive: boolean }>`
  background: ${props => props.isActive ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
  border: 2px solid ${props => props.isActive ? '#4CAF50' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 15px;
  padding: 1rem 2rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
`;

const AnalysisContent = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const GameHistoryGrid = styled.div`
  display: grid;
  gap: 1rem;
`;

const GameHistoryItem = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }
`;

const GameInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const GameMode = styled.span`
  color: white;
  font-weight: bold;
  font-size: 1.1rem;
`;

const GameDetails = styled.div`
  display: flex;
  gap: 1rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
`;

const GameResult = styled.div<{ result: string }>`
  color: ${props => {
    switch (props.result) {
      case 'win': return '#4CAF50';
      case 'loss': return '#F44336';
      case 'draw': return '#FF9800';
      default: return 'white';
    }
  }};
  font-weight: bold;
  font-size: 1.1rem;
`;

const GameActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled(motion.button)<{ variant: string }>`
  background: ${props => {
    switch (props.variant) {
      case 'primary': return 'linear-gradient(45deg, #FF6B6B, #4ECDC4)';
      case 'secondary': return 'rgba(255, 255, 255, 0.1)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: white;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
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

const StatChange = styled.div<{ positive: boolean }>`
  color: ${props => props.positive ? '#4CAF50' : '#F44336'};
  font-size: 0.8rem;
  margin-top: 0.25rem;
`;

const Analysis: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'history' | 'stats' | 'insights'>('history');

  // Mock data
  const gameHistory = [
    {
      id: 1,
      mode: 'UTTT',
      timeControl: 'rapid',
      opponent: 'ChessMaster',
      result: 'win',
      ratingChange: +15,
      duration: '12:34',
      moves: 45,
      playedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      mode: 'STTT',
      timeControl: 'blitz',
      opponent: 'TicTacPro',
      result: 'loss',
      ratingChange: -12,
      duration: '8:45',
      moves: 32,
      playedAt: '2024-01-14T15:20:00Z'
    },
    {
      id: 3,
      mode: 'UTTT',
      timeControl: 'rapid',
      opponent: 'BoardKing',
      result: 'draw',
      ratingChange: 0,
      duration: '25:12',
      moves: 67,
      playedAt: '2024-01-13T09:15:00Z'
    }
  ];

  const stats = {
    totalGames: 156,
    winRate: 57.1,
    averageRating: 2450,
    bestRating: 2680,
    currentStreak: 3,
    longestStreak: 8
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getResultText = (result: string) => {
    switch (result) {
      case 'win': return '승리';
      case 'loss': return '패배';
      case 'draw': return '무승부';
      default: return result;
    }
  };

  return (
    <AnalysisContainer>
      <AnalysisHeader>
        <AnalysisTitle>게임 분석</AnalysisTitle>
        <AnalysisSubtitle>
          게임 기록을 분석하고 실력을 향상시키세요!
        </AnalysisSubtitle>
      </AnalysisHeader>

      <AnalysisTabs>
        <TabButton
          isActive={activeTab === 'history'}
          onClick={() => setActiveTab('history')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          게임 기록
        </TabButton>
        <TabButton
          isActive={activeTab === 'stats'}
          onClick={() => setActiveTab('stats')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          통계
        </TabButton>
        <TabButton
          isActive={activeTab === 'insights'}
          onClick={() => setActiveTab('insights')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          인사이트
        </TabButton>
      </AnalysisTabs>

      <AnalysisContent>
        {activeTab === 'history' && (
          <GameHistoryGrid>
            {gameHistory.map((game, index) => (
              <GameHistoryItem
                key={game.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GameInfo>
                  <GameMode>{game.mode} - {game.timeControl}</GameMode>
                  <GameDetails>
                    <span>vs {game.opponent}</span>
                    <span>•</span>
                    <span>{game.duration}</span>
                    <span>•</span>
                    <span>{game.moves}수</span>
                    <span>•</span>
                    <span>{formatDate(game.playedAt)}</span>
                  </GameDetails>
                </GameInfo>
                <GameResult result={game.result}>
                  {getResultText(game.result)}
                  {game.ratingChange !== 0 && (
                    <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>
                      {game.ratingChange > 0 ? '+' : ''}{game.ratingChange}
                    </div>
                  )}
                </GameResult>
                <GameActions>
                  <ActionButton
                    variant="primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    분석
                  </ActionButton>
                  <ActionButton
                    variant="secondary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    재생
                  </ActionButton>
                </GameActions>
              </GameHistoryItem>
            ))}
          </GameHistoryGrid>
        )}

        {activeTab === 'stats' && (
          <StatsGrid>
            <StatCard>
              <StatValue>{stats.totalGames}</StatValue>
              <StatLabel>총 게임</StatLabel>
              <StatChange positive={true}>+12 이번 주</StatChange>
            </StatCard>
            <StatCard>
              <StatValue>{stats.winRate}%</StatValue>
              <StatLabel>승률</StatLabel>
              <StatChange positive={true}>+2.3% 이번 주</StatChange>
            </StatCard>
            <StatCard>
              <StatValue>{stats.averageRating}</StatValue>
              <StatLabel>평균 레이팅</StatLabel>
              <StatChange positive={true}>+45 이번 달</StatChange>
            </StatCard>
            <StatCard>
              <StatValue>{stats.bestRating}</StatValue>
              <StatLabel>최고 레이팅</StatLabel>
              <StatChange positive={false}>-30 최근</StatChange>
            </StatCard>
            <StatCard>
              <StatValue>{stats.currentStreak}</StatValue>
              <StatLabel>현재 연승</StatLabel>
              <StatChange positive={true}>+3</StatChange>
            </StatCard>
            <StatCard>
              <StatValue>{stats.longestStreak}</StatValue>
              <StatLabel>최장 연승</StatLabel>
              <StatChange positive={false}>-</StatChange>
            </StatCard>
          </StatsGrid>
        )}

        {activeTab === 'insights' && (
          <div>
            <h3 style={{ color: 'white', marginBottom: '1rem' }}>게임 인사이트</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6 }}>
              분석 기능은 준비 중입니다. 곧 더 자세한 게임 분석과 인사이트를 제공할 예정입니다.
            </p>
          </div>
        )}
      </AnalysisContent>
    </AnalysisContainer>
  );
};

export default Analysis;
