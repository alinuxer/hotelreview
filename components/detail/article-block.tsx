'use client'

import { useState } from 'react'
import { ChevronDown, Newspaper } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { cn } from '@/lib/utils'

export function ArticleBlock({ hotel }: { hotel: Hotel }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="scroll-mt-20">
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-muted/50"
        >
          <span className="flex items-center gap-2 font-bold tracking-tight">
            <Newspaper className="size-5 text-primary" aria-hidden />
            AI 분석 리포트 전문
          </span>
          <ChevronDown
            className={cn(
              'size-4 shrink-0 text-muted-foreground transition-transform',
              open && 'rotate-180',
            )}
            aria-hidden
          />
        </button>
        {open && (
          <div className="border-t border-border px-4 py-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {hotel.article}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
