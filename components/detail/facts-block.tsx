import { ClipboardList } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { Section } from '@/components/detail/section'
import { FeedbackButtons } from '@/components/feedback-buttons'

export function FactsBlock({ hotel }: { hotel: Hotel }) {
  return (
    <Section icon={ClipboardList} title="AI 추출 팩트">
      <div className="rounded-2xl border border-border bg-card p-4">
        <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {hotel.facts.map((f) => (
            <div
              key={f.label}
              className="flex items-baseline justify-between gap-3 border-b border-border/60 py-2.5 last:border-0"
            >
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd className="text-right">
                <span className="font-mono text-sm font-bold text-foreground">
                  {f.value}
                </span>
                {f.note && (
                  <span className="ml-2 text-xs text-muted-foreground">{f.note}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <FeedbackButtons />
      </div>
    </Section>
  )
}
