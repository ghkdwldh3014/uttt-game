import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const PuzzlesContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const PuzzlesHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const PuzzlesTitle = styled.h1`
  color: white;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const PuzzlesSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
`;

const DifficultySelector = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const DifficultyButton = styled(motion.button)<{ isActive: boolean; difficulty: string }>`
  background: ${props => props.isActive ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
  border: 2px solid ${props => {
    if (props.isActive) return '#4CAF50';
    switch (props.difficulty) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      case 'expert': return '#9C27B0';
      default: return 'rgba(255, 255, 255, 0.2)';
    }
  }};
  border-radius: 15px;
  padding: 1rem 2rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
`;

const PuzzlesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const PuzzleCard = styled(motion.div)<{ difficulty: string }>`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${props => {
      switch (props.difficulty) {
        case 'easy': return 'linear-gradient(45deg, #4CAF50, #8BC34A)';
        case 'medium': return 'linear-gradient(45deg, #FF9800, #FFC107)';
        case 'hard': return 'linear-gradient(45deg, #F44336, #E91E63)';
        case 'expert': return 'linear-gradient(45deg, #9C27B0, #673AB7)';
        default: return 'rgba(255, 255, 255, 0.2)';
      }
    }};
  }
`;

const PuzzleDifficulty = styled.div<{ difficulty: string }>`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: ${props => {
    switch (props.difficulty) {
      case 'easy': return 'rgba(76, 175, 80, 0.2)';
      case 'medium': return 'rgba(255, 152, 0, 0.2)';
      case 'hard': return 'rgba(244, 67, 54, 0.2)';
      case 'expert': return 'rgba(156, 39, 176, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  color: ${props => {
    switch (props.difficulty) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      case 'expert': return '#9C27B0';
      default: return 'white';
    }
  }};
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const PuzzleTitle = styled.h3`
  color: white;
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const PuzzleDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  line-height: 1.5;
`;

const PuzzleInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const PuzzleMode = styled.span`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
`;

const PuzzlePoints = styled.span`
  color: #4ECDC4;
  font-weight: bold;
`;

const PuzzleStats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  color: white;
  font-weight: bold;
  font-size: 1.1rem;
`;

const StatLabel = styled.div`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
`;

const SolveButton = styled(motion.button)`
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border: none;
  border-radius: 10px;
  padding: 1rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  transition: all 0.3s ease;
`;

const DailyPuzzleSection = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
`;

const DailyPuzzleTitle = styled.h2`
  color: white;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const DailyPuzzleDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
  margin-bottom: 2rem;
