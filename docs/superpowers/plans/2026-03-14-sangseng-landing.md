# 상생 파트너스 v2 랜딩페이지 Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Next.js 14 랜딩페이지를 빌드하고 Vercel에 배포해 포트폴리오 URL을 확보한다.

**Architecture:** 단일 페이지 5섹션(Hero → Problem → Features → HowItWorks → CTA) 구성. 각 섹션은 독립 컴포넌트로 분리되고 `app/page.tsx`에서 조합한다. Framer Motion으로 스크롤 트리거 애니메이션을 처리하며, 이메일 제출은 UI only(no-op).

**Tech Stack:** Next.js 14 (App Router), Tailwind CSS 3, Framer Motion 11, Lucide React, Vercel

---

## Chunk 1: 프로젝트 셋업

### Task 1: Next.js 프로젝트 초기화

**Files:**
- Create: `sangseng/` (프로젝트 루트)

- [ ] **Step 1: Next.js 프로젝트 생성**

`workstation/` 디렉토리 안에서 실행:

```bash
cd /d/projects/creaiit5/workstation
npx create-next-app@14 sangseng \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --no-src-dir \
  --import-alias "@/*"
```

프롬프트가 나오면 모두 기본값(Enter)으로 진행.

- [ ] **Step 2: 추가 의존성 설치**

```bash
cd sangseng
npm install framer-motion lucide-react
```

- [ ] **Step 3: 개발 서버 실행 확인**

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 열어 Next.js 기본 화면이 뜨는지 확인. 확인 후 서버는 백그라운드에서 유지.

- [ ] **Step 4: 초기 커밋**

```bash
git init
git add .
git commit -m "chore: initialize Next.js 14 project with Tailwind and Framer Motion"
```

---

### Task 2: 글로벌 스타일 및 레이아웃 설정

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: globals.css 교체**

`app/globals.css` 전체를 아래 내용으로 교체 (Pretendard는 `<link>` 태그로 layout.tsx에서 로드하므로 CSS @import 불필요):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Pretendard', system-ui, -apple-system, sans-serif;
  background-color: #F8FAFC;
  color: #0F172A;
}

