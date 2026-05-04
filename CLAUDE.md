# TOBIRA — Claude Code 프로젝트 가이드

이 파일은 Claude Code가 이 프로젝트를 이해하고 일관되게 개발할 수 있도록 작성된 컨텍스트 문서입니다.

## 프로젝트 개요

**TOBIRA**(扉 — 일본어로 "문")는 한국에서 일본 취업을 준비하는 사람과 이미 일본에서 일하고 있는 한국인 선배를 1대1로 매칭해 주는 멘터십 마켓플레이스입니다.

핵심 가치 제안: "일본 취업의 모든 답을, 현직 선배에게 30분만에."

## 기술 스택

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (CSS 기반 설정, `@theme` 사용)
- **@anthropic-ai/sdk** — AI 모의면접/이력서 변환에 사용
- 폰트: Cormorant Garamond (display) + Inter + Noto Sans KR (body)
- 데이터: 현재는 `lib/mentors.ts`의 모의 데이터. 추후 데이터베이스 연동 예정.

## 디렉토리 구조

```
tobira/
├── app/                       # Next.js App Router
│   ├── layout.tsx            # 폰트, 메타데이터
│   ├── page.tsx              # 랜딩 페이지
│   ├── globals.css           # Tailwind v4 + 커스텀 토큰
│   ├── mentors/
│   │   ├── page.tsx          # 멘토 목록 (필터링)
│   │   └── [id]/page.tsx    # 멘토 상세 + 예약
│   ├── interview/
│   │   └── page.tsx          # AI 모의면접
│   └── api/
│       └── chat/route.ts     # Claude API 엔드포인트
├── components/                # 재사용 UI 컴포넌트
│   ├── nav.tsx
│   ├── hero.tsx
│   ├── how-it-works.tsx
│   ├── featured-mentors.tsx
│   ├── mentor-card.tsx
│   ├── ai-features.tsx
│   ├── pricing.tsx
│   └── footer.tsx
├── lib/
│   ├── mentors.ts            # 모의 멘토 데이터 + 타입
│   └── utils.ts              # cn() 등 유틸
└── public/
```

## 디자인 시스템

### 컨셉
"에디토리얼 × 모던" — 커리어 결정은 무게있는 일이므로, 신문/잡지 에디토리얼의 진중함을 디스플레이 폰트(Cormorant Garamond, 이탤릭)로 표현. 본문은 가독성 좋은 Sans로 균형.

