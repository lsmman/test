# 🎯 다트 게임 (Dart Game)

인터랙티브한 웹 기반 다트 게임입니다. 다트보드를 클릭하여 점수를 획득하고 기록을 추적할 수 있습니다.

## 🌐 URLs

- **라이브 데모**: https://3000-io54n7ekuz9udjelehgar-2e77fc33.sandbox.novita.ai
- **프로젝트 경로**: `/home/user/webapp`

## ✨ 주요 기능

### 완료된 기능
- ✅ 실제 다트보드 규칙에 따른 점수 계산
- ✅ 불스아이 (50점), 불 (25점) 영역
- ✅ 더블 링 (2배 점수), 트리플 링 (3배 점수)
- ✅ 20개 구역의 정확한 점수 계산
- ✅ 실시간 점수 업데이트 및 애니메이션
- ✅ 최근 기록 추적 (최대 10개)
- ✅ 게임 통계 (평균 점수, 최고 점수, 불스아이 횟수)
- ✅ 다트 표시 및 시각적 피드백
- ✅ 게임 초기화 기능
- ✅ 반응형 디자인

### 구현되지 않은 기능
- ❌ 게임 모드 (301, 501, Cricket 등)
- ❌ 멀티플레이어 기능
- ❌ 점수 저장 및 리더보드
- ❌ 사운드 이펙트
- ❌ 난이도 조절

## 📊 데이터 구조

### 게임 상태
```javascript
{
  totalScore: Number,      // 총 점수
  throwCount: Number,      // 던진 횟수
  scoreHistory: Array,     // 점수 기록
  bullseyeCount: Number    // 불스아이 횟수
}
```

### 점수 객체
```javascript
{
  score: Number,    // 획득 점수
  type: String,     // 점수 타입 (예: "더블 20", "트리플 19")
  color: String     // 표시 색상
}
```

### 저장소 서비스
- **현재**: 클라이언트 메모리 (새로고침 시 초기화)
- **향후**: Cloudflare KV 또는 D1 Database

## 🎮 사용 방법

1. **다트 던지기**: 다트보드의 원하는 위치를 클릭합니다
2. **점수 확인**: 우측 패널에서 현재 점수와 통계를 확인합니다
3. **기록 보기**: 최근 던진 다트의 점수와 타입을 확인합니다
4. **게임 초기화**: "게임 초기화" 버튼으로 새 게임을 시작합니다

### 점수 규칙
- **빨간 중앙 (불스아이)**: 50점
- **초록 내부원**: 25점
- **더블 링 (외곽)**: 해당 숫자 × 2
- **트리플 링 (중간)**: 해당 숫자 × 3
- **일반 구역**: 해당 숫자 점수 (1-20)
- **보드 밖**: 0점

## 🛠 기술 스택

- **Backend**: Hono (Cloudflare Workers)
- **Frontend**: Vanilla JavaScript + Canvas API
- **Styling**: Tailwind CSS (CDN)
- **Icons**: Font Awesome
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

1. **게임 모드 추가**
   - 301/501 게임 모드
   - Cricket 게임 모드
   - 라운드 제한 모드

2. **멀티플레이어**
   - 턴 기반 게임
   - 플레이어 관리
   - 실시간 대결 모드

3. **데이터 저장**
   - Cloudflare D1으로 점수 저장
   - 사용자 프로필
   - 게임 히스토리

4. **UI/UX 개선**
   - 사운드 이펙트 추가
   - 애니메이션 강화
   - 모바일 터치 최적화

5. **소셜 기능**
   - 리더보드
   - 친구 초대
   - 점수 공유

## 📄 라이선스

MIT License

## 🔄 마지막 업데이트

2025-10-27
