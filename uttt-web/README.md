# UTTT Web Game Platform

Ultimate Tic Tac Toe (UTTT), Super Tic Tac Toe (STTT), and Hyper Tic Tac Toe (HTTT) 웹 게임 플랫폼입니다.

## 🎮 게임 모드

### 기본 모드
- **UTTT (Ultimate Tic Tac Toe)**: 3x3 보드의 틱택토
- **STTT (Super Tic Tac Toe)**: 9x9 보드의 틱택토  
- **HTTT (Hyper Tic Tac Toe)**: 27x27 보드의 틱택토

### 시간 제어
1. **빛**: 10초
2. **하이퍼불렛**: 10초~1분
3. **불렛**: 1분~3분
4. **블리츠**: 3분~10분
5. **래피드**: 10분~30분
6. **오디너리**: 30분 이상

### 게임 변형
- **Tag Team**: 매 턴마다 팀원 교체
- **Countdown Chaos**: 시간 초과 시 랜덤 수 배치
- **Time Thief**: 특수 칸으로 상대방 시간 훔치기
- **Dice Roll**: 주사위로 보드 선택
- **Swap Mode**: 5턴마다 X와 O 역할 교체

## 🏆 레이팅 시스템

### 티어 시스템
- **Black**: ~2000
- **Gray**: 2000~2500
- **White**: 2500~3000
- **Brown**: 3000~3500
- **Purple**: 3500~4000
- **Blue**: 4000~4500
- **Light Blue**: 4500~5000
- **Green**: 5000~5500
- **Light Green**: 5500~6000
- **Yellow**: 6000~7000
- **Orange**: 7000~8000
- **Pink**: 8000~9000
- **Red**: 9000~10000
- **Master**: 10000+

## 🎯 도전과제

### 일일 도전과제
- 빠른 승부사: 30초 이내로 게임 3판 승리
- 연승 도전: 오늘 3연승 달성
- 다양성 추구: 3가지 다른 시간 제어로 각각 승리
- 분석왕: 패배한 게임 2개 분석 완료

### 주간 도전과제
- 승부의 신: 주간 승률 70% 이상 유지 (최소 20게임)
- 마라토너: 이번 주 총 플레이 시간 10시간 달성
- 올라운더: Ultimate, Super, Hyper 각각에서 3승씩
- 클러치 마스터: 시간 10초 이하 상황에서 5번 승리
- 리벤지 헌터: 같은 상대에게 3번 이상 승리

### 월간 도전과제
- 레이팅 클라이머: 이번 달 레이팅 1000점 이상 상승
- 철인왕: 한 달 동안 매일 최소 1게임씩 플레이
- 퍼즐 마스터: 월간 퍼즐 30개 모두 해결
- 소셜 플레이어: 친구와 50게임 이상 플레이
- 토너먼트 파이터: 토너먼트에서 상위 10% 진입

## 💰 수익화 모델

### 구독 플랜
- **무료**: 기본 기능, 제한된 게임 수
- **Ultimate Supporter ($5/월)**: 광고 제거, 더 많은 게임, 기본 테마
- **Super Supporter ($10/월)**: 무제한 분석, 프리미엄 테마, 상세 통계
- **Hyper Supporter ($30/월)**: AI 코치, 프로 레슨, 모든 기능 무제한

## 🚀 시작하기

### 필수 요구사항
- Node.js 16+
- MongoDB
- Redis (선택사항)

### 설치 및 실행

1. **저장소 클론**
```bash
git clone https://github.com/your-username/uttt-web.git
cd uttt-web
```

2. **의존성 설치**
```bash
npm run install-all
```

3. **환경 변수 설정**
```bash
cp server/env.example server/.env
# .env 파일을 편집하여 필요한 값들을 설정하세요
```

4. **데이터베이스 설정**
```bash
# MongoDB 시작
mongod

# Redis 시작 (선택사항)
redis-server
```

5. **개발 서버 실행**
```bash
npm run dev
```

6. **브라우저에서 접속**
```
http://localhost:3000
```

### 프로덕션 빌드

```bash
# 클라이언트 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 🛠️ 기술 스택

### Frontend
- React 18
- TypeScript
- Styled Components
- Framer Motion
- React Router
- Zustand
- Socket.io Client

### Backend
- Node.js
- Express.js
- Socket.io
- MongoDB
- Mongoose
- JWT
- Bcrypt

### 개발 도구
- ESLint
- Prettier
- Nodemon
- Concurrently

## 📁 프로젝트 구조

```
uttt-web/
├── client/                 # React 클라이언트
│   ├── src/
│   │   ├── components/     # React 컴포넌트
│   │   ├── game/          # 게임 로직
│   │   ├── hooks/         # 커스텀 훅
│   │   ├── types/         # TypeScript 타입
│   │   └── App.tsx
│   └── package.json
├── server/                 # Node.js 서버
│   ├── models/            # MongoDB 모델
│   ├── routes/            # API 라우트
│   ├── index.js
│   └── package.json
├── package.json           # 루트 패키지
└── README.md
```

## 🎮 게임 플레이

1. **회원가입/로그인**
2. **게임 모드 선택** (UTTT/STTT/HTTT)
3. **시간 제어 선택**
4. **게임 변형 선택** (선택사항)
5. **매칭 또는 친구 초대**
6. **게임 플레이**

## 🔧 API 문서

### 인증
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `GET /api/auth/me` - 현재 사용자 정보
- `POST /api/auth/logout` - 로그아웃

### 게임
- `POST /api/games/create` - 게임 생성
- `POST /api/games/join/:gameId` - 게임 참가
- `GET /api/games/:gameId` - 게임 정보 조회
- `POST /api/games/:gameId/move` - 수 두기

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 연락처

프로젝트 링크: [https://github.com/your-username/uttt-web](https://github.com/your-username/uttt-web)

## 🙏 감사의 말

- 체스닷컴에서 영감을 받았습니다
- 모든 오픈소스 기여자들에게 감사합니다
