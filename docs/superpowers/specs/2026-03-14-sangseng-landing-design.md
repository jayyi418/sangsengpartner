# 상생 파트너스 v2 — 랜딩페이지 디자인 스펙

**날짜**: 2026-03-14
**프로젝트**: sangseng (연세대 사회혁신 팀 모집 포트폴리오)

---

## 1. 프로젝트 개요

소상공인(전통시장 상인, 골목 카페 사장님)을 위한 데이터 민주화 서비스 **상생 파트너스 v2**의 랜딩페이지. AI 기반 SNS 트렌드 분석 + 유동인구 분석을 통해 사장님들께 '데이터 주권'을 돌려주는 것이 핵심 메시지.

**용도**: 연세대 사회혁신 팀 모집 포트폴리오 제출용 (URL 첨부)
**배포**: Vercel

---

## 2. 기술 스택

| 항목 | 선택 |
|------|------|
| 프레임워크 | Next.js 14 (App Router) |
| 애니메이션 | Framer Motion 11 |
| 스타일링 | Tailwind CSS 3 |
| 아이콘 | Lucide React |
| 배포 | Vercel |
| 패키지 매니저 | npm |

---

## 3. 디자인 시스템

### 컬러
- **Primary**: `#3B82F6`
- **Primary Dark**: `#1D4ED8`
- **Secondary**: `#FACC15`
- **Background**: `#F8FAFC` (전체 밝은 배경)
- **Surface**: `#EFF6FF` (Problem 섹션 배경)
- **Text Primary**: `#0F172A`
- **Text Secondary**: `#64748B`

### 타이포그래피
- **폰트**: Pretendard
  - CDN: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css`
  - 사용 weight: 400, 500, 700, 800
- **Hero 제목**: `text-5xl lg:text-6xl font-extrabold`
- **섹션 제목**: `text-3xl font-bold`
- **카드 제목**: `text-xl font-bold`
- **본문**: `text-base lg:text-lg text-slate-600`

### 컴포넌트 패턴
- **카드**: `rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 shadow-lg`
- **Primary 버튼**: `rounded-full bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 font-bold`
- **여백**: 섹션 padding `py-24 lg:py-32`, 내부 max-width `max-w-6xl mx-auto px-6`

---

## 4. 섹션별 상세 스펙

### ① Hero Section

**레이아웃**: `grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`

**좌측 콘텐츠**:
- 뱃지: `"🚀 AI 기반 소상공인 데이터 플랫폼"` (작은 pill 형태, blue 배경)
- 메인 카피: `"사장님의 감에,\nAI의 데이터를 더하다"`
- 서브카피: `"SNS 트렌드와 유동인구 데이터를 한 눈에. 이제 데이터는 대기업만의 것이 아닙니다."`
- CTA 버튼: `"런칭 소식 받기 →"` → 클릭 시 CTA 섹션으로 smooth scroll

**우측 콘텐츠** (`DashboardMockup.tsx`):
- 흰색 glassmorphism 카드 컨테이너 (그림자 강하게)
- 내부 구성:
  - 상단: `"오늘의 인사이트"` 헤더 + 날짜 텍스트
  - KPI 카드 2개 (가로 배열): `"유동인구 +23%"`, `"SNS 언급 +47%"`
  - 미니 바 차트: 7일치 방문자 추이 (SVG 인라인, 파란색 막대). 막대 높이 비율(임의 픽셀값): `[40, 55, 35, 70, 60, 80, 65]`. x축 라벨: `월 화 수 목 금 토 일`. 차트 전체 크기: width 200px, height 80px
  - 하단 태그: `"#달고나커피"` `"#혼밥"` `"#가성비점심"` (트렌드 키워드 pill)
- 추후 antigravity 이미지로 교체 시 이 컴포넌트 전체를 `<img>` 1개로 대체

**배경**:
- `#F8FAFC` 기본
- SVG 그리드 패턴 오버레이 (연한 파란색 선, opacity 0.3)
- 우상단에 블루 원형 글로우 `bg-blue-200 blur-3xl opacity-30`

