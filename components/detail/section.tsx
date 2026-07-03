import type { LucideIcon } from 'lucide-react'

export function Section({
  icon: Icon,
  title,
  children,
  id,
}: {
  icon: LucideIcon
  title: string
  children: React.ReactNode
  id?: string
}) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold tracking-tight">
        <Icon className="size-5 text-primary" aria-hidden />
        {title}
      </h2>
      {children}
    </section>
  )
}
