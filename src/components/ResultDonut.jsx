import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { RESULT_COLORS } from '../lib/resultColors'

const RESULT_KEYS = ['Bon', 'Neutre', 'Mauvais']

export default function ResultDonut({ counts }) {
  const total = counts.Bon + counts.Neutre + counts.Mauvais
  const data = RESULT_KEYS.map((k) => ({ name: k, value: counts[k] })).filter((d) => d.value > 0)
  const hasData = total > 0

  return (
    <div className="relative flex items-center gap-4">
      <div className="relative h-28 w-28 shrink-0 text-slate-200 dark:text-neutral-700">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                {RESULT_KEYS.map((k) => (
                  <linearGradient key={k} id={`result-gradient-${k}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" style={{ stopColor: RESULT_COLORS[k].from }} />
                    <stop offset="100%" style={{ stopColor: RESULT_COLORS[k].to }} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={data}
                dataKey="value"
                innerRadius="70%"
                outerRadius="97%"
                paddingAngle={4}
                startAngle={90}
                endAngle={-270}
              >
                {data.map((d) => (
                  <Cell
                    key={d.name}
                    fill="none"
                    stroke={`url(#result-gradient-${d.name})`}
                    strokeWidth={2}
                    strokeLinejoin="round"
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        ) : (
          // Same ring as the chart, without the seam a full 360° sector would draw.
          <>
            <span className="absolute inset-[1.5%] rounded-full border-2 border-current" />
            <span className="absolute inset-[15%] rounded-full border-2 border-current" />
          </>
        )}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-slate-800 dark:text-slate-100">{total}</span>
          <span className="text-[10px] font-medium text-slate-400">jours</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        {RESULT_KEYS.map((k) => (
          <div key={k} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className={`h-3 w-3 rounded-full ${RESULT_COLORS[k].ring}`} />
              {k}
            </span>
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {counts[k]}
              <span className="ml-1 text-xs font-normal text-slate-400">
                ({total ? Math.round((counts[k] / total) * 100) : 0}%)
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
