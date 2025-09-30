import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { TournamentBracket, TournamentRound, TournamentMatch } from '../game/TournamentSystem';

const BracketContainer = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  overflow-x: auto;
`;

const BracketTitle = styled.h2`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 2rem;
  text-align: center;
`;

const BracketGrid = styled.div`
  display: flex;
  gap: 2rem;
  min-width: max-content;
`;

const RoundColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 200px;
`;

const RoundTitle = styled.h3`
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 1rem;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
`;

const MatchContainer = styled(motion.div)<{ status: string }>`
  background: ${props => {
    switch (props.status) {
      case 'finished': return 'rgba(76, 175, 80, 0.2)';
      case 'ongoing': return 'rgba(255, 152, 0, 0.2)';
      default: return 'rgba(255, 255, 255, 0.05)';
    }
  }};
  border: 1px solid ${props => {
    switch (props.status) {
      case 'finished': return 'rgba(76, 175, 80, 0.3)';
      case 'ongoing': return 'rgba(255, 152, 0, 0.3)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 1rem;
`;

const PlayerSlot = styled.div<{ isWinner: boolean; isBye: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-radius: 5px;
  background: ${props => {
    if (props.isBye) return 'rgba(158, 158, 158, 0.2)';
    if (props.isWinner) return 'rgba(76, 175, 80, 0.3)';
    return 'rgba(255, 255, 255, 0.05)';
  }};
  margin-bottom: 0.25rem;
  color: ${props => {
    if (props.isBye) return 'rgba(255, 255, 255, 0.5)';
    return 'white';
  }};
  font-weight: ${props => props.isWinner ? 'bold' : 'normal'};
`;

const PlayerAvatar = styled.div<{ isWinner: boolean }>`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: ${props => props.isWinner ? 'linear-gradient(45deg, #4CAF50, #8BC34A)' : 'linear-gradient(45deg, #667eea, #764ba2)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
  color: white;
`;

const PlayerName = styled.span`
  flex: 1;
  font-size: 0.9rem;
`;

const MatchScore = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.8rem;
  text-align: center;
  margin: 0.5rem 0;
`;

const MatchStatus = styled.div<{ status: string }>`
  text-align: center;
  font-size: 0.8rem;
  font-weight: bold;
  color: ${props => {
    switch (props.status) {
      case 'finished': return '#4CAF50';
      case 'ongoing': return '#FF9800';
      default: return 'rgba(255, 255, 255, 0.6)';
    }
  }};
`;

const WinnerCrown = styled.span`
  font-size: 1rem;
  margin-left: 0.5rem;
`;

const BracketConnector = styled.div`
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    right: -1rem;
    top: 50%;
    width: 1rem;
    height: 2px;
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-50%);
  }
`;

interface TournamentBracketProps {
  bracket: TournamentBracket;
  tournamentName: string;
}

const TournamentBracketComponent: React.FC<TournamentBracketProps> = ({
  bracket,
  tournamentName
}) => {
  const getPlayerDisplayName = (playerId: string): string => {
    if (playerId === 'bye') return 'Bye';
    return `Player ${playerId.split('_')[1]}`;
  };

  const getPlayerInitial = (playerId: string): string => {
    if (playerId === 'bye') return 'B';
    return playerId.split('_')[1]?.charAt(0) || 'P';
  };

  const isPlayerWinner = (match: TournamentMatch, playerId: string): boolean => {
    if (match.result === 'player1' && playerId === match.player1) return true;
    if (match.result === 'player2' && playerId === match.player2) return true;
    return false;
  };

  const getMatchStatus = (match: TournamentMatch): string => {
    if (match.result === 'ongoing') return 'ongoing';
    if (match.result === 'player1' || match.result === 'player2' || match.result === 'draw') return 'finished';
    return 'upcoming';
  };

  const getMatchStatusText = (match: TournamentMatch): string => {
    switch (match.result) {
      case 'player1': return 'Player 1 승리';
      case 'player2': return 'Player 2 승리';
      case 'draw': return '무승부';
      case 'ongoing': return '진행중';
      default: return '대기중';
    }
  };

  return (
    <BracketContainer>
      <BracketTitle>{tournamentName} - 토너먼트 브래킷</BracketTitle>
      
      <BracketGrid>
        {bracket.rounds.map((round, roundIndex) => (
          <RoundColumn key={round.round}>
            <RoundTitle>
              {round.round === bracket.rounds.length ? '결승' : 
               round.round === bracket.rounds.length - 1 ? '준결승' :
               `${round.round}강`}
            </RoundTitle>
            
            {round.matches.map((match, matchIndex) => (
              <BracketConnector key={match.id}>
                <MatchContainer
                  status={getMatchStatus(match)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (roundIndex + matchIndex) * 0.1 }}
                >
                  <PlayerSlot
                    isWinner={isPlayerWinner(match, match.player1)}
                    isBye={match.player1 === 'bye'}
                  >
                    <PlayerAvatar isWinner={isPlayerWinner(match, match.player1)}>
                      {getPlayerInitial(match.player1)}
                    </PlayerAvatar>
                    <PlayerName>{getPlayerDisplayName(match.player1)}</PlayerName>
                    {isPlayerWinner(match, match.player1) && (
                      <WinnerCrown>👑</WinnerCrown>
                    )}
                  </PlayerSlot>
                  
                  <PlayerSlot
                    isWinner={isPlayerWinner(match, match.player2)}
                    isBye={match.player2 === 'bye'}
                  >
                    <PlayerAvatar isWinner={isPlayerWinner(match, match.player2)}>
                      {getPlayerInitial(match.player2)}
                    </PlayerAvatar>
                    <PlayerName>{getPlayerDisplayName(match.player2)}</PlayerName>
                    {isPlayerWinner(match, match.player2) && (
                      <WinnerCrown>👑</WinnerCrown>
                    )}
                  </PlayerSlot>
                  
                  <MatchScore>
                    {match.gameId && `게임 ID: ${match.gameId}`}
                  </MatchScore>
                  
                  <MatchStatus status={getMatchStatus(match)}>
                    {getMatchStatusText(match)}
                  </MatchStatus>
                </MatchContainer>
              </BracketConnector>
            ))}
          </RoundColumn>
        ))}
      </BracketGrid>
    </BracketContainer>
  );
};

export default TournamentBracketComponent;
