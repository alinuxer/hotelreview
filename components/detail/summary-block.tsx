import { ListChecks, ThumbsDown, ThumbsUp } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { Section } from '@/components/detail/section'
import { cn } from '@/lib/utils'

export function SummaryBlock({ hotel }: { hotel: Hotel }) {
  return (
    <Section icon={ListChecks} title="3줄 요약">
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {hotel.summaryBullets.map((b) => {
          const isPro = b.type === 'pro'
          const Icon = isPro ? ThumbsUp : ThumbsDown
          return (
            <li
              key={b.text}
              className={cn(
                'flex items-start gap-2.5 rounded-xl border px-3.5 py-3',
                isPro
                  ? 'border-pro/25 bg-pro/5'
                  : 'border-con/25 bg-con/5',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full',
                  isPro ? 'bg-pro/15 text-pro' : 'bg-con/15 text-con',
                )}
              >
                <Icon className="size-3.5" aria-hidden />
              </span>
              <span className="text-sm font-medium leading-relaxed">{b.text}</span>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