**애니메이션** (Framer Motion):
- 좌측 텍스트: `initial={{ opacity: 0, y: 30 }}` → `animate={{ opacity: 1, y: 0 }}`, stagger 0.15s
- 우측 목업: `initial={{ opacity: 0, x: 40 }}` → `animate={{ opacity: 1, x: 0 }}`, delay 0.4s
- 목업 floating: `y: [0, -12, 0]` 반복, duration 4s, ease "easeInOut"

---

### ② Problem Section

**배경**: `bg-[#EFF6FF]`, `py-24`

**구성**:

1. **인용구 블록** (중앙 정렬):
   > *"하루 매출이 날씨에 따라 30% 달라지는데, 근거 있는 대비를 할 수가 없어요."*
   > — 서울 마포구 골목 카페 사장님

   스타일: `text-2xl font-medium text-slate-700 italic`, 좌측에 파란 수직 선 (`border-l-4 border-blue-500 pl-6`)

2. **통계 3개** (가로 3컬럼, 모바일 1컬럼):

| 수치 | 설명 |
|------|------|
| `83%` | 소상공인 중 데이터 분석 도구를 사용해본 적 없음 |
| `1위` | 소상공인 폐업 원인 — 상권 및 트렌드 변화 미인지 |
| `3배` | 데이터 기반 의사결정 시 매출 개선 확률 |

   각 통계: 숫자(`text-5xl font-extrabold text-blue-500`) + 설명(`text-sm text-slate-600`)
   카운트업 애니메이션: 숫자 부분만 0 → 최종값, duration 1.5s. 접미사(`%`, `위`, `배`)는 정적으로 항상 표시. 예: `0%` → `83%`, `0위` → `1위`, `0배` → `3배`

3. **마무리 문장** (중앙):
   `"이제 그 데이터, 사장님께 드립니다."`
   스타일: `text-2xl font-bold text-slate-800`

**애니메이션**: `whileInView={{ opacity: 1, y: 0 }}` from `{ opacity: 0, y: 40 }`, `viewport={{ once: true }}`

---

### ③ Features Section

**배경**: `#F8FAFC`, `py-24`
**섹션 제목**: `"상생 파트너스가 드리는 것"`

**카드 3개** (`grid grid-cols-1 md:grid-cols-3 gap-8`):

| 항목 | 카드 1 | 카드 2 | 카드 3 |
|------|--------|--------|--------|
| Lucide 아이콘 | `<MessageCircle />` (Lucide) | `<TrendingUp />` (Lucide) | `<Lightbulb />` (Lucide) |
| 아이콘 배경 | `bg-blue-100` rounded-xl | `bg-yellow-100` rounded-xl | `bg-blue-100` rounded-xl |
| 제목 | SNS 트렌드 분석 | 유동인구 예측 | 맞춤 인사이트 |
| 설명 | 인스타·유튜브 트렌드를 실시간 분석해 우리 가게에 맞는 메뉴·마케팅 힌트를 드려요 | 시간대·요일별 골목 유동인구를 예측해 영업시간과 재고를 최적화하세요 | 복잡한 데이터는 AI가 해석해 사장님 언어로 매주 리포트를 보내드려요 |

**Hover 효과**: `hover:scale-105 hover:-translate-y-2 hover:shadow-xl transition-all duration-300`

**애니메이션**: 스크롤 진입 시 카드 순차 페이드인, stagger 0.1s per card

---

### ④ How it works Section

**배경**: `#F8FAFC`, `py-24`
**섹션 제목**: `"시작은 단 30초"`

**3단계 플로우** (가로 배열, 화살표 연결 / 모바일: 세로):

| 단계 | 아이콘 (Lucide) | 제목 | 설명 |
|------|--------|------|------|
| 01 | `<MapPin />` | 가게 등록 | 상호명과 위치만 입력하면 끝. 30초면 완료돼요 |
| 02 | `<Cpu />` | AI 분석 시작 | 매일 밤 자동으로 SNS와 유동인구 데이터를 수집·분석해요 |
| 03 | `<Mail />` | 인사이트 수신 | 매주 월요일 아침, 우리 가게 맞춤 리포트가 도착해요 |

