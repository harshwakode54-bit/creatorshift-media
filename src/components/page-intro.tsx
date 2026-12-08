import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion/reveal'

type PageIntroProps = {
  eyebrow: string
  title: ReactNode
  description: ReactNode
  children?: ReactNode
}

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/70 bg-[linear-gradient(to_bottom,#FBF7F2,#F7F1E8)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_70%_0%,#000,transparent_75%)] bg-[linear-gradient(to_right,rgba(16,24,40,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,24,40,0.05)_1px,transparent_1px)] bg-[size:5rem_5rem]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 -z-10 h-72 w-72 rounded-full bg-coral/10 blur-3xl"
      />

      <div className="container-site py-16 md:py-24">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-coral-ink">
              <span aria-hidden className="h-px w-6 bg-coral" />
              {eyebrow}
            </span>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {description}
            </p>
            {children && <div className="mt-8">{children}</div>}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
