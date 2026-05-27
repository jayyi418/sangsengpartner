'use client'

import { motion } from 'framer-motion'

const features = [
  {
    num: '01',
    title: 'SNS 트렌드 분석',
    desc: '인스타그램·유튜브에서 우리 동네 소비 트렌드를 수집합니다. 어떤 메뉴가, 언제 뜨는지 — 이제 먼저 알 수 있습니다.',
    detail: '키워드 언급량 추이 · 경쟁 업종 비교 · 주간 트렌드 변화율',
  },
  {
    num: '02',
    title: '유동인구 예측',
    desc: '공공 통신 데이터를 분석해 요일·시간대별 상권 유입 인구를 예측합니다. 재고와 인력을 미리 준비하세요.',
    detail: '시간대별 예측 · 날씨 연동 보정 · 주말·공휴일 패턴',
  },
  {
    num: '03',
    title: '맞춤 주간 리포트',
    desc: '복잡한 데이터는 AI가 해석합니다. 매주 월요일, 사장님 언어로 쓴 인사이트 리포트가 이메일로 도착합니다.',
    detail: '앱 설치 불필요 · 이메일 수신 · 행동 권고안 포함',
  },
]

export default function Features() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-terracotta text-xs font-bold tracking-widest uppercase mb-3">기능</p>
          <h2 className="font-myeongjo text-4xl lg:text-5xl text-tx-primary leading-tight">
            상생파트너스가<br />드리는 것
          </h2>
        </motion.div>

        {/* 기능 카드 */}
        <div className="flex flex-col gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.num}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group border border-warm-border rounded-2xl p-7 flex flex-col md:flex-row md:items-center gap-5 hover:border-terracotta/40 hover:shadow-md transition-all duration-300 cursor-default bg-white"
            >
              <span className="font-myeongjo text-5xl font-bold text-terracotta/15 group-hover:text-terracotta/30 transition-colors shrink-0 w-14 leading-none">
                {f.num}
              </span>
              <div className="flex-1">
                <h3 className="font-bold text-xl text-tx-primary mb-2">{f.title}</h3>
                <p className="text-tx-secondary leading-relaxed mb-3 text-base">{f.desc}</p>
                <p className="text-xs text-tx-muted">{f.detail}</p>
              </div>
              <div className="shrink-0 w-9 h-9 rounded-full border border-warm-border group-hover:border-terracotta group-hover:bg-terracotta/5 flex items-center justify-center transition-all duration-200">
                <span className="text-tx-muted group-hover:text-terracotta transition-colors text-sm">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
