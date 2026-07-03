// Mock data modeling the AI Hotel Decision Engine schema (analysis_results,
// review_timeline, articles). USD-only currency for this build.

export type SummaryBullet = { type: 'pro' | 'con'; text: string }

export type WarningBlock = { text: string; mentions: number }

export type Fact = {
  label: string
  value: string
  note?: string
}

export type SuitabilityKey =
  | 'family'
  | 'couple'
  | 'business'
  | 'luxury'
  | 'budget'
  | 'accessibility'

export type Suitability = {
  key: SuitabilityKey
  label: string
  score: number
  reasons: string[]
}

export type CategoryScore = {
  label: string
  score: number // 0-10
  contribution: string // e.g. "+0.8"
  reason: string
}

export type TimelinePoint = {
  yearMonth: string
  avgRating: number
  reviewCount: number
  notableEvent?: string
}

export type ConfidenceDetail = {
  reviewCount: number
  recency: number
  platformDiversity: number
  ratingVariance: number
}

export type BookingLink = {
  provider: string
  price: number // USD
}

export type Hotel = {
  id: string
  name: string
  city: string
  country: string
  area: string
  image: string
  starRating: number
  stayScore: number // 0-10
  confidenceScore: number // 0-100
  confidenceDetail: ConfidenceDetail
  totalReviews: number
  analyzedDays: number // analysis window in days
  lastUpdated: string
  highQualityRatio: number
  headline: string
  summaryBullets: SummaryBullet[]
  warnings: WarningBlock[]
  facts: Fact[]
  categoryScores: CategoryScore[]
  suitability: Suitability[]
  timeline: TimelinePoint[]
  changeExplanation: string
  article: string
  bookingLinks: BookingLink[]
  tags: string[]
}

const SUIT_LABELS: Record<SuitabilityKey, string> = {
  family: '가족여행',
  couple: '커플여행',
  business: '출장',
  luxury: '럭셔리',
  budget: '가성비',
  accessibility: '접근성',
}

function suit(
  entries: Partial<Record<SuitabilityKey, { score: number; reasons: string[] }>>,
): Suitability[] {
  return (Object.keys(entries) as SuitabilityKey[]).map((key) => ({
    key,
    label: SUIT_LABELS[key],
    score: entries[key]!.score,
    reasons: entries[key]!.reasons,
  }))
}