/* 히어로 배경 그리드 패턴 */
.bg-grid-pattern {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='%233B82F6' stroke-width='0.5' stroke-opacity='0.3'/%3E%3C/svg%3E");
}
```

- [ ] **Step 2: layout.tsx 교체**

`app/layout.tsx` 전체를 아래 내용으로 교체. Pretendard는 `<link>` 태그로 `<head>`에 직접 주입한다. `/og-image.png`는 배포 후 스크린샷으로 교체할 플레이스홀더이며, 없어도 빌드는 통과한다.

```tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '상생 파트너스 | 사장님의 감에 AI의 데이터를 더하다',
  description: '소상공인을 위한 AI 기반 SNS 트렌드·유동인구 분석 플랫폼. 이제 데이터는 대기업만의 것이 아닙니다.',
  openGraph: {
    type: 'website',
    title: '상생 파트너스 | 사장님의 감에 AI의 데이터를 더하다',
    description: '소상공인을 위한 AI 기반 SNS 트렌드·유동인구 분석 플랫폼. 이제 데이터는 대기업만의 것이 아닙니다.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 3: 브라우저에서 폰트 적용 확인**

`http://localhost:3000` 새로고침 후 개발자도구 → Elements에서 body의 font-family가 Pretendard인지 확인.

- [ ] **Step 4: 커밋**

```bash
git add app/globals.css app/layout.tsx
git commit -m "chore: configure Pretendard font, metadata, and grid pattern CSS"
```

---

## Chunk 2: 핵심 UI 컴포넌트

### Task 3: DashboardMockup 컴포넌트

**Files:**
- Create: `components/ui/DashboardMockup.tsx`

- [ ] **Step 1: 디렉토리 생성 및 파일 작성**

```bash
mkdir -p components/ui
```

`components/ui/DashboardMockup.tsx` 생성:

```tsx
// 히어로 섹션 우측 대시보드 목업.
// antigravity 이미지 준비 시 이 파일 전체를 <img src="..."> 1줄로 교체.
export default function DashboardMockup() {
  const bars = [40, 55, 35, 70, 60, 80, 65]
  const days = ['월', '화', '수', '목', '금', '토', '일']
  const maxBar = 80

  return (
    <div className="rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 shadow-2xl p-6 w-full max-w-md">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-4">
        <span className="font-bold text-slate-800">오늘의 인사이트</span>
        <span className="text-xs text-slate-400">2026.03.14</span>
      </div>

      {/* KPI 카드 2개 */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="rounded-xl bg-blue-50 px-4 py-3">
          <p className="text-xs text-slate-500 mb-1">유동인구</p>
          <p className="text-xl font-extrabold text-blue-600">+23%</p>
        </div>
        <div className="rounded-xl bg-yellow-50 px-4 py-3">
          <p className="text-xs text-slate-500 mb-1">SNS 언급</p>
          <p className="text-xl font-extrabold text-yellow-500">+47%</p>
        </div>
      </div>

      {/* 바 차트 */}
      <div className="mb-4">
        <p className="text-xs text-slate-500 mb-2">주간 방문자 추이</p>
        <svg width="200" height="80" viewBox="0 0 200 80" className="w-full">
          {bars.map((h, i) => {
            const barW = 20
            const gap = 8
            const x = i * (barW + gap)
            const barH = (h / maxBar) * 60
            const y = 60 - barH
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={barH}
                  rx={4}
                  fill="#3B82F6"
                  fillOpacity={0.8}
                />
                <text
                  x={x + barW / 2}
                  y={76}
                  textAnchor="middle"
                  fontSize={9}
                  fill="#94A3B8"
                >
                  {days[i]}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* 트렌드 태그 */}
      <div className="flex flex-wrap gap-2">
        {['#달고나커피', '#혼밥', '#가성비점심'].map((tag) => (
          <span
            key={tag}
            className="text-xs bg-blue-100 text-blue-700 rounded-full px-3 py-1 font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 커밋**

```bash
git add components/ui/DashboardMockup.tsx
git commit -m "feat: add DashboardMockup component with SVG bar chart"
```

---

### Task 4: Toast 컴포넌트

**Files:**
- Create: `components/ui/Toast.tsx`

- [ ] **Step 1: 파일 작성**

`components/ui/Toast.tsx` 생성.

Props: `{ visible: boolean; message: string; onHide: () => void }`
- `visible`: 표시 여부
- `message`: 표시할 텍스트
- `onHide`: 3초 후 Toast가 스스로 호출하는 콜백 (부모가 `visible`을 false로 전환하는 데 사용)

Toast는 `fixed bottom-6 right-6 z-50`으로 DOM 최상위에 위치. 별도 포탈 불필요 — `CTA.tsx` 내 `<>...</>` Fragment 형제로 렌더링.

```tsx
'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ToastProps {
  visible: boolean
  message: string
  onHide: () => void
}

