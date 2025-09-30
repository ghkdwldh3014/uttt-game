import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { GameMode, TimeControl, GameVariant } from '../types/game';
import { TIME_CONTROLS } from '../types/game';

const LobbyContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const LobbyHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const LobbyTitle = styled.h1`
  color: white;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const LobbySubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  margin-bottom: 2rem;
`;

const QuickPlaySection = styled.div`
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
  text-align: center;
`;

const GameModeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const GameModeCard = styled(motion.div)<{ isSelected: boolean }>`
  background: ${props => props.isSelected ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
  border: 2px solid ${props => props.isSelected ? '#4CAF50' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-2px);
  }
`;

const ModeIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
`;

const ModeName = styled.h3`
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const ModeDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const ModeStats = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.6);
`;

const TimeControlGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const TimeControlCard = styled(motion.div)<{ isSelected: boolean }>`
  background: ${props => props.isSelected ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
  border: 2px solid ${props => props.isSelected ? '#4CAF50' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
`;

const TimeControlName = styled.h4`
  color: white;
  font-size: 1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const TimeControlDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
`;

const VariantSection = styled.div`
  margin-bottom: 2rem;
`;

const VariantGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const VariantCard = styled(motion.div)<{ isSelected: boolean }>`
  background: ${props => props.isSelected ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
  border: 2px solid ${props => props.isSelected ? '#4CAF50' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
`;

const VariantName = styled.h4`
  color: white;
  font-size: 1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const VariantDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
`;

const PlayButton = styled(motion.button)`
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border: none;
  border-radius: 15px;
  padding: 1rem 3rem;
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  margin-top: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const GameSettings = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const SettingRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SettingLabel = styled.label`
  color: white;
  font-weight: 500;
`;

const SettingToggle = styled.label`
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
`;

const ToggleInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;
`;

const ToggleSlider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.3);
  transition: 0.4s;
  border-radius: 34px;
  
  &:before {
    position: absolute;
    content: "";
    height: 26px;
    width: 26px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: 0.4s;
    border-radius: 50%;
  }
  
  ${ToggleInput}:checked + & {
    background-color: #4CAF50;
  }
  
  ${ToggleInput}:checked + &:before {
    transform: translateX(26px);
  }
`;

const Lobby: React.FC = () => {
  const [selectedMode, setSelectedMode] = useState<GameMode>('UTTT');
  const [selectedTimeControl, setSelectedTimeControl] = useState<TimeControl>('rapid');
  const [selectedVariant, setSelectedVariant] = useState<GameVariant>('classic');
  const [isRated, setIsRated] = useState(true);
  const [isPrivate, setIsPrivate] = useState(false);

  const gameModes = [
    {
      mode: 'UTTT' as GameMode,
      icon: '🎯',
      name: 'Ultimate Tic Tac Toe',
      description: '3x3 보드의 틱택토',
      players: '2명',
      complexity: '중간'
    },
    {
      mode: 'STTT' as GameMode,
      icon: '🌟',
      name: 'Super Tic Tac Toe',
      description: '9x9 보드의 틱택토',
      players: '2명',
      complexity: '높음'
    },
    {
      mode: 'HTTT' as GameMode,
      icon: '🚀',
      name: 'Hyper Tic Tac Toe',
      description: '27x27 보드의 틱택토',
      players: '2명',
      complexity: '매우 높음'
    }
  ];

  const timeControls = [
    { control: 'light' as TimeControl, name: '빛', description: '10초' },
    { control: 'hyperbullet' as TimeControl, name: '하이퍼불렛', description: '10초~1분' },
    { control: 'bullet' as TimeControl, name: '불렛', description: '1분~3분' },
    { control: 'blitz' as TimeControl, name: '블리츠', description: '3분~10분' },
    { control: 'rapid' as TimeControl, name: '래피드', description: '10분~30분' },
    { control: 'ordinary' as TimeControl, name: '오디너리', description: '30분 이상' }
  ];

  const variants = [
    { variant: 'classic' as GameVariant, name: '클래식', description: '기본 규칙' },
    { variant: 'tagTeam' as GameVariant, name: '태그팀', description: '매 턴마다 팀원 교체' },
    { variant: 'countdownChaos' as GameVariant, name: '카운트다운 카오스', description: '시간 초과 시 랜덤 수' },
    { variant: 'timeThief' as GameVariant, name: '타임 시프', description: '특수 칸으로 시간 훔치기' },
    { variant: 'diceRoll' as GameVariant, name: '다이스 롤', description: '주사위로 보드 선택' },
    { variant: 'swapMode' as GameVariant, name: '스왑 모드', description: '5턴마다 역할 교체' }
  ];

  const handlePlay = () => {
    // Create game with selected settings
    const gameSettings = {
      mode: selectedMode,
      timeControl: selectedTimeControl,
      variant: selectedVariant,
      rated: isRated,
      private: isPrivate
    };
    
    console.log('Starting game with settings:', gameSettings);
    // Here you would typically call a function to create/join a game
  };

  const getTimeControlDescription = (control: TimeControl) => {
    const timeSettings = TIME_CONTROLS[selectedMode];
    switch (control) {
      case 'light':
        return `${timeSettings.light}초`;
      case 'hyperbullet':
      case 'bullet':
      case 'blitz':
      case 'rapid':
      case 'ordinary':
        const setting = timeSettings[control];
        return `${setting.initial}초${setting.increment > 0 ? ` + ${setting.increment}초` : ''}`;
      default:
        return '';
    }
  };

  return (
    <LobbyContainer>
      <LobbyHeader>
        <LobbyTitle>게임 로비</LobbyTitle>
        <LobbySubtitle>
          원하는 게임 모드와 시간 제어를 선택하고 게임을 시작하세요!
        </LobbySubtitle>
      </LobbyHeader>

      <QuickPlaySection>
        <SectionTitle>게임 모드 선택</SectionTitle>
        <GameModeGrid>
          {gameModes.map((mode) => (
            <GameModeCard
              key={mode.mode}
              isSelected={selectedMode === mode.mode}
              onClick={() => setSelectedMode(mode.mode)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ModeIcon>{mode.icon}</ModeIcon>
              <ModeName>{mode.name}</ModeName>
              <ModeDescription>{mode.description}</ModeDescription>
              <ModeStats>
                <span>플레이어: {mode.players}</span>
                <span>복잡도: {mode.complexity}</span>
              </ModeStats>
            </GameModeCard>
          ))}
        </GameModeGrid>

        <SectionTitle>시간 제어</SectionTitle>
        <TimeControlGrid>
          {timeControls.map((timeControl) => (
            <TimeControlCard
              key={timeControl.control}
              isSelected={selectedTimeControl === timeControl.control}
              onClick={() => setSelectedTimeControl(timeControl.control)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <TimeControlName>{timeControl.name}</TimeControlName>
              <TimeControlDescription>
                {getTimeControlDescription(timeControl.control)}
              </TimeControlDescription>
            </TimeControlCard>
          ))}
        </TimeControlGrid>

        <VariantSection>
          <SectionTitle>게임 변형</SectionTitle>
          <VariantGrid>
            {variants.map((variant) => (
              <VariantCard
                key={variant.variant}
                isSelected={selectedVariant === variant.variant}
                onClick={() => setSelectedVariant(variant.variant)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <VariantName>{variant.name}</VariantName>
                <VariantDescription>{variant.description}</VariantDescription>
              </VariantCard>
            ))}
          </VariantGrid>
        </VariantSection>

        <GameSettings>
          <SettingRow>
            <SettingLabel>레이팅 게임</SettingLabel>
            <SettingToggle>
              <ToggleInput
                type="checkbox"
                checked={isRated}
                onChange={(e) => setIsRated(e.target.checked)}
              />
              <ToggleSlider />
            </SettingToggle>
          </SettingRow>
          <SettingRow>
            <SettingLabel>비공개 게임</SettingLabel>
            <SettingToggle>
              <ToggleInput
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
              />
              <ToggleSlider />
            </SettingToggle>
          </SettingRow>
        </GameSettings>

        <PlayButton
          onClick={handlePlay}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          게임 시작하기
        </PlayButton>
      </QuickPlaySection>
    </LobbyContainer>
  );
};

export default Lobby;
