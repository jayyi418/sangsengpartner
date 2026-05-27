'use client'

import { motion } from 'framer-motion'
import DashboardMockup from '@/components/ui/DashboardMockup'

import type { Variants } from 'framer-motion'

const stagger: Variants = { show: { transition: { staggerChildren: 0.13 } } }
const fadeUp: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }

export default function Hero() {
  return (
    <section className="relative bg-cream overflow-hidden min-h-[calc(100vh-4rem)] flex items-center">
      {/* 배경 원형 장식 */}
      <div className="absolute right-0 top-0 w-[540px] h-[540px] bg-terracotta/6 rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-64 h-64 bg-terracotta/4 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-20 lg:py-0 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">

        {/* 좌측: 텍스트 */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-7"
        >
          <motion.span
            variants={fadeUp}
            className="self-start border border-terracotta/30 text-terracotta text-xs font-bold px-4 py-1.5 rounded-full tracking-wider"
          >
            AI 기반 소상공인 데이터 플랫폼
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-myeongjo text-5xl lg:text-6xl xl:text-[4.5rem] leading-[1.15] text-tx-primary"
          >
            사장님의 감에,<br />
            <em className="not-italic text-terracotta">AI의 데이터를</em><br />
            더하다
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg text-tx-secondary leading-relaxed max-w-md"
          >
            SNS 트렌드와 유동인구 데이터를 매주 정리해 드립니다.
            이제 데이터는 대기업만의 것이 아닙니다.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <a
              href="#cta-section"
              className="inline-block rounded-full bg-terracotta hover:bg-tc-dark text-white px-8 py-4 font-bold text-base transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              런칭 소식 받기 →
            </a>
            <span className="text-tx-muted text-sm">베타 참여 시 3개월 무료</span>
          </motion.div>
        </motion.div>

        {/* 우측: 목업 */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <DashboardMockup />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
