import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '@/components/sections/hero'
import { Marquee } from '@/components/sections/marquee'
import { ServicesShowcase } from '@/components/sections/services-showcase'
import { Samples } from '@/components/sections/samples'
import { ProcessSteps } from '@/components/sections/process-steps'
import { WaysToWork } from '@/components/sections/ways-to-work'
import { FaqList } from '@/components/sections/faq-list'
import { CtaBand } from '@/components/sections/cta-band'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { audiences, outcomeRows } from '@/lib/site'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />

      {/* ── Who I help ──────────────────────────────────────────── */}
      <section className="container-site section-space">
        <Reveal>
          <SectionHeading
            eyebrow="Who I help"
            title={
              <>
                Two audiences.{' '}
                <span className="font-serif italic font-normal text-coral">
                  One outcome.
                </span>
              </>
            }
            description="Different starting points, same goal: something people can buy, or a clear way to contact you. Choose the track that sounds like you."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {audiences.map((audience, index) => {
            const Icon = audience.icon
            return (
              <Reveal key={audience.id} delay={index * 0.1}>
                <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sand text-ink transition-colors group-hover:bg-ink group-hover:text-cream">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-serif text-4xl italic text-ink/15">
                      {audience.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
                    {audience.title}
                  </h3>
                  <p className="mt-2 font-serif text-lg italic leading-snug text-coral-ink">
                    {audience.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {audience.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-border pt-6 text-sm text-ink/75">
                    {audience.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={audience.href}
                    className="focus-ring group/link mt-7 inline-flex w-fit items-center gap-2 rounded text-sm font-medium text-ink underline-offset-4 hover:underline"
                  >
                    {audience.cta}
                    <ArrowUpRight className="h-4 w-4 text-coral transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ── The shift ───────────────────────────────────────────── */}
      <section className="border-y border-border/70 bg-sand/60">
        <div className="container-site grid gap-10 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="The shift"
              title={
                <>
                  From busy work to a{' '}
                  <span className="font-serif italic font-normal text-coral">
                    working system.
                  </span>
                </>
              }
              description="Most creators and small businesses do not need more activity. They need a shorter, clearer path between what they know and what someone pays for."
            />
          </Reveal>

          <div className="flex flex-col">
            {outcomeRows.map((row, index) => (
              <Reveal key={row.from} delay={index * 0.08}>
                <div className="flex flex-col gap-3 border-b border-ink/10 py-6 first:pt-0 last:border-b-0 sm:flex-row sm:items-center sm:gap-6">
                  <span className="flex-1 text-sm text-ink/55 line-through decoration-coral/50 decoration-2">
                    {row.from}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="h-5 w-5 shrink-0 rotate-90 text-coral sm:rotate-0"
                  />
                  <span className="flex-1 text-base font-medium text-ink sm:text-lg">
                    {row.to}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────────── */}
      <section className="container-site section-space">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What I build"
            title="Three things, done properly"
            description="Three pieces for creators, three for businesses. No bloated retainers and no services you did not ask for."
          />
        </Reveal>
        <div className="mt-10">
          <ServicesShowcase />
        </div>
      </section>

      {/* ── Samples ─────────────────────────────────────────────── */}
      <section className="border-y border-border/70 bg-sand/50">
        <div className="container-site section-space">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Samples"
                title={
                  <>
                    Products I've built, not just{' '}
                    <span className="font-serif italic font-normal text-coral">
                      talked about.
                    </span>
                  </>
                }
                description="These are live Notion templates I designed and published. Open them, click around, and judge the work for yourself."
              />
              <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-coral/25 bg-coral/5 px-4 py-2 text-xs font-medium text-coral-ink">
                <Sparkles className="h-3.5 w-3.5" />
                New studio · onboarding founding creators
              </span>
            </div>
          </Reveal>

          <div className="mt-10">
            <Samples />
          </div>
        </div>
      </section>

      {/* ── Process ─────────────────────────────────────────────── */}
      <section className="container-site section-space">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From a call to something you can sell"
            description="You always know what is happening, what it costs, and what comes next."
          />
        </Reveal>
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </section>

      {/* ── Ways to work together ───────────────────────────────── */}
      <section className="border-y border-border/70 bg-sand/50">
        <div className="container-site section-space">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Ways to work together"
              title="No upfront cost, or a plan built around you"
              description="Creators start for free and share the upside. Businesses get a clear scope and a quote after one call."
            />
          </Reveal>
          <div className="mt-12">
            <WaysToWork />
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <section className="container-site section-space">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Questions"
              title="The things people ask first"
              description="If yours is not here, send it over — I would rather answer honestly than guess."
            />
            <Link
              to="/contact"
              className="focus-ring mt-6 inline-flex items-center gap-2 rounded text-sm font-medium text-coral-ink underline-offset-4 hover:underline"
            >
              Ask me anything
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqList />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Start here"
        title="Let's build your first product"
        description="A 20-minute call is enough to work out whether there is a product worth building — and whether I am the right person to build it with you. If not, I will say so."
      />
    </>
  )
}
