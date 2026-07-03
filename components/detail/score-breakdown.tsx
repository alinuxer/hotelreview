'use client'

import { useState } from 'react'
import { ChevronDown, Star } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { cn } from '@/lib/utils'

export function ScoreBreakdown({ hotel }: { hotel: Hotel }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="scroll-mt-20">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <Star className="size-5 text-primary" aria-hidden />
          카테고리별 점수
        </h2>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-muted"
        >
          Why this score?
          <ChevronDown
            className={cn('size-3.5 transition-transform', open && 'rotate-180')}
            aria-hidden
          />
        </button>
      </div>

      <div className="space-y-2.5 rounded-2xl border border-border bg-card p-4">
        {hotel.categoryScores.map((c) => {
          const positive = c.contribution.trim().startsWith('+')
          return (
            <div key={c.label}>
              <div className="flex items-center gap-3">
                <span className="w-20 shrink-0 text-sm text-muted-foreground">
                  {c.label}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-score"
                    style={{ width: `${(c.score / 10) * 100}%` }}
                  />
                </div>
                <span className="w-9 shrink-0 text-right font-mono text-sm font-bold">
                  {c.score.toFixed(1)}
                </span>
                <span
                  className={cn(
                    'w-12 shrink-0 text-right font-mono text-xs font-semibold',
                    positive ? 'text-pro' : 'text-con',
                  )}
                >
                  {c.contribution}
                </span>
              </div>
              {open && (
                <p className="ml-[5.75rem] mt-1 text-xs leading-relaxed text-muted-foreground">
                  {c.reason}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
