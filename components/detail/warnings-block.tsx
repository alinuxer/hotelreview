import { AlertTriangle, TriangleAlert } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { FeedbackButtons } from '@/components/feedback-buttons'

export function WarningsBlock({ hotel }: { hotel: Hotel }) {
  return (
    <section
      aria-label="예약 전 꼭 알아야 할 점"
      className="rounded-2xl border border-warning/40 bg-warning-surface p-5"
    >
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold tracking-tight text-warning-foreground">
        <TriangleAlert className="size-5" aria-hidden />
        예약 전 꼭 알아야 할 점
      </h2>
      <ul className="space-y-2.5">
        {hotel.warnings.map((w) => (
          <li
            key={w.text}
            className="flex items-start gap-2.5 rounded-xl border border-warning/30 bg-background/70 px-3.5 py-2.5"
          >
            <AlertTriangle
              className="mt-0.5 size-4 shrink-0 text-warning"
              aria-hidden
            />
            <p className="text-sm leading-relaxed">
              <span className="font-medium text-foreground">{w.text}</span>{' '}
              <span className="text-xs text-muted-foreground">
                (언급 {w.mentions}건)
              </span>
            </p>
          </li>
        ))}
      </ul>
      <FeedbackButtons />
    </section>
  )
}
