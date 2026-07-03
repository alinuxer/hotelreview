import { Hotel as HotelIcon } from 'lucide-react'
import type { Hotel } from '@/lib/hotels'
import { Section } from '@/components/detail/section'
import { HotelCard } from '@/components/hotel-card'

export function SimilarHotels({ hotels }: { hotels: Hotel[] }) {
  if (hotels.length === 0) return null
  return (
    <Section icon={HotelIcon} title="비슷한 호텔 비교">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {hotels.map((h) => (
          <HotelCard key={h.id} hotel={h} />
        ))}
      </div>
    </Section>
  )
}
