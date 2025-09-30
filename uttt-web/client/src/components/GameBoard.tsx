import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { GameState, PlayerSymbol, GameMode, TimeControl, GameVariant } from '../types/game';
import { UTTTGameEngine } from '../game/UTTTEngine';
import { GameVariantEngine } from '../game/VariantEngine';
import { TimeManager } from '../game/TimeManager';
import { RatingSystem } from '../game/RatingSystem';
import { AchievementSystem } from '../game/AchievementSystem';

interface GameBoardProps {
  gameState: GameState;
  onMove: (boardIndex: number, cellIndex: number) => void;
  currentPlayerId: string;
  isSpectating?: boolean;
}

const GameContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  font-family: 'Inter', sans-serif;
`;

const GameHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  margin-bottom: 2rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const PlayerInfo = styled.div<{ isActive: boolean }>`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 15px;
  background: ${props => props.isActive ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)'};
  border: 2px solid ${props => props.isActive ? '#4CAF50' : 'transparent'};
  transition: all 0.3s ease;
  min-width: 200px;
`;

const PlayerAvatar = styled.div<{ symbol: PlayerSymbol }>`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${props => props.symbol === 'X' ? '#FF6B6B' : '#4ECDC4'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  color: white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
`;

const PlayerDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const PlayerName = styled.h3`
  margin: 0;
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
`;

const PlayerRating = styled.span`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
`;

const TimeDisplay = styled.div<{ isLow: boolean }>`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${props => props.isLow ? '#FF6B6B' : 'white'};
  font-family: 'Courier New', monospace;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const GameInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
`;

const GameMode = styled.h2`
  margin: 0;
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
`;

const TimeControl = styled.span`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
`;

const BoardContainer = styled.div<{ mode: GameMode }>`
  display: grid;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  padding: 20px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  ${props => {
    switch (props.mode) {
      case 'UTTT':
        return `
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: repeat(3, 1fr);
          width: 600px;
          height: 600px;
        `;
      case 'STTT':
        return `
          grid-template-columns: repeat(9, 1fr);
          grid-template-rows: repeat(9, 1fr);
          width: 900px;
          height: 900px;
        `;
      case 'HTTT':
        return `
          grid-template-columns: repeat(27, 1fr);
          grid-template-rows: repeat(27, 1fr);
          width: 1200px;
          height: 1200px;
        `;
      default:
        return '';
    }
  }}
`;

const SubBoard = styled.div<{ isActive: boolean; isWon: boolean }>`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 2px;
  background: ${props => props.isWon ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
  border: 2px solid ${props => props.isActive ? '#4CAF50' : 'transparent'};
  border-radius: 8px;
  padding: 4px;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.isActive ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 255, 255, 0.15)'};
  }
`;

const Cell = styled.button<{ symbol: PlayerSymbol; isClickable: boolean }>`
  background: ${props => {
    if (props.symbol === 'X') return '#FF6B6B';
    if (props.symbol === 'O') return '#4ECDC4';
    return 'rgba(255, 255, 255, 0.1)';
  }};
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  cursor: ${props => props.isClickable ? 'pointer' : 'default'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  transition: all 0.2s ease;
  min-height: 40px;
  
  &:hover {
    background: ${props => props.isClickable ? 'rgba(255, 255, 255, 0.2)' : 'inherit'};
    transform: ${props => props.isClickable ? 'scale(1.05)' : 'none'};
  }
  
  &:active {
    transform: ${props => props.isClickable ? 'scale(0.95)' : 'none'};
  }
`;

const GameControls = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
`;

const ControlButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  padding: 0.75rem 1.5rem;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
  }
`;

const GameStatus = styled(motion.div)`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  z-index: 1000;
  backdrop-filter: blur(10px);
