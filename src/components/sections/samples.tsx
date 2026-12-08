import { ArrowUpRight, Play } from 'lucide-react'
import { samples, youtubeChannel } from '@/lib/site'
import { Reveal } from '@/components/motion/reveal'

export function Samples() {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {samples.map((sample, index) => (
          <Reveal key={sample.title} delay={index * 0.06}>
            <a
              href={sample.href}
              target="_blank"
              rel="noreferrer"
              className="group card-lift flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-border bg-[radial-gradient(circle_at_25%_20%,#FFF1E9,transparent_60%),radial-gradient(circle_at_80%_85%,#E7F1EF,transparent_55%)]">
                <span
                  aria-hidden
                  className="absolute inset-x-6 top-4 h-px bg-ink/10"
                />
                <span className="font-serif text-6xl italic text-ink/55 transition-transform duration-500 group-hover:-translate-y-1">
                  {sample.word}
                </span>
                <span className="absolute right-4 top-4 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-ink/45">
                  notion.site
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[0.58rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {sample.kind}
                </span>
                <h3 className="mt-2 text-base font-semibold tracking-[-0.01em]">
                  {sample.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-coral-ink">
                  View live template
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <a
          href={youtubeChannel.href}
          target="_blank"
          rel="noreferrer"
          className="focus-ring group mt-5 flex flex-col gap-5 rounded-2xl border border-ink bg-ink p-6 text-cream transition-colors hover:border-coral/60 sm:flex-row sm:items-center sm:justify-between md:p-7"
        >
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-coral text-ink">
              <Play className="h-5 w-5 fill-current" />
            </span>
            <div>
              <p className="text-[0.6rem] font-medium uppercase tracking-[0.22em] text-cream/70">
                YouTube · {youtubeChannel.label}
              </p>
              <p className="mt-1.5 text-lg font-semibold tracking-[-0.02em]">
                {youtubeChannel.title}
              </p>
              <p className="mt-1 max-w-[54ch] text-sm leading-relaxed text-cream/65">
                {youtubeChannel.description}
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-coral">
            Watch
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </a>
      </Reveal>
    </div>
  )
}
