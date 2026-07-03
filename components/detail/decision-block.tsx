import { ShieldCheck } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { suitabilityTone } from '@/lib/hotels'
import { cn } from '@/lib/utils'

function ScoreDial({ score }: { score: number }) {
  const pct = Math.min(Math.max(score / 10, 0), 1)
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const dash = circumference * pct

  return (
    <div className="relative flex size-32 shrink-0 items-center justify-center">
      <svg className="size-32 -rotate-90" viewBox="0 0 120 120" aria-hidden>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="10"
          className="stroke-muted"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          className="stroke-score transition-all"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-3xl font-extrabold leading-none text-score">
          {score.toFixed(1)}
        </span>
        <span className="text-[0.65rem] text-muted-foreground">/ 10</span>
      </div>
    </div>
  )
}

export function DecisionBlock({ hotel }: { hotel: Hotel }) {
  const sorted = [...hotel.suitability].sort((a, b) => b.score - a.score)

  return (
    <section
      aria-label="AI 의사결정 요약"
      className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-5">
          <ScoreDial score={hotel.stayScore} />
          <div className="space-y-2">
            <p className="text-sm font-bold tracking-tight text-muted-foreground">
              StayScore<sup className="text-[0.7em]">™</sup>
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-pro/30 bg-pro/10 px-3 py-1 text-xs font-semibold text-pro">
              <ShieldCheck className="size-3.5" aria-hidden />
              AI Confidence {hotel.confidenceScore}%
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {hotel.totalReviews.toLocaleString()}건 분석 · 최근 {hotel.analyzedDays}일
            </p>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3">
          {sorted.map((s) => (
            <div
              key={s.key}
              className={cn(
                'rounded-xl border px-3 py-2 text-center',
                suitabilityTone(s.score),
              )}
            >
              <p className="text-[0.7rem] font-medium opacity-80">{s.label}</p>
              <p className="font-mono text-lg font-bold leading-tight">{s.score}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
