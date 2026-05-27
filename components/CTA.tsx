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
      <section id="cta-section" className="bg-terracotta py-24 lg:py-32 relative overflow-hidden">
        {/* 배경 원형 장식 */}
        <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-tc-dark/50 rounded-full pointer-events-none" />
        <div className="absolute -left-16 top-0 w-48 h-48 bg-tc-dark/30 rounded-full -translate-y-1/2 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <p className="text-[#FAD5B8] text-xs font-bold tracking-widest uppercase mb-4">사전 신청</p>
            <h2 className="font-myeongjo text-4xl lg:text-5xl text-cream mb-4 leading-tight">
              상생 파트너가<br />되어주세요
            </h2>
            <p className="text-[#FAD5B8] text-lg mb-10 leading-relaxed">
              베타 참여자에게는 3개월 무료로 제공합니다.<br />
              런칭 시 가장 먼저 소식을 전해드릴게요.
            </p>

            {/* 이메일 폼 */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(false) }}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="이메일을 입력해 주세요"
                className={`flex-1 rounded-full bg-cream text-tx-primary px-6 py-4 outline-none border-2 transition-colors placeholder:text-tx-muted
                  ${error ? 'border-red-300' : 'border-transparent'}
                  focus:border-[#A34E18]`}
              />
              <button
                onClick={handleSubmit}
                className="rounded-full bg-charcoal hover:bg-[#2c2520] text-cream font-bold px-8 py-4 whitespace-nowrap transition-all duration-200 hover:shadow-lg"
              >
                소식 받기
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Toast
        visible={toastVisible}
        message="등록됐습니다 — 런칭 때 가장 먼저 연락드릴게요 ☕"
        onHide={hideToast}
      />
    </>
  )
}
