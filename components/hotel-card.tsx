import Link from 'next/link'
import { MapPin, Star } from 'lucide-react'
import type { Hotel, SuitabilityKey } from '@/lib/hotels'
import { cn } from '@/lib/utils'

function topSuitability(hotel: Hotel) {
  return [...hotel.suitability].sort((a, b) => b.score - a.score)[0]
}

export function HotelCard({
  hotel,
  highlightKey,
}: {
  hotel: Hotel
  highlightKey?: SuitabilityKey | 'all'
}) {
  const best =
    highlightKey && highlightKey !== 'all'
      ? hotel.suitability.find((s) => s.key === highlightKey) ?? topSuitability(hotel)
      : topSuitability(hotel)
  const lowestPrice = Math.min(...hotel.bookingLinks.map((b) => b.price))

  return (
    <Link
      href={`/hotel/${hotel.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-foreground/5"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hotel.image || '/placeholder.svg'}
          alt={`${hotel.name} 외관`}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute right-3 top-3 flex flex-col items-center rounded-xl bg-background/95 px-3 py-1.5 text-center shadow-sm backdrop-blur">
          <span className="font-mono text-lg font-extrabold leading-none text-score">
            {hotel.stayScore.toFixed(1)}
          </span>
          <span className="mt-0.5 text-[0.6rem] font-bold tracking-tight text-muted-foreground">
            StayScore™
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-warning">
            {Array.from({ length: hotel.starRating }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-current" aria-hidden />
            ))}
            <span className="sr-only">{hotel.starRating}성급</span>
          </div>
          <h3 className="text-base font-bold leading-tight text-balance">{hotel.name}</h3>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3" aria-hidden />
            {hotel.city} · {hotel.area}
          </p>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {hotel.headline}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full border border-pro/30 bg-pro/10 px-2.5 py-1 text-xs font-semibold text-pro',
            )}
          >
            {best.label} {best.score}점
          </span>
          <span className="text-sm">
            <span className="text-muted-foreground">최저가 </span>
            <span className="font-mono font-bold text-foreground">${lowestPrice}</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
