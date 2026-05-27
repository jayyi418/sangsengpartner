'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    num: '1',
    title: '가게 등록',
    desc: '상호명, 위치, 업종을 입력합니다. 5분이면 충분하고, 기술 지식은 필요 없습니다.',
    sub: '가게 이름 · 주소 · 관심 키워드',
  },
  {
    num: '2',
    title: 'AI 분석',
    desc: '매일 밤, AI가 자동으로 SNS 트렌드와 유동인구 데이터를 수집·분석합니다. 사장님이 할 일은 없습니다.',
    sub: '인스타그램 · 유튜브 · 공공 유동인구 데이터',
  },
  {
    num: '3',
    title: '리포트 수신',
    desc: '매주 월요일 아침, 우리 가게에 맞게 쓰인 인사이트 리포트가 이메일로 도착합니다.',
    sub: '이메일 수신 · 앱 설치 불필요',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-terracotta text-xs font-bold tracking-widest uppercase mb-3">시작하는 법</p>
          <h2 className="font-myeongjo text-4xl lg:text-5xl text-tx-primary">단 30초면 됩니다</h2>
        </motion.div>

        {/* 스텝 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.13 }}
              className="flex flex-col gap-4"
            >
              {/* 큰 숫자 */}
              <span className="font-myeongjo text-[6rem] font-bold text-terracotta/12 leading-none select-none -mb-2">
                {step.num}
              </span>
              <div className="w-8 h-0.5 bg-terracotta" />
              <h3 className="font-bold text-xl text-tx-primary">{step.title}</h3>
              <p className="text-tx-secondary leading-relaxed text-base">{step.desc}</p>
              <p className="text-xs text-tx-muted pt-3 border-t border-warm-border">{step.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