export default function Toast({ visible, message, onHide }: ToastProps) {
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(onHide, 3000)
    return () => clearTimeout(timer)
  }, [visible, onHide])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 bg-white text-slate-800 rounded-2xl shadow-2xl px-6 py-4 font-medium"
          initial={{ x: '120%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '120%', opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          // exit 트랜지션은 AnimatePresence가 animate의 transition을 재사용하되 ease를 'easeIn'으로 오버라이드
          // framer-motion에서 exit별 transition을 분리하려면 variants 사용이 필요하나,
          // 여기서는 동일 duration(0.3s)만 중요하므로 단일 transition으로 처리
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
```

- [ ] **Step 2: 커밋**

```bash
git add components/ui/Toast.tsx
git commit -m "feat: add Toast component with slide-in/out animation"
```

---

## Chunk 3: 섹션 컴포넌트

### Task 5: Hero 섹션

**Files:**
- Create: `components/Hero.tsx`

- [ ] **Step 1: 파일 작성**

`components/Hero.tsx` 생성:

```tsx
'use client'

import { motion } from 'framer-motion'
import DashboardMockup from '@/components/ui/DashboardMockup'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section className="relative bg-[#F8FAFC] bg-grid-pattern overflow-hidden py-24 lg:py-32">
      {/* 배경 글로우 */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* 좌측: 텍스트 */}
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 self-start bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full"
          >
            🚀 AI 기반 소상공인 데이터 플랫폼
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight whitespace-pre-line"
          >
            {'사장님의 감에,\nAI의 데이터를 더하다'}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg text-slate-600 leading-relaxed"
          >
            SNS 트렌드와 유동인구 데이터를 한 눈에.
            <br />
            이제 데이터는 대기업만의 것이 아닙니다.
          </motion.p>

          <motion.div variants={fadeUp}>
            <a
              href="#cta-section"
              className="inline-block rounded-full bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 font-bold text-lg transition-colors"
            >
              런칭 소식 받기 →
            </a>
          </motion.div>
        </motion.div>

        {/* 우측: 대시보드 목업 */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <DashboardMockup />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: page.tsx에서 브라우저 확인 후 원복**

`app/page.tsx`를 아래처럼 수정:

```tsx
import Hero from '@/components/Hero'
export default function Page() {
  return <main><Hero /></main>
}
```

`http://localhost:3000`에서 아래 항목 확인:
- Hero 텍스트가 순차적으로 페이드인되는지
- 우측 대시보드 목업이 위아래로 floating되는지
- 브라우저 콘솔에 에러가 없는지

확인 완료 후 page.tsx를 그대로 두고 다음 Task로 진행 (Task 10에서 최종 조합).

- [ ] **Step 3: 커밋**

```bash
git add components/Hero.tsx app/page.tsx
git commit -m "feat: add Hero section with fade-up animation and floating dashboard mockup"
```

---

### Task 6: Problem 섹션

**Files:**
- Create: `components/Problem.tsx`

- [ ] **Step 1: 파일 작성**

`components/Problem.tsx` 생성:

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const stats = [
  { value: 83, suffix: '%', label: '소상공인 중 데이터 분석 도구를 사용해본 적 없음' },
  { value: 1,  suffix: '위', label: '소상공인 폐업 원인 — 상권 및 트렌드 변화 미인지' },
  { value: 3,  suffix: '배', label: '데이터 기반 의사결정 시 매출 개선 확률' },
]

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1500
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            setCount(Math.floor(progress * target))
            if (progress < 1) requestAnimationFrame(tick)
            else setCount(target)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="text-5xl font-extrabold text-blue-500">
      {count}{suffix}
    </span>
  )
}

export default function Problem() {
  return (
    <section className="bg-[#EFF6FF] py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-16">
        {/* 인용구 */}
        <motion.blockquote
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-l-4 border-blue-500 pl-6 max-w-2xl mx-auto"
        >
          <p className="text-2xl font-medium text-slate-700 italic leading-relaxed">
            "하루 매출이 날씨에 따라 30% 달라지는데,
            <br />근거 있는 대비를 할 수가 없어요."
          </p>
          <cite className="mt-3 block text-slate-500 not-italic text-sm">
            — 서울 마포구 골목 카페 사장님
          </cite>
        </motion.blockquote>

        {/* 통계 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center"
        >
          {stats.map((s) => (
            <div key={s.suffix} className="flex flex-col gap-3">
              <CountUp target={s.value} suffix={s.suffix} />
              <p className="text-sm text-slate-600 leading-relaxed">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* 마무리 문장 */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl font-bold text-slate-800 text-center"
        >
          이제 그 데이터, 사장님께 드립니다.
        </motion.p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: page.tsx에 추가 후 확인**

```tsx
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
export default function Page() {
  return <main><Hero /><Problem /></main>
}
```

스크롤 내리며 카운트업 애니메이션 확인.

- [ ] **Step 3: 커밋**

```bash
git add components/Problem.tsx app/page.tsx
git commit -m "feat: add Problem section with countup animation and quote"
```

---

### Task 7: Features 섹션

**Files:**
- Create: `components/Features.tsx`

- [ ] **Step 1: 파일 작성**

`components/Features.tsx` 생성:

```tsx
'use client'

import { motion } from 'framer-motion'
import { MessageCircle, TrendingUp, Lightbulb } from 'lucide-react'

const cards = [
  {
    Icon: MessageCircle,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    title: 'SNS 트렌드 분석',
    desc: '인스타·유튜브 트렌드를 실시간 분석해 우리 가게에 맞는 메뉴·마케팅 힌트를 드려요',
  },
  {
    Icon: TrendingUp,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    title: '유동인구 예측',
    desc: '시간대·요일별 골목 유동인구를 예측해 영업시간과 재고를 최적화하세요',
  },
  {
    Icon: Lightbulb,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    title: '맞춤 인사이트',
    desc: '복잡한 데이터는 AI가 해석해 사장님 언어로 매주 리포트를 보내드려요',
  },
]

export default function Features() {
  return (
    <section className="bg-[#F8FAFC] py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-slate-900 text-center mb-14"
        >
          상생 파트너스가 드리는 것
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 shadow-lg p-8 flex flex-col gap-5
                         hover:scale-105 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                <card.Icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
              <p className="text-base text-slate-600 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: page.tsx에 추가 후 확인**

```tsx
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Features from '@/components/Features'
export default function Page() {
  return <main><Hero /><Problem /><Features /></main>
}
```

카드 hover 효과, 순차 페이드인 확인.

- [ ] **Step 3: 커밋**

```bash
git add components/Features.tsx app/page.tsx
git commit -m "feat: add Features section with glassmorphism cards and hover effects"
```

---

### Task 8: HowItWorks 섹션

**Files:**
- Create: `components/HowItWorks.tsx`

- [ ] **Step 1: 파일 작성**

`components/HowItWorks.tsx` 생성:

```tsx
'use client'

import { motion } from 'framer-motion'
import { MapPin, Cpu, Mail } from 'lucide-react'

const steps = [
  {
    num: '01',
    Icon: MapPin,
    title: '가게 등록',
    desc: '상호명과 위치만 입력하면 끝. 30초면 완료돼요',
  },
  {
    num: '02',
    Icon: Cpu,
    title: 'AI 분석 시작',
    desc: '매일 밤 자동으로 SNS와 유동인구 데이터를 수집·분석해요',
  },
  {
    num: '03',
    Icon: Mail,
    title: '인사이트 수신',
    desc: '매주 월요일 아침, 우리 가게 맞춤 리포트가 도착해요',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-[#F8FAFC] py-24 lg:py-32 border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-slate-900 text-center mb-14"
        >
          시작은 단 30초
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          {steps.map((step, i) => (
            // React.Fragment 장형(long-form)으로 key 전달 — 단축형 <>는 key를 받을 수 없음
            <React.Fragment key={step.num}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex flex-col items-center text-center gap-4 max-w-xs"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <step.Icon className="w-8 h-8 text-blue-600" />
                </div>
                <span className="text-xs font-bold text-blue-400 tracking-widest">{step.num}</span>
                <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </motion.div>

              {/* 화살표: 마지막 스텝에는 없음 */}
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.1 }}
                >
                  {/* 데스크톱(md 이상): → | 모바일(md 미만): ↓ */}
                  <span className="hidden md:block text-3xl text-blue-200 font-light">→</span>
                  <span className="md:hidden block text-3xl text-blue-200 font-light text-center">↓</span>
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: page.tsx에 추가 후 확인**

```tsx
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
export default function Page() {
  return <main><Hero /><Problem /><Features /><HowItWorks /></main>
}
```

모바일 너비(375px)로 DevTools에서 화살표 방향 변환 확인.

- [ ] **Step 3: 커밋**

```bash
git add components/HowItWorks.tsx app/page.tsx
git commit -m "feat: add HowItWorks section with responsive step flow"
```

---

### Task 9: CTA 섹션

**Files:**
- Create: `components/CTA.tsx`

- [ ] **Step 1: 파일 작성**

`components/CTA.tsx` 생성.

구조: CTA 컴포넌트는 최상위에 React Fragment(`<>...</>`)를 반환하며, 안에 `<section>`과 `<Toast>`를 형제로 둔다. Toast는 `position: fixed`이므로 DOM 위치에 무관하게 화면 우하단에 렌더링된다. 별도 포탈 불필요.

`hideToast`는 `useCallback(() => setToastVisible(false), [])` — 의존성 배열 비어있음(setToastVisible은 stable reference).

```tsx
'use client'

import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import Toast from '@/components/ui/Toast'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)

  const handleSubmit = () => {
    if (!email || !email.includes('@')) {
      setError(true)
      return
    }
    setError(false)
    setToastVisible(true)
    setEmail('')
  }

  const hideToast = useCallback(() => setToastVisible(false), [])

  return (
    <>
      <section id="cta-section" className="bg-gradient-to-br from-blue-500 to-blue-700 py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-6 text-center text-white flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-3"
          >
            <h2 className="text-3xl font-bold">상생 파트너가 되어주세요</h2>
            <p className="text-blue-100">런칭 시 가장 먼저 소식을 전해드릴게요</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(false) }}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="이메일을 입력해 주세요"
              className={`rounded-full bg-white text-slate-800 px-6 py-4 w-full outline-none border-2
                ${error ? 'border-red-400' : 'border-transparent'}
                focus:border-blue-300 transition-colors`}
            />
            <button
              onClick={handleSubmit}
              className="rounded-full bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold px-8 py-4 whitespace-nowrap transition-colors"
            >
              소식 받기
            </button>
          </motion.div>
        </div>
      </section>

      {/* Toast는 fixed position이므로 DOM 위치 무관, 화면 우하단에 렌더링 */}
      <Toast
        visible={toastVisible}
        message="상생 파트너가 되어주셔서 감사합니다! 🎉"
        onHide={hideToast}
      />
    </>
  )
}
```

- [ ] **Step 2: 동작 확인**

- 빈 이메일로 제출 → 입력창 빨간 테두리 표시 확인
- `@` 없는 이메일 → 동일하게 오류 표시
- 유효한 이메일 입력 후 제출 → 토스트 팝업 → 3초 후 자동 사라짐 확인

- [ ] **Step 3: 커밋**

```bash
git add components/CTA.tsx
git commit -m "feat: add CTA section with email validation and toast notification"
```

---

## Chunk 4: 최종 조합 및 배포

### Task 10: page.tsx 최종 조합

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: page.tsx 최종 작성**

`app/page.tsx` 전체를 아래로 교체:

```tsx
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import CTA from '@/components/CTA'

export default function Page() {
  return (
    <main>
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <CTA />
    </main>
  )
}
```

- [ ] **Step 2: 전체 페이지 최종 점검**

`http://localhost:3000`에서 아래 항목 확인:
- [ ] Hero 텍스트 페이드인 + 목업 floating
- [ ] Problem 카운트업 (스크롤 시 작동)
- [ ] Features 카드 hover 효과
- [ ] HowItWorks 화살표 (데스크톱 `→` / 모바일 `↓`)
- [ ] CTA Hero 버튼 클릭 → 스크롤 이동
- [ ] CTA 이메일 검증 + 토스트

- [ ] **Step 3: 빌드 에러 없음 확인**

```bash
npm run build
```

Expected: `✓ Compiled successfully` (에러 없음)

- [ ] **Step 4: 커밋**

```bash
git add app/page.tsx
git commit -m "feat: compose all sections into final landing page"
```

---

### Task 11: Vercel 배포

- [ ] **Step 1: GitHub 레포 생성 및 푸시**

GitHub CLI(`gh`)가 없으면 먼저 설치: https://cli.github.com

```bash
# GitHub 로그인 (최초 1회)
gh auth login

# 레포 생성 (public으로 만들어야 Vercel 무료 플랜 사용 가능)
gh repo create sangseng-landing --public --source=. --remote=origin --push
```

위 명령이 `git remote add`, `git push -u origin main`을 한꺼번에 처리한다.

`gh`가 없는 경우 수동 대안:
1. github.com → New repository → 이름: `sangseng-landing`, Public
2. 레포 생성 후 표시되는 URL을 복사
```bash
git remote add origin https://github.com/<your-username>/sangseng-landing.git
git branch -M main
git push -u origin main
```

- [ ] **Step 2: Vercel 연동**

1. `vercel.com` → Add New Project
2. GitHub에서 `sangseng-landing` 레포 선택
3. Framework Preset: **Next.js** (자동 감지)
4. 설정 변경 없이 **Deploy** 클릭

- [ ] **Step 3: 배포 URL 확인**

Vercel 대시보드에서 배포 URL 확인 (예: `sangseng-landing.vercel.app`).
브라우저에서 열어 프로덕션 빌드 정상 동작 확인.

- [ ] **Step 4: 최종 커밋 (vercel 설정 파일 있을 경우)**

```bash
git add .
git commit -m "chore: finalize deployment configuration"
git push
```
