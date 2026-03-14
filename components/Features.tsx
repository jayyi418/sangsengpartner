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