`;

const GameBoard: React.FC<GameBoardProps> = ({
  gameState,
  onMove,
  currentPlayerId,
  isSpectating = false
}) => {
  const [gameEngine] = useState(() => new UTTTGameEngine(gameState));
  const [variantEngine] = useState(() => new GameVariantEngine(gameState));
  const [timeManager] = useState(() => new TimeManager(gameState));
  const [showGameStatus, setShowGameStatus] = useState(false);

  useEffect(() => {
    if (gameState.status === 'playing') {
      timeManager.startGameTimer();
    } else if (gameState.status === 'finished') {
      setShowGameStatus(true);
    }
  }, [gameState.status, timeManager]);

  const handleCellClick = useCallback((boardIndex: number, cellIndex: number) => {
    if (isSpectating || gameState.status !== 'playing') return;
    
    const isValid = gameEngine.isValidMove(boardIndex, cellIndex, currentPlayerId);
    if (isValid) {
      onMove(boardIndex, cellIndex);
    }
  }, [gameEngine, currentPlayerId, gameState.status, onMove, isSpectating]);

  const getAvailableMoves = useCallback(() => {
    return gameEngine.getAvailableMoves(currentPlayerId);
  }, [gameEngine, currentPlayerId]);

  const availableMoves = getAvailableMoves();

  const renderCell = (boardIndex: number, cellIndex: number) => {
    const symbol = gameState.boards[boardIndex][cellIndex];
    const isClickable = availableMoves.some(move => 
      move.boardIndex === boardIndex && move.cellIndex === cellIndex
    );

    return (
      <Cell
        key={`${boardIndex}-${cellIndex}`}
        symbol={symbol}
        isClickable={isClickable}
        onClick={() => handleCellClick(boardIndex, cellIndex)}
      >
        {symbol}
      </Cell>
    );
  };

  const renderSubBoard = (boardIndex: number) => {
    const isActive = gameState.activeBoard === null || gameState.activeBoard === boardIndex;
    const isWon = gameState.boards[boardIndex].every(cell => cell !== null && cell === gameState.boards[boardIndex][0]);

    return (
      <SubBoard key={boardIndex} isActive={isActive} isWon={isWon}>
        {Array.from({ length: 9 }, (_, cellIndex) => 
          renderCell(boardIndex, cellIndex)
        )}
      </SubBoard>
    );
  };

  const getCurrentPlayer = () => {
    return gameState.players.find(p => p.id === gameState.currentPlayer);
  };

  const getOpponent = () => {
    return gameState.players.find(p => p.id !== gameState.currentPlayer);
  };

  const currentPlayer = getCurrentPlayer();
  const opponent = getOpponent();

  return (
    <GameContainer>
      <GameHeader>
        <PlayerInfo isActive={false}>
          <PlayerAvatar symbol={opponent?.symbol || null}>
            {opponent?.symbol || '?'}
          </PlayerAvatar>
          <PlayerDetails>
            <PlayerName>{opponent?.username || 'Opponent'}</PlayerName>
            <PlayerRating>{opponent?.rating || 0}</PlayerRating>
          </PlayerDetails>
          <TimeDisplay isLow={timeManager.isTimeTrouble(opponent?.id || '')}>
            {timeManager.formatTime(opponent?.timeRemaining || 0)}
          </TimeDisplay>
        </PlayerInfo>

        <GameInfo>
          <GameMode>{gameState.settings.mode}</GameMode>
          <TimeControl>
            {timeManager.getTimeControlDisplayName(gameState.settings.timeControl)}
          </TimeControl>
          {gameState.settings.variant !== 'classic' && (
            <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
              {gameState.settings.variant}
            </span>
          )}
        </GameInfo>

        <PlayerInfo isActive={true}>
          <PlayerAvatar symbol={currentPlayer?.symbol || null}>
            {currentPlayer?.symbol || '?'}
          </PlayerAvatar>
          <PlayerDetails>
            <PlayerName>{currentPlayer?.username || 'You'}</PlayerName>
            <PlayerRating>{currentPlayer?.rating || 0}</PlayerRating>
          </PlayerDetails>
          <TimeDisplay isLow={timeManager.isTimeTrouble(currentPlayer?.id || '')}>
            {timeManager.formatTime(currentPlayer?.timeRemaining || 0)}
          </TimeDisplay>
        </PlayerInfo>
      </GameHeader>

      <BoardContainer mode={gameState.settings.mode}>
        {Array.from({ length: gameState.boards.length }, (_, boardIndex) => 
          renderSubBoard(boardIndex)
        )}
      </BoardContainer>

      <GameControls>
        <ControlButton onClick={() => setShowGameStatus(true)}>
          게임 상태
        </ControlButton>
        <ControlButton onClick={() => timeManager.pauseGame()}>
          일시정지
        </ControlButton>
        <ControlButton onClick={() => timeManager.resumeGame()}>
          재개
        </ControlButton>
      </GameControls>

      <AnimatePresence>
        {showGameStatus && (
          <GameStatus
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <h2>게임 상태</h2>
            <p>상태: {gameState.status}</p>
            <p>현재 플레이어: {currentPlayer?.username}</p>
            <p>활성 보드: {gameState.activeBoard ?? '자유 선택'}</p>
            <p>총 수: {gameState.moves.length}</p>
            {gameState.winner && (
              <p>승자: {gameState.players.find(p => p.id === gameState.winner)?.username}</p>
            )}
            <ControlButton onClick={() => setShowGameStatus(false)}>
              닫기
            </ControlButton>
          </GameStatus>
        )}
      </AnimatePresence>
    </GameContainer>
  );
};

export default GameBoard;
