'use client'

import { useState } from 'react'
import { ThumbsDown, ThumbsUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FeedbackButtons({ label = '이 정보가 정확한가요?' }: { label?: string }) {
  const [vote, setVote] = useState<'up' | 'down' | null>(null)

  return (
    <div className="flex items-center justify-end gap-2 pt-1">
      {vote ? (
        <span className="text-xs text-muted-foreground">피드백 감사합니다.</span>
      ) : (
        <span className="text-xs text-muted-foreground">{label}</span>
      )}
      <button
        type="button"
        aria-label="정확함"
        aria-pressed={vote === 'up'}
        onClick={() => setVote('up')}
        className={cn(
          'inline-flex size-7 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted',
          vote === 'up' && 'border-pro/40 bg-pro/15 text-pro',
        )}
      >
        <ThumbsUp className="size-3.5" aria-hidden />
      </button>
      <button
        type="button"
        aria-label="부정확함"
        aria-pressed={vote === 'down'}
        onClick={() => setVote('down')}
        className={cn(
          'inline-flex size-7 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted',
          vote === 'down' && 'border-con/40 bg-con/10 text-con',
        )}
      >
        <ThumbsDown className="size-3.5" aria-hidden />
      </button>
    </div>
  )
}
