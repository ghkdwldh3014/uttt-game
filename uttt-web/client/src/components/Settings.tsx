import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useAuth';

const SettingsContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const SettingsHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const SettingsTitle = styled.h1`
  color: white;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const SettingsSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
`;

const SettingsTabs = styled.div`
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

const SettingsContent = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const SettingSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  color: white;
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const SettingRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  &:last-child {
    border-bottom: none;
  }
`;

const SettingLabel = styled.div`
  color: white;
  font-weight: 500;
`;

const SettingDescription = styled.div`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin-top: 0.25rem;
`;

const ToggleSwitch = styled.label`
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

const SelectInput = styled.select`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: white;
  font-size: 0.9rem;
  cursor: pointer;

  option {
    background: #333;
    color: white;
  }
`;

const TextInput = styled.input`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: white;
  font-size: 0.9rem;
  width: 200px;

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const SaveButton = styled(motion.button)`
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border: none;
  border-radius: 10px;
  padding: 1rem 2rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  margin-top: 2rem;
  transition: all 0.3s ease;
`;

const DangerZone = styled.div`
  background: rgba(244, 67, 54, 0.1);
  border: 1px solid rgba(244, 67, 54, 0.3);
  border-radius: 15px;
  padding: 1.5rem;
  margin-top: 2rem;
`;

const DangerTitle = styled.h4`
  color: #F44336;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const DangerButton = styled(motion.button)`
  background: #F44336;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
