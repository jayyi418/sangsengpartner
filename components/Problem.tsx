'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const stats = [
  { value: 83, suffix: '%', label: '소상공인 중 데이터 분석 도구를 사용해본 적 없음' },
  { value: 1,  suffix: '위', label: '소상공인 폐업 원인 — 상권 및 트렌드 변화 미인지' },
  { value: 3,  suffix: '배', label: '데이터 기반 의사결정 시 매출 개선 확률' },
]

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1500
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            setCount(Math.floor(progress * target))
            if (progress < 1) requestAnimationFrame(tick)
            else setCount(target)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="text-5xl font-extrabold text-blue-500">
      {count}{suffix}
    </span>
  )
}

export default function Problem() {
  return (
    <section className="bg-[#EFF6FF] py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-16">
        {/* 인용구 */}
        <motion.blockquote
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-l-4 border-blue-500 pl-6 max-w-2xl mx-auto"
        >
          <p className="text-2xl font-medium text-slate-700 italic leading-relaxed">
            &ldquo;하루 매출이 날씨에 따라 30% 달라지는데,
            <br />근거 있는 대비를 할 수가 없어요.&rdquo;
          </p>
          <cite className="mt-3 block text-slate-500 not-italic text-sm">
            — 서울 마포구 골목 카페 사장님
          </cite>
        </motion.blockquote>

        {/* 통계 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center"
        >
          {stats.map((s) => (
            <div key={s.suffix} className="flex flex-col gap-3">
              <CountUp target={s.value} suffix={s.suffix} />
              <p className="text-sm text-slate-600 leading-relaxed">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* 마무리 문장 */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl font-bold text-slate-800 text-center"
        >
          이제 그 데이터, 사장님께 드립니다.
        </motion.p>
      </div>
    </section>
  )
}
