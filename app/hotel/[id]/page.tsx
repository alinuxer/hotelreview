import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronLeft, Clock, MapPin, Star } from 'lucide-react'
import { getHotel, getSimilarHotels, hotels } from '@/lib/hotels'
import { SiteHeader } from '@/components/site-header'
import { DecisionBlock } from '@/components/detail/decision-block'
import { WarningsBlock } from '@/components/detail/warnings-block'
import { SummaryBlock } from '@/components/detail/summary-block'
import { FactsBlock } from '@/components/detail/facts-block'
import { TimelineBlock } from '@/components/detail/timeline-block'
import { ScoreBreakdown } from '@/components/detail/score-breakdown'
import { SuitabilityBlock } from '@/components/detail/suitability-block'
import { ArticleBlock } from '@/components/detail/article-block'
import { BookingBlock } from '@/components/detail/booking-block'
import { SimilarHotels } from '@/components/detail/similar-hotels'

export function generateStaticParams() {
  return hotels.map((h) => ({ id: h.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const hotel = getHotel(id)
  if (!hotel) return { title: '호텔을 찾을 수 없습니다 — StayScore™' }
  return {
    title: `${hotel.name} StayScore™ ${hotel.stayScore.toFixed(1)} — ${hotel.headline}`,
    description: `${hotel.name} (${hotel.city}) AI 분석: StayScore™ ${hotel.stayScore.toFixed(
      1,
    )}, ${hotel.totalReviews.toLocaleString()}건 리뷰 기반. ${hotel.headline}`,
  }
}

export default async function HotelPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const hotel = getHotel(id)
  if (!hotel) notFound()
  const similar = getSimilarHotels(id, 3)

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      {/* Hero */}
      <div className="relative h-56 w-full overflow-hidden bg-muted sm:h-72">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hotel.image || '/placeholder.svg'}
          alt={`${hotel.name} 외관`}
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-3xl px-4 pb-5 sm:px-6">
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-1 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-foreground backdrop-blur transition-colors hover:bg-background"
            >
              <ChevronLeft className="size-3.5" aria-hidden />
              탐색으로
            </Link>
            <div className="flex items-center gap-1 text-warning">
              {Array.from({ length: hotel.starRating }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" aria-hidden />
              ))}
              <span className="sr-only">{hotel.starRating}성급</span>
            </div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">
              {hotel.name}
            </h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" aria-hidden />
              {hotel.country} · {hotel.city} · {hotel.area}
            </p>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6">
        <DecisionBlock hotel={hotel} />
        <WarningsBlock hotel={hotel} />
        <SummaryBlock hotel={hotel} />
        <FactsBlock hotel={hotel} />
        <TimelineBlock hotel={hotel} />
        <ScoreBreakdown hotel={hotel} />
        <SuitabilityBlock hotel={hotel} />
        <ArticleBlock hotel={hotel} />
        <BookingBlock hotel={hotel} />
        <SimilarHotels hotels={similar} />

        <p className="flex items-center justify-center gap-1.5 border-t border-border pt-6 text-xs text-muted-foreground">
          <Clock className="size-3.5" aria-hidden />
          마지막 업데이트 {hotel.lastUpdated} · AI가 {hotel.totalReviews.toLocaleString()}건의
          리뷰를 분석했습니다.
        </p>
      </main>
    </div>
  )
}
