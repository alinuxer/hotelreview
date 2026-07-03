import { Target } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { suitabilityTone } from '@/lib/hotels'
import { Section } from '@/components/detail/section'
import { cn } from '@/lib/utils'

export function SuitabilityBlock({ hotel }: { hotel: Hotel }) {
  const sorted = [...hotel.suitability].sort((a, b) => b.score - a.score)

  return (
    <Section icon={Target} title="여행 유형별 적합도 + 근거">
      <div className="grid gap-3 sm:grid-cols-2">
        {sorted.map((s) => (
          <div key={s.key} className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold">{s.label}</span>
              <span
                className={cn(
                  'rounded-full border px-2.5 py-0.5 font-mono text-sm font-bold',
                  suitabilityTone(s.score),
                )}
              >
                {s.score}
              </span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-score"
                style={{ width: `${s.score}%` }}
              />
            </div>
            <ul className="mt-3 space-y-1">
              {s.reasons.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
