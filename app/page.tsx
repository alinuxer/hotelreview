import { BadgeCheck, Brain, ShieldAlert } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { HotelExplorer } from '@/components/hotel-explorer'
import { hotels } from '@/lib/hotels'

const HOW_IT_WORKS = [
  {
    icon: Brain,
    title: 'AI가 리뷰를 분석',
    body: '수천 건의 리뷰를 분석해 단순 평균이 아닌 가중 StayScore™를 산출합니다.',
  },
  {
    icon: ShieldAlert,
    title: '예약 전 경고',
    body: '주차비·리조트피·소음 등 후기에서 반복 언급된 주의사항을 먼저 보여줍니다.',
  },
  {
    icon: BadgeCheck,
    title: '근거가 있는 점수',
    body: '모든 점수에 “왜 이 점수인가”와 언급 횟수 근거를 함께 제공합니다.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main>
        <section className="border-b border-border/70 bg-gradient-to-b from-accent/40 to-background">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">
                <span className="size-1.5 rounded-full bg-pro" aria-hidden />
                AI 호텔 의사결정 엔진
              </span>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl">
                별점은 그만. 이제{' '}
                <span className="text-score">
                  StayScore<sup className="text-[0.5em]">™</sup>
                </span>
                로 결정하세요.
              </h1>
              <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
                AI가 수천 건의 리뷰에서 객관적 팩트와 숨은 비용, 여행 유형별 적합도를 추출합니다.
                5초 안에 예약 여부를 판단하세요.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <HotelExplorer hotels={hotels} />
        </section>

        <section id="how" className="border-t border-border/70 bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight">작동 방식</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              우리는 “예약 추천도”가 아닌 근거와 신뢰도가 결합된 StayScore™를 제공합니다.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {HOW_IT_WORKS.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-bold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-muted-foreground sm:px-6">
          StayScore™는 공개 리뷰 데이터의 AI 분석 결과이며, 실제 예약 전 공식 정보를 확인하세요.
        </div>
      </footer>
    </div>
  )
}
