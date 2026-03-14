// 히어로 섹션 우측 대시보드 목업.
// antigravity 이미지 준비 시 이 파일 전체를 <img src="..."> 1줄로 교체.
export default function DashboardMockup() {
  const bars = [40, 55, 35, 70, 60, 80, 65]
  const days = ['월', '화', '수', '목', '금', '토', '일']
  const maxBar = 80

  return (
    <div className="rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 shadow-2xl p-6 w-full max-w-md">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-4">
        <span className="font-bold text-slate-800">오늘의 인사이트</span>
        <span className="text-xs text-slate-400">2026.03.14</span>
      </div>

      {/* KPI 카드 2개 */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="rounded-xl bg-blue-50 px-4 py-3">
          <p className="text-xs text-slate-500 mb-1">유동인구</p>
          <p className="text-xl font-extrabold text-blue-600">+23%</p>
        </div>
        <div className="rounded-xl bg-yellow-50 px-4 py-3">
          <p className="text-xs text-slate-500 mb-1">SNS 언급</p>
          <p className="text-xl font-extrabold text-yellow-500">+47%</p>
        </div>
      </div>

      {/* 바 차트 */}
      <div className="mb-4">
        <p className="text-xs text-slate-500 mb-2">주간 방문자 추이</p>
        <svg width="200" height="80" viewBox="0 0 200 80" className="w-full">
          {bars.map((h, i) => {
            const barW = 20
            const gap = 8
            const x = i * (barW + gap)
            const barH = (h / maxBar) * 60
            const y = 60 - barH
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={barH}
                  rx={4}
                  fill="#3B82F6"
                  fillOpacity={0.8}
                />
                <text
                  x={x + barW / 2}
                  y={76}
                  textAnchor="middle"
                  fontSize={9}
                  fill="#94A3B8"
                >
                  {days[i]}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* 트렌드 태그 */}
      <div className="flex flex-wrap gap-2">
        {['#달고나커피', '#혼밥', '#가성비점심'].map((tag) => (
          <span
            key={tag}
            className="text-xs bg-blue-100 text-blue-700 rounded-full px-3 py-1 font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
