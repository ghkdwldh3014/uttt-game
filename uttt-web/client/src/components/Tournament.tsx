import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const TournamentContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const TournamentHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const TournamentTitle = styled.h1`
  color: white;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const TournamentSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
`;

const TournamentTabs = styled.div`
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

const TournamentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
`;

const TournamentCard = styled(motion.div)<{ status: string }>`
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
      switch (props.status) {
        case 'upcoming': return 'linear-gradient(45deg, #4CAF50, #8BC34A)';
        case 'ongoing': return 'linear-gradient(45deg, #FF9800, #FFC107)';
        case 'finished': return 'linear-gradient(45deg, #9E9E9E, #BDBDBD)';
        default: return 'rgba(255, 255, 255, 0.2)';
      }
    }};
  }
`;

const TournamentStatus = styled.div<{ status: string }>`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: ${props => {
    switch (props.status) {
      case 'upcoming': return 'rgba(76, 175, 80, 0.2)';
      case 'ongoing': return 'rgba(255, 152, 0, 0.2)';
      case 'finished': return 'rgba(158, 158, 158, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'upcoming': return '#4CAF50';
      case 'ongoing': return '#FF9800';
      case 'finished': return '#9E9E9E';
      default: return 'white';
    }
  }};
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const TournamentName = styled.h3`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const TournamentInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const InfoLabel = styled.span`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
`;

const InfoValue = styled.span`
  color: white;
  font-weight: bold;
`;

const PrizePool = styled.div`
  background: rgba(255, 215, 0, 0.2);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  margin-bottom: 1.5rem;
`;

const PrizeLabel = styled.div`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
  margin-bottom: 0.25rem;
`;

const PrizeAmount = styled.div`
  color: #FFD700;
  font-size: 1.5rem;
  font-weight: bold;
`;

const Participants = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const ParticipantAvatars = styled.div`
  display: flex;
  gap: -10px;
`;

const ParticipantAvatar = styled.div`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: linear-gradient(45deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.2);
  margin-left: -10px;

  &:first-child {
    margin-left: 0;
  }
`;

const ParticipantCount = styled.span`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
`;

const JoinButton = styled(motion.button)<{ disabled: boolean }>`
  background: ${props => props.disabled ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(45deg, #FF6B6B, #4ECDC4)'};
  border: none;
  border-radius: 10px;
  padding: 1rem;
  color: white;
  font-weight: bold;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  width: 100%;
  opacity: ${props => props.disabled ? 0.5 : 1};
  transition: all 0.3s ease;
`;

const Tournament: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'upcoming' | 'ongoing' | 'finished'>('upcoming');

  // Mock data
  const tournaments = {
    upcoming: [
      {
        id: 1,
        name: 'UTTT 월간 챔피언십',
        mode: 'UTTT',
        timeControl: 'rapid',
        entryFee: 1000,
        prizePool: 50000,
        maxParticipants: 64,
        currentParticipants: 32,
        startDate: '2024-01-15T10:00:00Z',
        status: 'upcoming'
      },
      {
        id: 2,
        name: 'STTT 스피드 토너먼트',
        mode: 'STTT',
        timeControl: 'blitz',
        entryFee: 500,
        prizePool: 25000,
        maxParticipants: 32,
        currentParticipants: 18,
        startDate: '2024-01-20T14:00:00Z',
        status: 'upcoming'
      }
    ],
    ongoing: [
      {
        id: 3,
        name: 'HTTT 마스터 클래스',
        mode: 'HTTT',
        timeControl: 'ordinary',
        entryFee: 2000,
        prizePool: 100000,
        maxParticipants: 16,
        currentParticipants: 16,
        startDate: '2024-01-10T09:00:00Z',
        status: 'ongoing'
      }
    ],
    finished: [
      {
        id: 4,
        name: 'UTTT 신년 토너먼트',
        mode: 'UTTT',
        timeControl: 'rapid',
        entryFee: 1000,
        prizePool: 75000,
        maxParticipants: 128,
        currentParticipants: 128,
        startDate: '2024-01-01T10:00:00Z',
        status: 'finished'
      }
    ]
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming': return '예정';
      case 'ongoing': return '진행중';
      case 'finished': return '종료';
      default: return status;
    }
  };

  const canJoin = (tournament: any) => {
    return tournament.status === 'upcoming' && 
           tournament.currentParticipants < tournament.maxParticipants;
  };

  const currentTournaments = tournaments[activeTab];

  return (
    <TournamentContainer>
      <TournamentHeader>
        <TournamentTitle>토너먼트</TournamentTitle>
        <TournamentSubtitle>
          최고의 플레이어들과 경쟁하고 상금을 획득하세요!
        </TournamentSubtitle>
      </TournamentHeader>

      <TournamentTabs>
        <TabButton
          isActive={activeTab === 'upcoming'}
          onClick={() => setActiveTab('upcoming')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          예정된 토너먼트
        </TabButton>
        <TabButton
          isActive={activeTab === 'ongoing'}
          onClick={() => setActiveTab('ongoing')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          진행중인 토너먼트
        </TabButton>
        <TabButton
          isActive={activeTab === 'finished'}
          onClick={() => setActiveTab('finished')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          종료된 토너먼트
        </TabButton>
      </TournamentTabs>

      <TournamentGrid>
        {currentTournaments.map((tournament, index) => (
          <TournamentCard
            key={tournament.id}
            status={tournament.status}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <TournamentStatus status={tournament.status}>
              {getStatusText(tournament.status)}
            </TournamentStatus>

            <TournamentName>{tournament.name}</TournamentName>

            <TournamentInfo>
              <InfoRow>
                <InfoLabel>게임 모드</InfoLabel>
                <InfoValue>{tournament.mode}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>시간 제어</InfoLabel>
                <InfoValue>{tournament.timeControl}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>시작 시간</InfoLabel>
                <InfoValue>{formatDate(tournament.startDate)}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>참가비</InfoLabel>
                <InfoValue>{tournament.entryFee.toLocaleString()} 포인트</InfoValue>
              </InfoRow>
            </TournamentInfo>

            <PrizePool>
              <PrizeLabel>총 상금</PrizeLabel>
              <PrizeAmount>{tournament.prizePool.toLocaleString()} 포인트</PrizeAmount>
            </PrizePool>

            <Participants>
              <ParticipantAvatars>
                {Array.from({ length: Math.min(tournament.currentParticipants, 5) }, (_, i) => (
                  <ParticipantAvatar key={i}>
                    {String.fromCharCode(65 + i)}
                  </ParticipantAvatar>
                ))}
              </ParticipantAvatars>
              <ParticipantCount>
                {tournament.currentParticipants}/{tournament.maxParticipants} 참가
              </ParticipantCount>
            </Participants>

            <JoinButton
              disabled={!canJoin(tournament)}
              whileHover={canJoin(tournament) ? { scale: 1.02 } : {}}
              whileTap={canJoin(tournament) ? { scale: 0.98 } : {}}
            >
              {canJoin(tournament) ? '참가하기' : '참가 불가'}
            </JoinButton>
          </TournamentCard>
        ))}
      </TournamentGrid>
    </TournamentContainer>
  );
};

export default Tournament;
