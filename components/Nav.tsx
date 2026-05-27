'use client'

import { motion } from 'framer-motion'

export default function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-cream/85 backdrop-blur-md border-b border-warm-border"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-myeongjo text-xl font-bold text-tx-primary tracking-tight">
          상생파트너스
        </span>
        <a
          href="#cta-section"
          className="text-sm font-semibold text-terracotta border border-terracotta/40 hover:bg-terracotta hover:text-white transition-all duration-200 px-5 py-2 rounded-full"
        >
          사전 신청 →
        </a>
      </div>
    </motion.nav>
  )
}
