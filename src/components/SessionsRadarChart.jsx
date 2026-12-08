import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { sessionLabel } from '../data/seed'

// Pecs/Épaules/Triceps is the longest label, so it goes to the top vertex
// (the only spot with enough width to stay on one line); Jambes / Abdos and
// Biceps / Dos take the two lower vertices.
const ORDER = ['Pecs / Épaules / Triceps', 'Jambes', 'Biceps / Dos / Abdos']
const FONT_SIZE = 14
const EDGE = 2

let measureContext
function textWidth(text) {
  measureContext ??= document.createElement('canvas').getContext('2d')
  measureContext.font = `${FONT_SIZE}px ${getComputedStyle(document.body).fontFamily}`
  return measureContext.measureText(text).width
}

// The two lower labels sit centered under their vertex instead of beside it,
// and slide inwards on narrow screens, so they never run past the card edge.
function AngleTick({ x, y, cx, cy, payload }) {
  const below = y > cy
  const half = textWidth(String(payload.value)) / 2 + EDGE
  const left = below ? Math.min(Math.max(x, half), 2 * cx - half) : x
  return (
    <text x={left} y={below ? y + 14 : y} textAnchor="middle" fontSize={FONT_SIZE} className="fill-slate-400">
      {payload.value}
    </text>
  )
}

export default function SessionsRadarChart({ counts }) {
  const byType = Object.fromEntries(counts.map(({ type, count }) => [type, count]))
  const data = ORDER.map((type) => {
    const count = byType[type] ?? 0
    return { type: `${sessionLabel(type)} ${count}`, count }
  })

  return (
    <div className="sessions-radar h-64 w-full text-accent">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="60%">
          <PolarGrid stroke="currentColor" className="text-slate-200 dark:text-neutral-700" />
          <PolarAngleAxis dataKey="type" tick={AngleTick} />
          <Radar
            dataKey="count"
            stroke="currentColor"
            strokeWidth={2}
            fill="currentColor"
            fillOpacity={0.3}
            dot={{ r: 3, fill: 'currentColor', strokeWidth: 0 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
