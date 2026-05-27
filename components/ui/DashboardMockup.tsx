// 주간 인사이트 리포트 이메일 스타일 목업
export default function DashboardMockup() {
  const trend = [38, 52, 44, 70, 58, 82, 65]
  const days = ['월', '화', '수', '목', '금', '토', '일']
  const peak = Math.max(...trend)

  return (
    <div className="w-full max-w-sm bg-charcoal rounded-2xl overflow-hidden shadow-2xl border border-[#2c2520]">

      {/* 리포트 헤더 */}
      <div className="bg-terracotta px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#FAD5B8]" />
          <span className="text-[#FAD5B8] text-xs font-bold tracking-wider">주간 인사이트 리포트</span>
        </div>
        <span className="text-[#FAD5B8] text-xs opacity-80">2026.03.17 월</span>
      </div>

      <div className="p-5 flex flex-col gap-5">

        {/* 인사 */}
        <div>
          <p className="text-tx-muted text-xs mb-1">안녕하세요, 사장님 ☕</p>
          <p className="text-cream text-sm leading-relaxed">이번 주 상권 인사이트입니다.</p>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#2c2520] rounded-xl p-3">
            <p className="text-tx-muted text-xs mb-1">SNS 언급량</p>
            <p className="text-[#E8A23A] text-2xl font-bold leading-none">+47%</p>
            <p className="text-tx-muted text-xs mt-1">↑ 전주 대비</p>
          </div>
          <div className="bg-[#2c2520] rounded-xl p-3">
            <p className="text-tx-muted text-xs mb-1">금요일 예측</p>
            <p className="text-terracotta text-2xl font-bold leading-none">+23%</p>
            <p className="text-tx-muted text-xs mt-1">오후 3–5시</p>
          </div>
        </div>

        {/* 스파크라인 */}
        <div>
          <p className="text-tx-muted text-xs mb-2">이번 주 유동인구 예측</p>
          <svg viewBox="0 0 196 56" className="w-full" preserveAspectRatio="none">
            {trend.map((v, i) => {
              const barW = 20
              const gap = (196 - barW * 7) / 6
              const x = i * (barW + gap)
              const h = (v / peak) * 40
              const y = 48 - h
              return (
                <g key={i}>
                  <rect
                    x={x} y={y} width={barW} height={h} rx={3}
                    fill={v === peak ? '#C4611F' : '#2c2520'}
                  />
                  <text x={x + barW / 2} y={54} textAnchor="middle" fontSize={8} fill="#6B5E52">
                    {days[i]}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* 트렌드 태그 */}
        <div>
          <p className="text-tx-muted text-xs mb-2">이번 주 트렌드 키워드</p>
          <div className="flex flex-wrap gap-1.5">
            {['#달고나커피', '#혼밥', '#가성비점심', '#테이크아웃'].map(tag => (
              <span key={tag} className="bg-[#2c2520] text-tx-muted text-xs px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* AI 인사이트 */}
        <div className="border-t border-[#2c2520] pt-4">
          <p className="text-tx-muted text-xs mb-1.5">AI 인사이트</p>
          <p className="text-[#A89688] text-xs leading-relaxed">
            금요일 오후 3–5시 유동인구가 평소보다 23% 증가할 전망입니다. 테이크아웃 수요 급증이 예상됩니다.
          </p>
        </div>
      </div>
    </div>
  )
}