**화살표**: 단계 사이 `→` (모바일에서는 `↓`), `text-blue-300`

**애니메이션**: 스크롤 진입 시 순차 페이드인, stagger 0.15s

---

### ⑤ CTA Section

**배경**: `bg-gradient-to-br from-blue-500 to-blue-700` (좌상→우하 대각선)
**텍스트**: 흰색 전체

**구성** (중앙 정렬):
- 제목: `"상생 파트너가 되어주세요"`
- 서브: `"런칭 시 가장 먼저 소식을 전해드릴게요"`
- 입력 폼: `flex gap-3` (가로 배열, 모바일: 세로)
  - 입력창: `rounded-full bg-white text-slate-800 px-6 py-4 w-full max-w-sm` placeholder `"이메일을 입력해 주세요"`
  - 버튼: `rounded-full bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold px-8 py-4`
  - 버튼 텍스트: `"소식 받기"`

**이메일 제출 동작**: UI only (no-op mock). 실제 API 호출 없음. 버튼 클릭 시 클라이언트에서만 처리.

**Toast 동작**:
- 트리거: 버튼 클릭 시 이메일 검증 → 통과하면 토스트 표시
- 검증: 비어있거나 `@` 미포함 시 입력창 `border-red-400` 적용, 토스트 미표시
- 메시지: `"상생 파트너가 되어주셔서 감사합니다! 🎉"`
- 위치: `fixed bottom-6 right-6 z-50`
- 스타일: `bg-white text-slate-800 rounded-2xl shadow-2xl px-6 py-4`
- 진입: `translateX(120%)` → `translateX(0)`, duration 0.3s, ease "easeOut"
- 퇴장: `translateX(120%)`, duration 0.3s, ease "easeIn", 진입 후 3000ms 뒤 시작
- 닫기 버튼 없음 (자동 dismiss만)

---

## 5. 메타데이터 (`layout.tsx`)

```
lang: "ko"
title: "상생 파트너스 | 사장님의 감에 AI의 데이터를 더하다"
description: "소상공인을 위한 AI 기반 SNS 트렌드·유동인구 분석 플랫폼. 이제 데이터는 대기업만의 것이 아닙니다."
og:type: "website"
og:title: 동일
og:description: 동일
og:image: /og-image.png (1200×630, 추후 스크린샷으로 제작)
twitter:card: "summary_large_image"
favicon: /favicon.ico (기본 Next.js 제공 파비콘 사용)
```

**폰트 전략**: `<link>` CDN으로 Pretendard 로드, `font-display: swap`, fallback `system-ui, -apple-system, sans-serif`

**CTA 섹션 anchor id**: `id="cta-section"` (Hero 버튼에서 `href="#cta-section"` smooth scroll)

**How It Works 반응형 arrow**: `md:block hidden` → `→`, `md:hidden block` → `↓` (breakpoint: `md` = 768px)

**CTA 입력폼 모바일**: `flex-col gap-3` (세로 스택, 모바일 / 기본 flex-row는 `sm:flex-row`)

---

## 6. 파일 구조

```
sangseng/
├── app/
│   ├── layout.tsx           # 메타데이터, Pretendard 폰트
│   ├── page.tsx             # 섹션 조합
│   └── globals.css          # Tailwind base, 그리드 패턴 CSS
├── components/
│   ├── Hero.tsx
│   ├── Problem.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── CTA.tsx
│   └── ui/
│       ├── Toast.tsx
│       └── DashboardMockup.tsx  # 교체 가능 슬롯
├── public/
│   ├── og-image.png         # 추후 제작
│   └── favicon.ico
├── tailwind.config.ts
└── package.json
```

---

## 7. 미결 사항

- Problem 섹션 통계 수치 — 실제 출처 확인 후 교체 권장 (현재 플레이스홀더)
- Hero 우측 목업 — antigravity로 생성한 3D 이미지 준비 시 `DashboardMockup.tsx`를 `<img src="...">` 1줄로 교체
- og:image — 랜딩페이지 완성 후 스크린샷으로 제작