export const hotels: Hotel[] = [
  {
    id: 'hilton-anaheim',
    name: '힐튼 애너하임',
    city: '애너하임',
    country: '미국',
    area: '디즈니랜드 리조트 인근',
    image: '/images/hotels/hilton-anaheim.png',
    starRating: 4,
    stayScore: 9.1,
    confidenceScore: 94,
    confidenceDetail: {
      reviewCount: 95,
      recency: 88,
      platformDiversity: 72,
      ratingVariance: 91,
    },
    totalReviews: 12483,
    analyzedDays: 90,
    lastUpdated: '2026-06-21',
    highQualityRatio: 81,
    headline: '디즈니 가족여행 최적이나 노후 객실·주차비 부담',
    summaryBullets: [
      { type: 'pro', text: '디즈니까지 도보 15분, 가족 만족도 96%' },
      { type: 'pro', text: '직원 친절도 4.6점, 서비스 상위 5%' },
      { type: 'con', text: '객실 노후 지적 134건, 시설 개선 필요' },
      { type: 'con', text: '주차비+리조트피 합산 $85/day' },
    ],
    warnings: [
      { text: '주차비 하루 $45 별도', mentions: 89 },
      { text: '리조트피 $40/day 자동 청구', mentions: 45 },
      { text: '엘리베이터 대기 5~10분', mentions: 67 },
      { text: '방음 취약 — 커플·출장 주의', mentions: 78 },
    ],
    facts: [
      { label: '주차비', value: '$45 / day', note: '언급 89건' },
      { label: '리조트피', value: '$40 / day', note: '언급 45건' },
      { label: '조식', value: '$28 / 인', note: '언급 67건' },
      { label: '디즈니랜드', value: '도보 15분', note: '언급 201건' },
      { label: '객실 크기', value: '약 350 sqft', note: '언급 23건' },
      { label: 'Wi-Fi', value: '평균 빠름', note: '언급 92건' },
    ],
    categoryScores: [
      { label: '청결도', score: 9.2, contribution: '+0.8', reason: '청결 키워드 긍정 언급 145건' },
      { label: '서비스', score: 9.0, contribution: '+0.6', reason: '직원 친절도 4.6점, 상위 5%' },
      { label: '위치', score: 9.4, contribution: '+0.5', reason: '디즈니 도보 15분 언급 201건' },
      { label: '가격', score: 6.4, contribution: '-0.5', reason: '주차비·리조트피 불만 134건' },
      { label: '조식', score: 7.1, contribution: '+0.2', reason: '새 조식 메뉴 만족 언급 증가' },
      { label: '최근 트렌드', score: 8.6, contribution: '+0.2', reason: '최근 3개월 평점 상승세' },
    ],
    suitability: suit({
      family: {
        score: 96,
        reasons: ['수영장 언급 143건', '패밀리룸 언급 89건', '디즈니 도보 언급 201건'],
      },
      couple: {
        score: 83,
        reasons: ['루프탑 바 긍정 언급 51건', '방음 불량 불만 78건'],
      },
      business: {
        score: 78,
        reasons: ['빠른 Wi-Fi 긍정 언급 92건', '조용한 로비 언급 44건'],
      },
      luxury: {
        score: 45,
        reasons: ['객실 노후 지적 134건', '시설 업그레이드 요청 다수'],
      },
      budget: {
        score: 72,
        reasons: ['기본 요금 합리적 언급 64건', '주차비·조식 추가요금 불만 156건'],
      },
      accessibility: {
        score: 83,
        reasons: ['엘리베이터 접근 긍정 55건', '휠체어 편의시설 언급 31건'],
      },
    }),
    timeline: [
      { yearMonth: '2024-06', avgRating: 4.0, reviewCount: 2840 },
      { yearMonth: '2024-12', avgRating: 3.9, reviewCount: 3110 },
      { yearMonth: '2025-03', avgRating: 4.0, reviewCount: 3260, notableEvent: '리노베이션 완료' },
      { yearMonth: '2025-09', avgRating: 4.2, reviewCount: 3480 },
      { yearMonth: '2026-06', avgRating: 4.4, reviewCount: 3790, notableEvent: '새 조식 메뉴 도입' },
    ],
    changeExplanation:
      '2025년 3월 리노베이션 완료 이후 청결도 관련 긍정 언급이 43% 증가하며 전체 평점이 4.0에서 4.4로 반등했다. 반면 같은 시기 주차비·리조트피 인상으로 가격 만족도는 0.3점 하락했다.',
    article:
      '힐튼 애너하임은 디즈니랜드 리조트 도보 15분 거리에 위치해 가족 단위 여행객에게 특히 높은 평가를 받는다. AI 분석 결과 청결도(9.2)와 서비스(9.0) 항목이 상위 5%에 들었으며, 2025년 리노베이션 이후 청결 관련 긍정 언급이 43% 증가했다. 다만 주차비 $45/day와 리조트피 $40/day가 별도로 청구되어 실질 숙박 비용이 상승하며, 객실 노후에 대한 지적이 134건 확인됐다. 커플·출장 여행객은 방음 문제(언급 78건)를 함께 고려하는 것이 좋다. 이 리포트는 AI가 12,483건의 리뷰를 분석했습니다.',
    bookingLinks: [
      { provider: 'Booking.com', price: 219 },
      { provider: 'Expedia', price: 224 },
      { provider: 'Hotels.com', price: 229 },
    ],
    tags: ['가족여행', '디즈니 인근', '수영장'],
  },
  {
    id: 'grand-marina-busan',
    name: '그랜드 마리나 부산',
    city: '부산',
    country: '대한민국',
    area: '해운대 해변 1분',
    image: '/images/hotels/grand-marina-busan.png',
    starRating: 5,
    stayScore: 9.4,
    confidenceScore: 91,
    confidenceDetail: {
      reviewCount: 92,
      recency: 90,
      platformDiversity: 80,
      ratingVariance: 88,
    },
    totalReviews: 8742,
    analyzedDays: 90,
    lastUpdated: '2026-06-19',
    highQualityRatio: 84,
    headline: '오션뷰·서비스 최상, 성수기 소음만 주의하면 완벽',
    summaryBullets: [
      { type: 'pro', text: '오션뷰 만족도 97%, 해변 도보 1분' },
      { type: 'pro', text: '스파·인피니티풀 긍정 언급 168건' },
      { type: 'con', text: '성수기 주변 소음 불만 54건' },
      { type: 'con', text: '발레파킹 대기 길다는 지적 38건' },
    ],
    warnings: [
      { text: '성수기 주말 해변가 소음 — 저층 객실 주의', mentions: 54 },
      { text: '발레파킹 대기 15분 이상', mentions: 38 },
      { text: '조식 뷔페 피크 시간 혼잡', mentions: 33 },
    ],
    facts: [
      { label: '발레파킹', value: '$25 / day', note: '언급 41건' },
      { label: '조식', value: '$32 / 인', note: '언급 58건' },
      { label: '해운대 해변', value: '도보 1분', note: '언급 220건' },
      { label: '객실 크기', value: '약 430 sqft', note: '언급 47건' },
      { label: '인피니티풀', value: '연중 온수', note: '언급 168건' },
    ],
    categoryScores: [
      { label: '청결도', score: 9.5, contribution: '+0.9', reason: '청결 긍정 언급 188건' },
      { label: '서비스', score: 9.6, contribution: '+0.9', reason: '컨시어지 만족 4.8점' },
      { label: '위치', score: 9.7, contribution: '+0.6', reason: '해변 도보 1분 언급 220건' },
      { label: '가격', score: 7.0, contribution: '-0.3', reason: '성수기 요금 부담 언급 62건' },
      { label: '조식', score: 8.4, contribution: '+0.3', reason: '뷔페 다양성 긍정 언급' },
      { label: '최근 트렌드', score: 9.0, contribution: '+0.3', reason: '리뷰 평점 상승 유지' },
    ],
    suitability: suit({
      couple: { score: 95, reasons: ['오션뷰 로맨틱 언급 142건', '스파 패키지 만족 88건'] },
      luxury: { score: 92, reasons: ['스위트 만족도 4.8점', '컨시어지 칭찬 96건'] },
      family: { score: 84, reasons: ['키즈풀 언급 61건', '패밀리 스위트 만족 44건'] },
      business: { score: 80, reasons: ['컨퍼런스룸 언급 37건', '빠른 Wi-Fi 긍정 71건'] },
      budget: { score: 52, reasons: ['성수기 요금 부담 언급 62건'] },
      accessibility: { score: 86, reasons: ['전 층 무장애 동선 언급 29건'] },
    }),
    timeline: [
      { yearMonth: '2024-06', avgRating: 4.4, reviewCount: 1980 },
      { yearMonth: '2024-12', avgRating: 4.5, reviewCount: 2210 },
      { yearMonth: '2025-06', avgRating: 4.6, reviewCount: 2440, notableEvent: '스파 리뉴얼' },
      { yearMonth: '2026-06', avgRating: 4.7, reviewCount: 2620 },
    ],
    changeExplanation:
      '2025년 스파 리뉴얼 이후 웰니스 관련 긍정 언급이 31% 증가했고, 컨시어지 서비스 만족도가 4.6에서 4.8로 상승했다. 성수기 소음 불만은 저층 객실에 집중되어 전체 평점에는 제한적인 영향을 미쳤다.',
    article:
      '그랜드 마리나 부산은 해운대 해변 도보 1분 거리의 5성급 호텔로, 오션뷰 객실 만족도가 97%에 달한다. AI 분석에서 서비스(9.6)와 위치(9.7)가 최상위로 평가됐으며, 2025년 스파 리뉴얼 이후 웰니스 관련 긍정 언급이 31% 늘었다. 다만 성수기 주말 해변가 소음(언급 54건)과 발레파킹 대기(38건)는 사전에 고려할 필요가 있다. 이 리포트는 AI가 8,742건의 리뷰를 분석했습니다.',
    bookingLinks: [
      { provider: 'Booking.com', price: 268 },
      { provider: 'Agoda', price: 259 },
      { provider: 'Hotels.com', price: 275 },
    ],
    tags: ['오션뷰', '커플여행', '스파'],
  },
  {
    id: 'sakura-garden-kyoto',
    name: '사쿠라 가든 교토',
    city: '교토',
    country: '일본',
    area: '기온 거리 도보 5분',
    image: '/images/hotels/sakura-garden-kyoto.png',
    starRating: 4,
    stayScore: 8.7,
    confidenceScore: 89,
    confidenceDetail: {
      reviewCount: 90,
      recency: 84,
      platformDiversity: 76,
      ratingVariance: 90,
    },
    totalReviews: 6310,
    analyzedDays: 90,
    lastUpdated: '2026-06-15',
    highQualityRatio: 79,
    headline: '전통 정원·위치는 일품, 객실 크기는 호불호',
    summaryBullets: [
      { type: 'pro', text: '기온 거리 도보 5분, 위치 만족 94%' },
      { type: 'pro', text: '료칸식 정원·온천 긍정 언급 121건' },
      { type: 'con', text: '객실 협소 지적 72건' },
      { type: 'con', text: '엘리베이터 1대로 대기 발생' },
    ],
    warnings: [
      { text: '객실 협소 — 캐리어 2개 이상 주의', mentions: 72 },
      { text: '엘리베이터 1대, 체크인 시간대 대기', mentions: 49 },
      { text: '온천 입장료 별도 $15', mentions: 31 },
    ],
    facts: [
      { label: '온천 입장료', value: '$15 / 회', note: '언급 31건' },
      { label: '조식', value: '$22 / 인', note: '언급 44건' },
      { label: '기온 거리', value: '도보 5분', note: '언급 138건' },
      { label: '객실 크기', value: '약 240 sqft', note: '언급 72건' },
    ],
    categoryScores: [
      { label: '청결도', score: 9.0, contribution: '+0.7', reason: '청결 긍정 언급 112건' },
      { label: '서비스', score: 8.8, contribution: '+0.5', reason: '오모테나시 칭찬 84건' },
      { label: '위치', score: 9.3, contribution: '+0.6', reason: '기온 도보 5분 언급 138건' },
      { label: '가격', score: 7.6, contribution: '-0.1', reason: '가성비 긍정 언급 다수' },
      { label: '조식', score: 8.0, contribution: '+0.2', reason: '일식 조식 만족 언급' },
      { label: '최근 트렌드', score: 8.3, contribution: '+0.1', reason: '평점 안정적 유지' },
    ],
    suitability: suit({
      couple: { score: 90, reasons: ['전통 정원 분위기 언급 121건', '온천 만족 67건'] },
      family: { score: 70, reasons: ['객실 협소 지적 72건', '키즈 메뉴 부족 언급 18건'] },
      luxury: { score: 74, reasons: ['료칸 감성 긍정 언급', '시설 현대화 요청 일부'] },
      business: { score: 68, reasons: ['Wi-Fi 양호 언급 41건', '업무 공간 협소 지적 22건'] },
      budget: { score: 78, reasons: ['위치 대비 합리적 요금 언급 55건'] },
      accessibility: { score: 64, reasons: ['엘리베이터 1대 대기 지적 49건'] },
    }),
    timeline: [
      { yearMonth: '2024-06', avgRating: 4.2, reviewCount: 1410 },
      { yearMonth: '2025-03', avgRating: 4.3, reviewCount: 1620, notableEvent: '정원 재정비' },
      { yearMonth: '2026-06', avgRating: 4.35, reviewCount: 1880 },
    ],
    changeExplanation:
      '2025년 정원 재정비 이후 분위기 관련 긍정 언급이 22% 증가했다. 객실 크기에 대한 지적은 꾸준히 유지되어 가족 단위 여행객 평점이 상대적으로 낮게 형성됐다.',
    article:
      '사쿠라 가든 교토는 기온 거리 도보 5분 거리의 료칸식 호텔로, 위치 만족도가 94%에 달한다. 전통 정원과 온천에 대한 긍정 언급이 121건으로 커플 여행객에게 특히 적합하다. 다만 약 240 sqft의 협소한 객실(언급 72건)과 1대뿐인 엘리베이터 대기(49건)는 가족 단위 여행 시 고려가 필요하다. 이 리포트는 AI가 6,310건의 리뷰를 분석했습니다.',
    bookingLinks: [
      { provider: 'Booking.com', price: 184 },
      { provider: 'Agoda', price: 179 },
      { provider: 'Expedia', price: 189 },
    ],
    tags: ['전통', '커플여행', '온천'],
  },
  {
    id: 'metro-loft-newyork',
    name: '메트로 로프트 뉴욕',
    city: '뉴욕',
    country: '미국',
    area: '미드타운 맨해튼',
    image: '/images/hotels/metro-loft-newyork.png',
    starRating: 4,
    stayScore: 8.2,
    confidenceScore: 87,
    confidenceDetail: {
      reviewCount: 88,
      recency: 86,
      platformDiversity: 78,
      ratingVariance: 82,
    },
    totalReviews: 10920,
    analyzedDays: 90,
    lastUpdated: '2026-06-20',
    highQualityRatio: 76,
    headline: '교통·업무 최적, 도심 소음과 좁은 객실은 감수',
    summaryBullets: [
      { type: 'pro', text: '지하철 2개 노선 도보 3분' },
      { type: 'pro', text: '비즈니스 라운지 만족 언급 97건' },
      { type: 'con', text: '도심 소음 불만 102건' },
      { type: 'con', text: '리조트피 성격 시설료 $35/day' },
    ],
    warnings: [
      { text: '도심 소음 — 고층 객실 권장', mentions: 102 },
      { text: '시설료(Facility fee) $35/day 자동 청구', mentions: 64 },
      { text: '체크인 줄 대기 길다는 지적', mentions: 41 },
    ],
    facts: [
      { label: '시설료', value: '$35 / day', note: '언급 64건' },
      { label: '조식', value: '$26 / 인', note: '언급 39건' },
      { label: '지하철역', value: '도보 3분', note: '언급 156건' },
      { label: '객실 크기', value: '약 270 sqft', note: '언급 58건' },
    ],
    categoryScores: [
      { label: '청결도', score: 8.6, contribution: '+0.5', reason: '청결 긍정 언급 96건' },
      { label: '서비스', score: 8.4, contribution: '+0.4', reason: '프런트 응대 만족 71건' },
      { label: '위치', score: 9.5, contribution: '+0.7', reason: '지하철 도보 3분 언급 156건' },
      { label: '가격', score: 6.8, contribution: '-0.4', reason: '시설료·도심 요금 부담 언급 88건' },
      { label: '조식', score: 7.4, contribution: '+0.1', reason: '간편 조식 무난 언급' },
      { label: '최근 트렌드', score: 8.0, contribution: '+0.1', reason: '평점 소폭 상승' },
    ],
    suitability: suit({
      business: { score: 92, reasons: ['비즈니스 라운지 만족 97건', '지하철 접근 언급 156건'] },
      budget: { score: 74, reasons: ['도심 대비 합리적 기본요금 언급 63건', '시설료 불만 64건'] },
      couple: { score: 76, reasons: ['루프탑 바 긍정 언급 48건', '도심 소음 불만 102건'] },
      family: { score: 62, reasons: ['객실 협소 지적 58건', '키즈 시설 부족'] },
      luxury: { score: 58, reasons: ['디자인 호텔 감성 긍정', '시설 노후 일부 지적'] },
      accessibility: { score: 80, reasons: ['엘리베이터 다수 언급 34건'] },
    }),
    timeline: [
      { yearMonth: '2024-06', avgRating: 3.9, reviewCount: 2510 },
      { yearMonth: '2025-06', avgRating: 4.0, reviewCount: 2980, notableEvent: '로비 리뉴얼' },
      { yearMonth: '2026-06', avgRating: 4.1, reviewCount: 3420 },
    ],
    changeExplanation:
      '2025년 로비 리뉴얼 이후 첫인상 관련 긍정 언급이 18% 증가했다. 도심 소음 불만은 저·중층 객실에 집중되어 고층 배정 시 만족도가 크게 상승하는 패턴이 관찰됐다.',
    article:
      '메트로 로프트 뉴욕은 미드타운 맨해튼에 위치해 지하철 2개 노선을 도보 3분에 이용할 수 있는 비즈니스 친화 호텔이다. 비즈니스 라운지 만족 언급이 97건으로 출장 여행객에게 특히 적합하다. 다만 도심 소음(언급 102건)과 시설료 $35/day(64건)는 사전 확인이 필요하며, 소음에 민감하다면 고층 객실을 권장한다. 이 리포트는 AI가 10,920건의 리뷰를 분석했습니다.',
    bookingLinks: [
      { provider: 'Booking.com', price: 312 },
      { provider: 'Expedia', price: 305 },
      { provider: 'Hotels.com', price: 318 },
    ],
    tags: ['출장', '교통 편리', '도심'],
  },
]

export function getHotel(id: string): Hotel | undefined {
  return hotels.find((h) => h.id === id)
}

export function getSimilarHotels(id: string, limit = 3): Hotel[] {
  return hotels.filter((h) => h.id !== id).slice(0, limit)
}

export function scoreColorClass(score: number): string {
  if (score >= 9) return 'text-pro'
  if (score >= 7.5) return 'text-score'
  if (score >= 6) return 'text-warning-foreground'
  return 'text-con'
}

export function suitabilityTone(score: number): string {
  if (score >= 85) return 'bg-pro/15 text-pro border-pro/30'
  if (score >= 70) return 'bg-score/10 text-score border-score/25'
  if (score >= 55) return 'bg-warning-surface text-warning-foreground border-warning/30'
  return 'bg-con/10 text-con border-con/25'
}
