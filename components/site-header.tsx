import Link from 'next/link'
import { Sparkles } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="size-4" aria-hidden />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            StayScore<sup className="text-[0.6em] font-bold">™</sup>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
          <Link
            href="/"
            className="rounded-md px-3 py-2 transition-colors hover:bg-muted hover:text-foreground"
          >
            호텔 탐색
          </Link>
          <Link
            href="/#how"
            className="hidden rounded-md px-3 py-2 transition-colors hover:bg-muted hover:text-foreground sm:block"
          >
            작동 방식
          </Link>
        </nav>
      </div>
    </header>
  )
}
