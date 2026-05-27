'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const stats = [
  { value: 83, suffix: '%', label: '소상공인 중 데이터 분석 도구를\n사용해본 적 없음', src: '소상공인연합회 실태조사' },
  { value: 1,  suffix: '위', label: '소상공인 폐업 원인\n— 상권·트렌드 변화 미인지', src: '중소벤처기업부' },
  { value: 3,  suffix: '배', label: '데이터 기반 의사결정 시\n매출 개선 확률 상승', src: 'McKinsey & Company' },
]

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const start = performance.now()
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - t, 3)
            setCount(Math.floor(eased * target))
            if (t < 1) requestAnimationFrame(tick)
            else setCount(target)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={ref} className="font-myeongjo text-7xl lg:text-8xl font-bold text-terracotta leading-none">
      {count}<span className="text-4xl lg:text-5xl ml-1">{suffix}</span>
    </div>
  )
}

export default function Problem() {
  return (
    <section className="bg-charcoal py-24 lg:py-36">
      <div className="max-w-6xl mx-auto px-6">

        {/* 인용구 */}
        <motion.blockquote
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="border-l-2 border-terracotta pl-6 mb-20 max-w-2xl"
        >
          <p className="font-myeongjo text-2xl lg:text-3xl text-cream leading-relaxed">
            &ldquo;하루 매출이 날씨에 따라 30% 달라지는데,<br />
            근거 있는 대비를 할 수가 없어요.&rdquo;
          </p>
          <cite className="mt-4 block text-tx-muted not-italic text-sm">
            — 서울 마포구 골목 카페 사장님
          </cite>
        </motion.blockquote>

        {/* 통계 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.13 }}
              className="flex flex-col gap-4"
            >
              <CountUp target={s.value} suffix={s.suffix} />
              <p className="text-tx-muted text-base leading-relaxed whitespace-pre-line">{s.label}</p>
              <p className="text-[#4a3e36] text-xs">{s.src}</p>
            </motion.div>
          ))}
        </div>

        {/* 마무리 */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 font-myeongjo text-2xl lg:text-3xl text-cream text-right"
        >
          이제 그 데이터, 사장님께 드립니다.
        </motion.p>
      </div>
    </section>
  )
}