### 컬러 토큰 (CSS 변수)
- `--color-ink` / `-2` / `-3` / `-4`: 텍스트 (가장 짙은 → 옅음)
- `--color-paper` / `-2` / `-3`: 배경 (cream/off-white tones)
- `--color-line` / `-2`: 보더
- `--color-accent` (#1a3a5c): 진한 네이비 — primary CTA 호버, 링크
- `--color-warm` (#c44a36): 코랄 레드 — 액센트, 라벨, 강조
- `--color-warm-soft`, `--color-accent-soft`: 부드러운 배경 톤

### 타이포그래피
- 헤드라인은 `font-display` (Cormorant Garamond) 사용. 큰 사이즈에서 italic 적극 활용.
- 본문 `font-body` 기본. 한국어와 일본어가 섞이는 점을 고려해 `Noto Sans KR` fallback.
- 일본어 단어(技人国, 永住者, 職務経歴書, 面接, ガクチカ 등)는 **번역하지 말고 그대로** 보존. 사용자는 이미 익숙하며, 번역하면 오히려 신뢰성이 떨어짐.

### UI 톤
- 둥근 모서리는 **사용하지 않음** (날카로운 사각형). 단, 아바타와 점은 원형.
- 보더는 1px solid `--color-line`.
- 그림자, 그라디언트, 블러 효과는 사용하지 않음.
- 호버 상태는 색상 전환만 (스케일 미사용).

## 주요 도메인 용어

| 용어 | 의미 | 비고 |
|------|------|------|
| 技人国 (ぎじんこく) | 技術・人文知識・国際業務 비자 | 외국인 사무직 표준 비자 |
| 高度専門職 | 고도전문직 비자 | 점수제, 영주권 단축 |
| 永住者 | 영주권자 | |
| ガクチカ | 学生時代に力を入れたこと | 일본 신규채용 단골 질문 |
| 自己PR | 자기 PR | 한국식 자기소개와 다른 일본 특유 |
| 職務経歴書 | 일본식 경력기술서 | 한국 자기소개서와 다른 형식 |

## 명령어

```bash
npm install         # 의존성 설치
npm run dev         # 개발 서버 (http://localhost:3000)
npm run build       # 프로덕션 빌드
npm run start       # 프로덕션 서버
```

환경변수 `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-...
```

## 개발 가이드라인

### 새 페이지 추가 시
1. `app/<route>/page.tsx` 생성
2. `<Nav />`와 `<Footer />`를 import 해서 일관된 레이아웃 유지
3. `max-w-6xl mx-auto px-6 lg:px-10`을 컨테이너 표준으로 사용
4. 섹션 간 구분은 `border-t border-[var(--color-line)]`로

### 새 컴포넌트 추가 시
1. `components/` 디렉토리에 kebab-case 파일명
2. named export 사용 (`export function MyComponent()`)
3. 클라이언트 상호작용이 필요하면 파일 최상단에 `"use client"`
4. 색상은 항상 CSS 변수 (`var(--color-ink)`)를 통해 — 직접 색 코드 금지

### 멘토 데이터 추가 시
`lib/mentors.ts`의 `mentors` 배열에 추가. `Mentor` 타입을 따를 것. `accentColor`는 `"blue" | "warm" | "ink"` 중에서.

### AI 기능 추가 시
- 새 API 라우트는 `app/api/<feature>/route.ts`로
- `route.ts` 파일 패턴은 `app/api/chat/route.ts`를 참고
- 모델: `claude-sonnet-4-6` (저비용·고품질) 또는 `claude-opus-4-7` (최고 품질)
- 시스템 프롬프트는 한국어로 작성하되, 출력 포맷에 일본어 예시 포함

## 우선순위 로드맵

### Phase 1 (완료) — 정적 랜딩 페이지
- [x] 랜딩 페이지
- [x] 멘토 목록 페이지 (필터)
- [x] 멘토 상세 페이지
- [x] AI 모의면접 (Claude API)

### Phase 2 — 인증 + 결제
- [ ] NextAuth.js 또는 Clerk으로 가입/로그인
- [ ] PostgreSQL + Prisma로 사용자 + 예약 데이터
- [ ] Stripe Connect로 결제 + 크리에이터 정산
- [ ] 토스페이먼츠로 한국 사용자용 결제

### Phase 3 — 화상 통화 + 예약
- [ ] Cal.com 임베드 또는 자체 캘린더
- [ ] Daily.co 또는 Whereby Embedded로 비디오
- [ ] 세션 종료 후 자동 후기 요청

### Phase 4 — AI 강화
- [ ] AI 이력서 변환기 (자기소개서 → 職務経歴書)
- [ ] AI 비자 가이드 (RAG로 입관청 정보)
- [ ] AI 매칭 (메신저 임베딩 기반)

## 법적 주의사항

- **유료직업소개사업 허가는 받지 않음** — 이 플랫폼은 "정보 제공·상담" 서비스이며 직접 구인 매칭이 아님. 멘터는 회사 채용 정보를 직접 알선해서는 안 됨.
- **출회계규제법 비대상** — 비즈니스·학습 목적 명시. 연애/교제 관련 문구 금지.
- **특정상거래법 표시** 필수 — `/legal` 페이지에 운영자 정보, 환불 정책, 가격 명시.
- **개인정보처리방침** 필수 — 한국 PIPA 및 일본 개인정보보호법 준수.

## 코드 스타일

- TypeScript strict 모드 유지
- 함수 컴포넌트만 사용
- 한 컴포넌트당 한 파일
- 명시적 타입 (특히 props)
- 주석은 최소한, 코드로 표현
- ESLint/Prettier는 추가 설정 없이 Next.js 기본 따름

## 디버깅 팁

- 폰트가 안 나오면: `app/layout.tsx`의 Google Fonts 링크 확인
- Claude API 401: `.env.local`에 `ANTHROPIC_API_KEY` 설정했는지 확인. dev 서버 재시작 필요.
- 빌드 에러 "Cannot find module '@/...'": `tsconfig.json`의 `paths` 확인
- Tailwind 클래스가 안 먹으면: `app/globals.css`에서 `@import "tailwindcss"` 첫 줄에 있는지 확인

---

**문의**: 프로젝트 질문은 이 문서를 먼저 읽고, 필요시 README.md 참조.
