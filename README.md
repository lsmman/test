# 🎮 테트리스 (Tetris Game)

클래식 테트리스 게임의 웹 버전입니다. 7가지 테트로미노 블록으로 라인을 완성하고 최고 점수에 도전하세요!

## 🌐 URLs

- **라이브 데모**: https://3000-io54n7ekuz9udjelehgar-2e77fc33.sandbox.novita.ai
- **프로젝트 경로**: `/home/user/webapp`

## ✨ 주요 기능

### 완료된 기능
- ✅ 7가지 테트로미노 블록 (I, O, T, S, Z, J, L)
- ✅ 블록 회전 및 이동
- ✅ 라인 제거 시스템
- ✅ 점수 및 레벨 시스템
- ✅ 다음 블록 미리보기
- ✅ 게임 일시정지 기능
- ✅ 최고 기록 저장 (LocalStorage)
- ✅ 키보드 및 터치 컨트롤
- ✅ 반응형 모바일 지원
- ✅ 게임 속도 증가 (레벨업)
- ✅ 게임 오버 화면

### 구현되지 않은 기능
- ❌ 하드 드롭 (순간 낙하 후 즉시 고정)
- ❌ 홀드 기능 (블록 보관)
- ❌ 고스트 피스 (착지 위치 미리보기)
- ❌ 배경 음악 및 효과음
- ❌ 온라인 리더보드
- ❌ 멀티플레이어 모드

## 📊 데이터 구조

### 게임 상태
```javascript
{
  board: Array(20x10),      // 게임 보드
  score: Number,            // 현재 점수
  lines: Number,            // 제거한 라인 수
  level: Number,            // 현재 레벨
  highScore: Number,        // 최고 기록
  currentPiece: Object,     // 현재 블록
  nextPiece: Object         // 다음 블록
}
```

### 테트로미노 블록
```javascript
{
  type: String,     // 블록 타입 (I, O, T, S, Z, J, L)
  shape: Array,     // 블록 형태
  color: String,    // 블록 색상
  x: Number,        // X 좌표
  y: Number         // Y 좌표
}
```

### 저장소 서비스
- **현재**: LocalStorage (최고 기록만)
- **향후**: Cloudflare KV 또는 D1 Database (온라인 리더보드)

## 🎮 조작 방법

### 키보드 컨트롤
- **← →**: 좌우 이동
- **↓**: 빠르게 내리기
- **↑ / Space**: 블록 회전
- **P**: 일시정지 / 계속
- **R**: 새 게임

### 모바일 터치 컨트롤
- 화면에 표시되는 버튼으로 조작
- 회전, 좌우 이동, 빠른 낙하 버튼

## 📈 점수 시스템

### 라인 제거 점수
- **1줄**: 100점 × 레벨
- **2줄**: 300점 × 레벨
- **3줄**: 500점 × 레벨
- **4줄 (테트리스!)**: 800점 × 레벨

### 레벨 시스템
- 10줄 제거할 때마다 레벨 상승
- 레벨이 오를수록 블록 낙하 속도 증가
- 레벨 1: 1초, 레벨 10: 0.1초

## 🛠 기술 스택

- **Backend**: Hono (Cloudflare Workers)
- **Frontend**: Vanilla JavaScript + Canvas API
- **Styling**: Tailwind CSS (CDN)
- **Icons**: Font Awesome
- **Storage**: LocalStorage
- **Deployment**: Cloudflare Pages

## 🚀 개발 환경 실행

```bash
# 빌드
npm run build

# PM2로 개발 서버 시작
pm2 start ecosystem.config.cjs

# 서비스 상태 확인
pm2 list

# 로그 확인
pm2 logs webapp --nostream

# 포트 정리
npm run clean-port
```

## 📦 배포

```bash
# Cloudflare Pages에 배포
npm run deploy:prod
```

## 🎯 추천 개발 방향

1. **게임 기능 확장**
   - 하드 드롭 기능 추가
   - 홀드 기능 구현
   - 고스트 피스 표시
   - 콤보 시스템

2. **사운드 추가**
   - 배경 음악
   - 블록 이동/회전 효과음
   - 라인 제거 사운드
   - 레벨업 효과음

3. **온라인 기능**
   - Cloudflare D1으로 리더보드 구현
   - 사용자 인증 시스템
   - 친구와 점수 비교
   - 게임 리플레이 저장

4. **게임 모드 추가**
   - 타임 어택 모드
   - 마라톤 모드
   - 스프린트 모드 (40줄 챌린지)
   - 배틀 모드

5. **UI/UX 개선**
   - 커스텀 테마
   - 애니메이션 효과 강화
   - 파티클 이펙트
   - 모바일 최적화

## 🏆 플레이 팁

1. **평평하게 쌓기**: 가능한 한 평평하게 블록을 쌓으세요
2. **I 블록 활용**: I 블록으로 4줄 동시 제거 노리기
3. **빈 공간 최소화**: 빈 공간을 만들지 않도록 주의
4. **다음 블록 확인**: 항상 다음 블록을 확인하며 전략 수립
5. **속도에 적응**: 레벨이 오를수록 빠르게 판단하기

## 📄 라이선스

MIT License

## 🔄 마지막 업데이트

2025-10-27
