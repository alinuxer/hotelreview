import { Sparkles, TrendingUp } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { Section } from '@/components/detail/section'

export function TimelineBlock({ hotel }: { hotel: Hotel }) {
  const points = hotel.timeline
  const ratings = points.map((p) => p.avgRating)
  const min = Math.min(...ratings) - 0.2
  const max = Math.max(...ratings) + 0.2
  const range = Math.max(max - min, 0.1)

  // SVG line geometry
  const w = 100
  const h = 40
  const coords = points.map((p, i) => {
    const x = points.length === 1 ? 0 : (i / (points.length - 1)) * w
    const y = h - ((p.avgRating - min) / range) * h
    return { x, y }
  })
  const line = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ')
  const area = `${line} L ${w} ${h} L 0 ${h} Z`
  const first = ratings[0]
  const last = ratings[ratings.length - 1]
  const delta = +(last - first).toFixed(1)

  return (
    <Section icon={TrendingUp} title="평점 변화 + AI 설명">
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            <span className="font-mono font-bold text-foreground">{first.toFixed(1)}</span>
            {' → '}
            <span className="font-mono font-bold text-score">{last.toFixed(1)}</span>
          </p>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              delta >= 0 ? 'bg-pro/15 text-pro' : 'bg-con/10 text-con'
            }`}
          >
            <TrendingUp className="size-3.5" aria-hidden />
            {delta >= 0 ? `+${delta}` : delta}
          </span>
        </div>

        <div className="mt-4">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            preserveAspectRatio="none"
            className="h-24 w-full"
            aria-hidden
          >
            <path d={area} className="fill-score/10" />
            <path
              d={line}
              fill="none"
              className="stroke-score"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            {coords.map((c, i) => (
              <circle
                key={i}
                cx={c.x}
                cy={c.y}
                r="2"
                className="fill-background stroke-score"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="mt-2 flex justify-between text-[0.7rem] text-muted-foreground">
            {points.map((p) => (
              <span key={p.yearMonth}>{p.yearMonth}</span>
            ))}
          </div>
        </div>

        <ul className="mt-3 flex flex-wrap gap-2">
          {points
            .filter((p) => p.notableEvent)
            .map((p) => (
              <li
                key={p.yearMonth}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground"
              >
                <Sparkles className="size-3 text-primary" aria-hidden />
                {p.yearMonth} · {p.notableEvent}
              </li>
            ))}
        </ul>

        <p className="mt-4 rounded-xl bg-muted/60 p-3.5 text-sm leading-relaxed text-foreground">
          {hotel.changeExplanation}
        </p>
      </div>
    </Section>
  )
}
