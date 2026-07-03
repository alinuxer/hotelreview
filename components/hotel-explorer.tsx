'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import type { Hotel, SuitabilityKey } from '@/lib/hotels'
import { HotelCard } from '@/components/hotel-card'
import { cn } from '@/lib/utils'

type FilterKey = SuitabilityKey | 'all'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'family', label: '가족여행' },
  { key: 'couple', label: '커플여행' },
  { key: 'business', label: '출장' },
  { key: 'luxury', label: '럭셔리' },
  { key: 'budget', label: '가성비' },
  { key: 'accessibility', label: '접근성' },
]

export function HotelExplorer({ hotels }: { hotels: Hotel[] }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FilterKey>('all')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = hotels.filter((h) => {
      if (!q) return true
      return (
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.country.toLowerCase().includes(q) ||
        h.area.toLowerCase().includes(q)
      )
    })

    const scoreFor = (h: Hotel) =>
      filter === 'all'
        ? h.stayScore * 10
        : h.suitability.find((s) => s.key === filter)?.score ?? 0

    return [...filtered].sort((a, b) => scoreFor(b) - scoreFor(a))
  }, [hotels, query, filter])

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="도시 또는 호텔 이름으로 검색 (예: 부산, 디즈니)"
            aria-label="호텔 검색"
            className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-muted-foreground">
            여행 유형으로 재정렬
          </span>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
                filter === f.key
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        {results.length}개 호텔
        {filter !== 'all' && (
          <span>
            {' '}· <span className="font-medium text-foreground">
              {FILTERS.find((f) => f.key === filter)?.label}
            </span>{' '}
            적합도순 정렬
          </span>
        )}
      </p>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          검색 결과가 없습니다. 다른 키워드로 시도해 보세요.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} highlightKey={filter} />
          ))}
        </div>
      )}
    </div>
  )
}
