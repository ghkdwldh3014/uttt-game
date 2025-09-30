import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const LeaderboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const LeaderboardHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const LeaderboardTitle = styled.h1`
  color: white;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const LeaderboardSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
`;

const ModeSelector = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ModeButton = styled(motion.button)<{ isActive: boolean }>`
  background: ${props => props.isActive ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
  border: 2px solid ${props => props.isActive ? '#4CAF50' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 15px;
  padding: 1rem 2rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
`;

const LeaderboardTable = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 60px 1fr 120px 120px 120px;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 1rem;
`;

const HeaderCell = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-weight: bold;
  text-align: center;
`;

const TableRow = styled(motion.div)<{ rank: number }>`
  display: grid;
  grid-template-columns: 60px 1fr 120px 120px 120px;
  gap: 1rem;
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 0.5rem;
  background: ${props => {
    if (props.rank === 1) return 'rgba(255, 215, 0, 0.2)';
    if (props.rank === 2) return 'rgba(192, 192, 192, 0.2)';
    if (props.rank === 3) return 'rgba(205, 127, 50, 0.2)';
    return 'rgba(255, 255, 255, 0.05)';
  }};
  border: ${props => {
    if (props.rank <= 3) return '2px solid rgba(255, 255, 255, 0.3)';
    return '1px solid rgba(255, 255, 255, 0.1)';
  }};
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }
`;

const RankCell = styled.div<{ rank: number }>`
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: ${props => {
    if (props.rank === 1) return '#FFD700';
    if (props.rank === 2) return '#C0C0C0';
    if (props.rank === 3) return '#CD7F32';
    return 'white';
  }};
`;

const PlayerCell = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const PlayerAvatar = styled.div<{ rating: number }>`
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

const PlayerInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const PlayerName = styled.div`
  color: white;
  font-weight: bold;
`;

const PlayerTitle = styled.div`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
`;

const StatCell = styled.div`
  color: white;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MedalIcon = styled.span`
  font-size: 1.5rem;
  margin-right: 0.5rem;
`;

const Leaderboard: React.FC = () => {
  const [selectedMode, setSelectedMode] = React.useState<'UTTT' | 'STTT' | 'HTTT'>('UTTT');

  // Mock data
  const leaderboardData = {
    UTTT: [
      { rank: 1, username: 'ChessMaster', rating: 2850, games: 1247, winRate: 78.5 },
      { rank: 2, username: 'TicTacPro', rating: 2720, games: 892, winRate: 72.3 },
      { rank: 3, username: 'BoardKing', rating: 2680, games: 654, winRate: 69.8 },
      { rank: 4, username: 'StrategyGuru', rating: 2450, games: 423, winRate: 65.2 },
      { rank: 5, username: 'GameWizard', rating: 2380, games: 567, winRate: 63.1 },
      { rank: 6, username: 'UltimatePlayer', rating: 2250, games: 789, winRate: 58.7 },
      { rank: 7, username: 'TicTacChamp', rating: 2180, games: 345, winRate: 56.2 },
      { rank: 8, username: 'BoardMaster', rating: 2120, games: 456, winRate: 54.8 },
      { rank: 9, username: 'GameLegend', rating: 2080, games: 678, winRate: 52.3 },
      { rank: 10, username: 'StrategyKing', rating: 2020, games: 234, winRate: 50.9 }
    ],
    STTT: [
      { rank: 1, username: 'SuperMaster', rating: 3200, games: 567, winRate: 82.1 },
      { rank: 2, username: 'BoardGenius', rating: 2980, games: 423, winRate: 75.6 },
      { rank: 3, username: 'StrategyPro', rating: 2850, games: 345, winRate: 71.2 },
      { rank: 4, username: 'GameExpert', rating: 2720, games: 234, winRate: 68.8 },
      { rank: 5, username: 'TicTacHero', rating: 2580, games: 189, winRate: 65.1 }
    ],
    HTTT: [
      { rank: 1, username: 'HyperMaster', rating: 4500, games: 89, winRate: 89.9 },
      { rank: 2, username: 'UltimateGenius', rating: 4200, games: 67, winRate: 85.1 },
      { rank: 3, username: 'HyperPro', rating: 3980, games: 45, winRate: 82.2 },
      { rank: 4, username: 'GameLegend', rating: 3750, games: 34, winRate: 79.4 },
      { rank: 5, username: 'StrategyMaster', rating: 3520, games: 28, winRate: 75.0 }
    ]
  };

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '';
    }
  };

  const getRatingTier = (rating: number) => {
    if (rating >= 4000) return 'Master';
    if (rating >= 3000) return 'Expert';
    if (rating >= 2000) return 'Advanced';
    return 'Beginner';
  };

  const currentData = leaderboardData[selectedMode];

  return (
    <LeaderboardContainer>
      <LeaderboardHeader>
        <LeaderboardTitle>리더보드</LeaderboardTitle>
        <LeaderboardSubtitle>
          최고의 플레이어들과 경쟁해보세요!
        </LeaderboardSubtitle>
      </LeaderboardHeader>

      <ModeSelector>
        <ModeButton
          isActive={selectedMode === 'UTTT'}
          onClick={() => setSelectedMode('UTTT')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Ultimate Tic Tac Toe
        </ModeButton>
        <ModeButton
          isActive={selectedMode === 'STTT'}
          onClick={() => setSelectedMode('STTT')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Super Tic Tac Toe
        </ModeButton>
        <ModeButton
          isActive={selectedMode === 'HTTT'}
          onClick={() => setSelectedMode('HTTT')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Hyper Tic Tac Toe
        </ModeButton>
      </ModeSelector>

      <LeaderboardTable>
        <TableHeader>
          <HeaderCell>순위</HeaderCell>
          <HeaderCell>플레이어</HeaderCell>
          <HeaderCell>레이팅</HeaderCell>
          <HeaderCell>게임 수</HeaderCell>
          <HeaderCell>승률</HeaderCell>
        </TableHeader>

        {currentData.map((player, index) => (
          <TableRow
            key={player.username}
            rank={player.rank}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <RankCell rank={player.rank}>
              {getMedalIcon(player.rank)}
              {player.rank}
            </RankCell>
            <PlayerCell>
              <PlayerAvatar rating={player.rating}>
                {player.username.charAt(0).toUpperCase()}
              </PlayerAvatar>
              <PlayerInfo>
                <PlayerName>{player.username}</PlayerName>
                <PlayerTitle>{getRatingTier(player.rating)}</PlayerTitle>
              </PlayerInfo>
            </PlayerCell>
            <StatCell>{player.rating}</StatCell>
            <StatCell>{player.games}</StatCell>
            <StatCell>{player.winRate}%</StatCell>
          </TableRow>
        ))}
      </LeaderboardTable>
    </LeaderboardContainer>
  );
};

export default Leaderboard;
