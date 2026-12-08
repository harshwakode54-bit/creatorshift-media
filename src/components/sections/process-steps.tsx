import { process } from '@/lib/site'
import { Reveal } from '@/components/motion/reveal'

export function ProcessSteps() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute left-0 right-0 top-7 hidden h-px bg-[linear-gradient(to_right,transparent,rgba(16,24,40,0.18),rgba(16,24,40,0.18),transparent)] lg:block"
      />
      <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {process.map((step, index) => {
          const Icon = step.icon
          return (
            <li key={step.step} className="relative">
              <Reveal delay={index * 0.08} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-cream text-ink transition-colors group-hover:border-coral group-hover:bg-coral group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-serif text-3xl italic text-ink/15">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
