import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { AIHelperSystem, PositionAnalysis, PuzzlePosition } from '../game/AIHelperSystem';
import { GameState } from '../types/game';

const AIHelperContainer = styled.div`
  position: fixed;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: 350px;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 1000;
  max-height: 80vh;
  overflow-y: auto;
`;

const AIHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const AITitle = styled.h3`
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 50%;
  transition: background 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const AITabs = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const TabButton = styled(motion.button)<{ isActive: boolean }>`
  background: ${props => props.isActive ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
  border: 1px solid ${props => props.isActive ? '#4CAF50' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: white;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
`;

const AnalysisSection = styled.div`
  color: white;
`;

const EvaluationBar = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  height: 20px;
  margin: 1rem 0;
  position: relative;
  overflow: hidden;
`;

const EvaluationFill = styled.div<{ evaluation: number }>`
  position: absolute;
  top: 0;
  left: 50%;
  width: ${props => Math.abs(props.evaluation) * 50}%;
  height: 100%;
  background: ${props => props.evaluation > 0 ? 'linear-gradient(90deg, #4CAF50, #8BC34A)' : 'linear-gradient(90deg, #F44336, #FF5722)'};
  transform: ${props => props.evaluation > 0 ? 'translateX(-100%)' : 'translateX(0)'};
  transition: all 0.3s ease;
`;

const EvaluationText = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-weight: bold;
  font-size: 0.8rem;
`;

const MoveSuggestion = styled.div`
  background: rgba(76, 175, 80, 0.2);
  border: 1px solid rgba(76, 175, 80, 0.3);
  border-radius: 10px;
  padding: 1rem;
  margin: 0.5rem 0;
`;

const MoveText = styled.div`
  color: white;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const MoveDescription = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
`;

const ThreatAlert = styled.div`
  background: rgba(244, 67, 54, 0.2);
  border: 1px solid rgba(244, 67, 54, 0.3);
  border-radius: 10px;
  padding: 1rem;
  margin: 0.5rem 0;
`;

const OpportunityAlert = styled.div`
  background: rgba(33, 150, 243, 0.2);
  border: 1px solid rgba(33, 150, 243, 0.3);
  border-radius: 10px;
  padding: 1rem;
  margin: 0.5rem 0;
`;

const PuzzleSection = styled.div`
  color: white;
`;

const PuzzleCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 1rem;
  margin: 0.5rem 0;
`;

const PuzzleTitle = styled.h4`
  color: white;
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
`;

const PuzzleHint = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin: 0.5rem 0;
`;

const PuzzleButton = styled(motion.button)`
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  margin-top: 0.5rem;
`;

const BlunderAlert = styled.div<{ severity: string }>`
  background: ${props => {
    switch (props.severity) {
      case 'blunder': return 'rgba(244, 67, 54, 0.2)';
      case 'mistake': return 'rgba(255, 152, 0, 0.2)';
      case 'inaccuracy': return 'rgba(255, 193, 7, 0.2)';
      default: return 'rgba(76, 175, 80, 0.2)';
    }
  }};
  border: 1px solid ${props => {
    switch (props.severity) {
      case 'blunder': return 'rgba(244, 67, 54, 0.3)';
      case 'mistake': return 'rgba(255, 152, 0, 0.3)';
      case 'inaccuracy': return 'rgba(255, 193, 7, 0.3)';
      default: return 'rgba(76, 175, 80, 0.3)';
    }
  }};
  border-radius: 10px;
  padding: 1rem;
  margin: 0.5rem 0;
`;

const BlunderTitle = styled.div`
  color: white;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const BlunderText = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
`;

interface AIHelperProps {
  gameState: GameState;
  isVisible: boolean;
  onClose: () => void;
  onMoveSuggestion: (move: any) => void;
}

const AIHelper: React.FC<AIHelperProps> = ({
  gameState,
  isVisible,
  onClose,
  onMoveSuggestion
}) => {
  const [activeTab, setActiveTab] = useState<'analysis' | 'puzzle' | 'opening'>('analysis');
  const [analysis, setAnalysis] = useState<PositionAnalysis | null>(null);
  const [dailyPuzzle, setDailyPuzzle] = useState<PuzzlePosition | null>(null);
  const [aiSystem] = useState(() => new AIHelperSystem());

  useEffect(() => {
    if (isVisible && gameState) {
      const positionAnalysis = aiSystem.analyzePosition(gameState);
      setAnalysis(positionAnalysis);
      
      const puzzle = aiSystem.getDailyPuzzle();
      setDailyPuzzle(puzzle);
    }
  }, [isVisible, gameState, aiSystem]);

  const handleMoveSuggestion = (move: any) => {
    onMoveSuggestion(move);
  };

  const getEvaluationText = (evaluation: number): string => {
    if (evaluation > 2) return '압도적 우위';
    if (evaluation > 1) return '우위';
    if (evaluation > 0.5) return '약간의 우위';
    if (evaluation > -0.5) return '균형';
    if (evaluation > -1) return '약간의 열세';
    if (evaluation > -2) return '열세';
    return '압도적 열세';
  };

  const getSeverityText = (severity: string): string => {
    switch (severity) {
      case 'blunder': return '심각한 실수';
      case 'mistake': return '실수';
      case 'inaccuracy': return '부정확한 수';
      default: return '좋은 수';
    }
  };

  if (!isVisible) return null;

  return (
    <AIHelperContainer>
      <AIHeader>
        <AITitle>🤖 AI 도움</AITitle>
        <CloseButton onClick={onClose}>×</CloseButton>
      </AIHeader>

      <AITabs>
        <TabButton
          isActive={activeTab === 'analysis'}
          onClick={() => setActiveTab('analysis')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          분석
        </TabButton>
        <TabButton
          isActive={activeTab === 'puzzle'}
          onClick={() => setActiveTab('puzzle')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          퍼즐
        </TabButton>
        <TabButton
          isActive={activeTab === 'opening'}
          onClick={() => setActiveTab('opening')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          오프닝
        </TabButton>
      </AITabs>

      <AnimatePresence mode="wait">
        {activeTab === 'analysis' && analysis && (
          <motion.div
            key="analysis"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <AnalysisSection>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ color: 'white', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  포지션 평가
                </div>
                <EvaluationBar>
                  <EvaluationFill evaluation={analysis.evaluation} />
                  <EvaluationText>
                    {getEvaluationText(analysis.evaluation)}
                  </EvaluationText>
                </EvaluationBar>
              </div>

              {analysis.bestMove && (
                <MoveSuggestion>
                  <MoveText>💡 최적의 수</MoveText>
                  <MoveDescription>
                    보드 {analysis.bestMove.boardIndex}, 칸 {analysis.bestMove.cellIndex}
                  </MoveDescription>
                  <PuzzleButton
                    onClick={() => handleMoveSuggestion(analysis.bestMove)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    이 수 두기
                  </PuzzleButton>
                </MoveSuggestion>
              )}

              {analysis.threats.length > 0 && (
                <ThreatAlert>
                  <div style={{ color: '#F44336', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                    ⚠️ 위협
                  </div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
                    상대방이 승리할 수 있는 수가 {analysis.threats.length}개 있습니다.
                  </div>
                </ThreatAlert>
              )}

              {analysis.opportunities.length > 0 && (
                <OpportunityAlert>
                  <div style={{ color: '#2196F3', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                    🎯 기회
                  </div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
                    승리할 수 있는 기회가 {analysis.opportunities.length}개 있습니다.
                  </div>
                </OpportunityAlert>
              )}
            </AnalysisSection>
          </motion.div>
        )}

        {activeTab === 'puzzle' && dailyPuzzle && (
          <motion.div
            key="puzzle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <PuzzleSection>
              <PuzzleCard>
                <PuzzleTitle>오늘의 퍼즐</PuzzleTitle>
                <PuzzleHint>{dailyPuzzle.hint}</PuzzleHint>
                <PuzzleButton
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  퍼즐 풀기
                </PuzzleButton>
              </PuzzleCard>
            </PuzzleSection>
          </motion.div>
        )}

        {activeTab === 'opening' && (
          <motion.div
            key="opening"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div style={{ color: 'white' }}>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  오프닝 제안
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
                  현재 포지션에 대한 오프닝 북 제안이 없습니다.
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AIHelperContainer>
  );
};

export default AIHelper;
