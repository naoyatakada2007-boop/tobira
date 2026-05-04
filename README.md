# TOBIRA

> 한국 → 일본 커리어 멘토링 플랫폼

도쿄·오사카·후쿠오카에서 일하는 한국인 선배와 일본 취업을 준비하는 한국인을 1대1로 매칭합니다.

## 빠른 시작

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 설정 (.env.local)
cp .env.local.example .env.local
# .env.local 파일을 열어서 ANTHROPIC_API_KEY를 입력

# 3. 개발 서버 실행
npm run dev
```

브라우저에서 http://localhost:3000 으로 접속.

## 환경 변수

`.env.local` 파일을 프로젝트 루트에 만들고:

```
ANTHROPIC_API_KEY=sk-ant-...
```

API 키는 https://console.anthropic.com 에서 발급받을 수 있습니다.

## 기술 스택

- **Next.js 15** + **React 19** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **Anthropic SDK** (AI 모의면접)

## 페이지 구조

- `/` — 랜딩 페이지
- `/mentors` — 멘토 목록 (필터링 가능)
- `/mentors/[id]` — 멘토 상세 + 예약
- `/interview` — AI 모의면접 (Claude API 연결됨)

## Claude Code로 개발 계속하기

이 프로젝트는 [Claude Code](https://docs.claude.com/en/docs/claude-code)와 함께 개발하기 좋게 구성되어 있습니다.

```bash
# 프로젝트 루트에서
claude
```

`CLAUDE.md` 파일에 프로젝트의 디자인 시스템, 도메인 용어, 코드 컨벤션, 로드맵이 정리되어 있어서 Claude Code가 일관된 스타일로 새 기능을 추가할 수 있습니다.

### 추천 첫 프롬프트 예시

```
멘토가 자신의 프로필을 등록할 수 있는 /become-mentor 페이지를 만들어 줘.
다단계 폼(기본정보 → 경력 → 비자/언어 → 가격 설정)으로 구성하고,
디자인은 기존 페이지와 동일한 에디토리얼 스타일을 유지해 줘.
```

```
AI 이력서 변환 페이지(/resume)를 추가해 줘.
한국식 자기소개서를 입력받아 일본식 職務経歴書 형태로 변환.
모델은 claude-sonnet-4-6를 사용하고, 변환된 결과는 PDF로 다운로드 가능하게.
```

## 배포

Vercel 추천:

```bash
npm install -g vercel
vercel
```

환경 변수 `ANTHROPIC_API_KEY`를 Vercel 대시보드에서 설정하는 것을 잊지 마세요.

## 다음에 할 일

상세한 로드맵은 `CLAUDE.md`의 "우선순위 로드맵" 섹션 참조.

가까운 시일 내에:
- [ ] NextAuth로 가입/로그인
- [ ] PostgreSQL + Prisma로 데이터 영속화
- [ ] 토스페이먼츠 연동 (한국 결제)
- [ ] Stripe Connect (멘터 정산)
- [ ] Daily.co로 화상 통화

## 라이선스

MIT