`;

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'gameplay' | 'notifications' | 'privacy'>('profile');
  const { user, updateUser } = useAuth();
  const { theme, setTheme } = useApp();

  // Settings state
  const [settings, setSettings] = useState({
    // Profile settings
    username: user?.username || '',
    email: user?.email || '',
    country: user?.profile?.country || '',
    title: user?.profile?.title || '',
    
    // Gameplay settings
    soundEnabled: true,
    animationsEnabled: true,
    autoResign: false,
    autoResignTime: 30,
    premoveEnabled: true,
    confirmResign: true,
    
    // Notification settings
    emailNotifications: true,
    pushNotifications: true,
    gameInvites: true,
    tournamentUpdates: true,
    achievementNotifications: true,
    
    // Privacy settings
    profilePublic: true,
    showOnlineStatus: true,
    allowFriendRequests: true,
    allowSpectators: true
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = async () => {
    try {
      // Update user profile
      await updateUser({
        username: settings.username,
        email: settings.email,
        profile: {
          ...user?.profile,
          country: settings.country,
          title: settings.title
        }
      });
      
      // Save other settings to localStorage or send to server
      localStorage.setItem('gameSettings', JSON.stringify(settings));
      
      alert('설정이 저장되었습니다!');
    } catch (error) {
      alert('설정 저장에 실패했습니다.');
    }
  };

  const handleDeleteAccount = () => {
    if (confirm('정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      // Delete account logic
      alert('계정 삭제 기능은 준비 중입니다.');
    }
  };

  return (
    <SettingsContainer>
      <SettingsHeader>
        <SettingsTitle>설정</SettingsTitle>
        <SettingsSubtitle>
          게임 경험을 개인화하세요!
        </SettingsSubtitle>
      </SettingsHeader>

      <SettingsTabs>
        <TabButton
          isActive={activeTab === 'profile'}
          onClick={() => setActiveTab('profile')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          프로필
        </TabButton>
        <TabButton
          isActive={activeTab === 'gameplay'}
          onClick={() => setActiveTab('gameplay')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          게임플레이
        </TabButton>
        <TabButton
          isActive={activeTab === 'notifications'}
          onClick={() => setActiveTab('notifications')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          알림
        </TabButton>
        <TabButton
          isActive={activeTab === 'privacy'}
          onClick={() => setActiveTab('privacy')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          개인정보
        </TabButton>
      </SettingsTabs>

      <SettingsContent>
        {activeTab === 'profile' && (
          <SettingSection>
            <SectionTitle>프로필 설정</SectionTitle>
            
            <SettingRow>
              <div>
                <SettingLabel>사용자명</SettingLabel>
                <SettingDescription>다른 플레이어들이 보게 될 이름입니다</SettingDescription>
              </div>
              <TextInput
                value={settings.username}
                onChange={(e) => handleSettingChange('username', e.target.value)}
                placeholder="사용자명"
              />
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>이메일</SettingLabel>
                <SettingDescription>계정 복구 및 알림에 사용됩니다</SettingDescription>
              </div>
              <TextInput
                type="email"
                value={settings.email}
                onChange={(e) => handleSettingChange('email', e.target.value)}
                placeholder="이메일"
              />
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>국가</SettingLabel>
                <SettingDescription>프로필에 표시될 국가입니다</SettingDescription>
              </div>
              <SelectInput
                value={settings.country}
                onChange={(e) => handleSettingChange('country', e.target.value)}
              >
                <option value="">국가 선택</option>
                <option value="KR">대한민국</option>
                <option value="US">미국</option>
                <option value="JP">일본</option>
                <option value="CN">중국</option>
              </SelectInput>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>테마</SettingLabel>
                <SettingDescription>앱의 색상 테마를 선택하세요</SettingDescription>
              </div>
              <SelectInput
                value={theme}
                onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
              >
                <option value="dark">다크</option>
                <option value="light">라이트</option>
              </SelectInput>
            </SettingRow>
          </SettingSection>
        )}

        {activeTab === 'gameplay' && (
          <SettingSection>
            <SectionTitle>게임플레이 설정</SectionTitle>
            
            <SettingRow>
              <div>
                <SettingLabel>사운드</SettingLabel>
                <SettingDescription>게임 사운드를 켜거나 끕니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.soundEnabled}
                  onChange={(e) => handleSettingChange('soundEnabled', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>애니메이션</SettingLabel>
                <SettingDescription>게임 애니메이션을 켜거나 끕니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.animationsEnabled}
                  onChange={(e) => handleSettingChange('animationsEnabled', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>자동 항복</SettingLabel>
                <SettingDescription>시간이 부족할 때 자동으로 항복합니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.autoResign}
                  onChange={(e) => handleSettingChange('autoResign', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>항복 확인</SettingLabel>
                <SettingDescription>항복할 때 확인 메시지를 표시합니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.confirmResign}
                  onChange={(e) => handleSettingChange('confirmResign', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>
          </SettingSection>
        )}

        {activeTab === 'notifications' && (
          <SettingSection>
            <SectionTitle>알림 설정</SectionTitle>
            
            <SettingRow>
              <div>
                <SettingLabel>이메일 알림</SettingLabel>
                <SettingDescription>이메일로 알림을 받습니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>푸시 알림</SettingLabel>
                <SettingDescription>브라우저 푸시 알림을 받습니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.pushNotifications}
                  onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>게임 초대</SettingLabel>
                <SettingDescription>게임 초대 알림을 받습니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.gameInvites}
                  onChange={(e) => handleSettingChange('gameInvites', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>토너먼트 업데이트</SettingLabel>
                <SettingDescription>토너먼트 관련 알림을 받습니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.tournamentUpdates}
                  onChange={(e) => handleSettingChange('tournamentUpdates', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>
          </SettingSection>
        )}

        {activeTab === 'privacy' && (
          <SettingSection>
            <SectionTitle>개인정보 설정</SectionTitle>
            
            <SettingRow>
              <div>
                <SettingLabel>공개 프로필</SettingLabel>
                <SettingDescription>다른 플레이어들이 내 프로필을 볼 수 있습니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.profilePublic}
                  onChange={(e) => handleSettingChange('profilePublic', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>온라인 상태 표시</SettingLabel>
                <SettingDescription>다른 플레이어들에게 온라인 상태를 보여줍니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.showOnlineStatus}
                  onChange={(e) => handleSettingChange('showOnlineStatus', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>친구 요청 허용</SettingLabel>
                <SettingDescription>다른 플레이어들이 친구 요청을 보낼 수 있습니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.allowFriendRequests}
                  onChange={(e) => handleSettingChange('allowFriendRequests', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>

            <SettingRow>
              <div>
                <SettingLabel>관전자 허용</SettingLabel>
                <SettingDescription>다른 플레이어들이 내 게임을 관전할 수 있습니다</SettingDescription>
              </div>
              <ToggleSwitch>
                <ToggleInput
                  type="checkbox"
                  checked={settings.allowSpectators}
                  onChange={(e) => handleSettingChange('allowSpectators', e.target.checked)}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </SettingRow>
          </SettingSection>
        )}

        <SaveButton
          onClick={handleSave}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          설정 저장
        </SaveButton>

        <DangerZone>
          <DangerTitle>위험 구역</DangerTitle>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', marginBottom: '1rem' }}>
            계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다.
          </p>
          <DangerButton
            onClick={handleDeleteAccount}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            계정 삭제
          </DangerButton>
        </DangerZone>
      </SettingsContent>
    </SettingsContainer>
  );
};

export default Settings;
