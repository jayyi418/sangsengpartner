'use client'

import React from 'react'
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

              {i < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.1 }}
                >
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
