import { ArrowUpRight } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'

export function BookingBlock({ hotel }: { hotel: Hotel }) {
  const cheapest = Math.min(...hotel.bookingLinks.map((b) => b.price))

  return (
    <section
      aria-label="예약하러 가기"
      className="rounded-2xl border border-primary/30 bg-accent/40 p-5"
    >
      <h2 className="text-lg font-bold tracking-tight">예약하러 가기</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        1박 기준 최저가 비교 · 제휴 링크
      </p>
      <ul className="mt-4 space-y-2">
        {hotel.bookingLinks
          .slice()
          .sort((a, b) => a.price - b.price)
          .map((b) => (
            <li key={b.provider}>
              <a
                href="#"
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40 hover:bg-card"
              >
                <span className="flex items-center gap-2 text-sm font-medium">
                  {b.provider}
                  {b.price === cheapest && (
                    <span className="rounded-full bg-pro/15 px-2 py-0.5 text-[0.65rem] font-bold text-pro">
                      최저가
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="font-mono text-base font-bold">${b.price}</span>
                  <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                </span>
              </a>
            </li>
          ))}
      </ul>
    </section>
  )
}
