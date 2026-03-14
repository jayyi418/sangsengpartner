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
