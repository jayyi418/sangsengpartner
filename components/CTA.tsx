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

      <Toast
        visible={toastVisible}
        message="상생 파트너가 되어주셔서 감사합니다! 🎉"
        onHide={hideToast}
      />
    </>
  )
}