`;

const DailyPuzzleButton = styled(motion.button)`
  background: linear-gradient(45deg, #FFD700, #FFA500);
  border: none;
  border-radius: 15px;
  padding: 1.5rem 3rem;
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
`;

const Puzzles: React.FC = () => {
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<string>('all');

  // Mock data
  const puzzles = [
    {
      id: 1,
      title: '승리를 위한 결정적 수',
      description: '이 위치에서 승리를 확정지을 수 있는 최적의 수를 찾아보세요.',
      difficulty: 'easy',
      mode: 'UTTT',
      points: 25,
      solvedBy: 1247,
      accuracy: 78.5
    },
    {
      id: 2,
      title: '복잡한 중간게임',
      description: '중간게임에서 상대방의 공격을 막고 역공을 준비하는 수를 찾아보세요.',
      difficulty: 'medium',
      mode: 'STTT',
      points: 50,
      solvedBy: 892,
      accuracy: 65.2
    },
    {
      id: 3,
      title: '마스터급 엔드게임',
      description: '극도로 복잡한 엔드게임 상황에서 승리를 이끌어내는 수를 찾아보세요.',
      difficulty: 'hard',
      mode: 'UTTT',
      points: 100,
      solvedBy: 654,
      accuracy: 42.8
    },
    {
      id: 4,
      title: '전설의 퍼즐',
      description: '전 세계에서 단 몇 명만이 해결한 전설적인 퍼즐입니다.',
      difficulty: 'expert',
      mode: 'HTTT',
      points: 200,
      solvedBy: 23,
      accuracy: 12.5
    }
  ];

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '쉬움';
      case 'medium': return '보통';
      case 'hard': return '어려움';
      case 'expert': return '전문가';
      default: return difficulty;
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '🟢';
      case 'medium': return '🟡';
      case 'hard': return '🔴';
      case 'expert': return '🟣';
      default: return '⚪';
    }
  };

  const filteredPuzzles = selectedDifficulty === 'all' 
    ? puzzles 
    : puzzles.filter(puzzle => puzzle.difficulty === selectedDifficulty);

  return (
    <PuzzlesContainer>
      <PuzzlesHeader>
        <PuzzlesTitle>퍼즐</PuzzlesTitle>
        <PuzzlesSubtitle>
          매일 새로운 퍼즐로 실력을 향상시키세요!
        </PuzzlesSubtitle>
      </PuzzlesHeader>

      <DailyPuzzleSection>
        <DailyPuzzleTitle>오늘의 퍼즐</DailyPuzzleTitle>
        <DailyPuzzleDescription>
          매일 새로운 퍼즐이 제공됩니다. 해결하면 추가 포인트를 획득할 수 있습니다!
        </DailyPuzzleDescription>
        <DailyPuzzleButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          오늘의 퍼즐 풀기 (+50 포인트)
        </DailyPuzzleButton>
      </DailyPuzzleSection>

      <DifficultySelector>
        <DifficultyButton
          isActive={selectedDifficulty === 'all'}
          difficulty="all"
          onClick={() => setSelectedDifficulty('all')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          전체
        </DifficultyButton>
        <DifficultyButton
          isActive={selectedDifficulty === 'easy'}
          difficulty="easy"
          onClick={() => setSelectedDifficulty('easy')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🟢 쉬움
        </DifficultyButton>
        <DifficultyButton
          isActive={selectedDifficulty === 'medium'}
          difficulty="medium"
          onClick={() => setSelectedDifficulty('medium')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🟡 보통
        </DifficultyButton>
        <DifficultyButton
          isActive={selectedDifficulty === 'hard'}
          difficulty="hard"
          onClick={() => setSelectedDifficulty('hard')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🔴 어려움
        </DifficultyButton>
        <DifficultyButton
          isActive={selectedDifficulty === 'expert'}
          difficulty="expert"
          onClick={() => setSelectedDifficulty('expert')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🟣 전문가
        </DifficultyButton>
      </DifficultySelector>

      <PuzzlesGrid>
        {filteredPuzzles.map((puzzle, index) => (
          <PuzzleCard
            key={puzzle.id}
            difficulty={puzzle.difficulty}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <PuzzleDifficulty difficulty={puzzle.difficulty}>
              {getDifficultyIcon(puzzle.difficulty)} {getDifficultyText(puzzle.difficulty)}
            </PuzzleDifficulty>

            <PuzzleTitle>{puzzle.title}</PuzzleTitle>
            <PuzzleDescription>{puzzle.description}</PuzzleDescription>

            <PuzzleInfo>
              <PuzzleMode>{puzzle.mode}</PuzzleMode>
              <PuzzlePoints>+{puzzle.points} 포인트</PuzzlePoints>
            </PuzzleInfo>

            <PuzzleStats>
              <StatItem>
                <StatValue>{puzzle.solvedBy.toLocaleString()}</StatValue>
                <StatLabel>해결한 사람</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>{puzzle.accuracy}%</StatValue>
                <StatLabel>정답률</StatLabel>
              </StatItem>
            </PuzzleStats>

            <SolveButton
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              퍼즐 풀기
            </SolveButton>
          </PuzzleCard>
        ))}
      </PuzzlesGrid>
    </PuzzlesContainer>
  );
};

export default Puzzles;
