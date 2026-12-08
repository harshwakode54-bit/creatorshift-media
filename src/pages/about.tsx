import { ArrowUpRight, Minus, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '@/components/page-intro'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { CtaBand } from '@/components/sections/cta-band'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/brand/logo'
import { site, values } from '@/lib/site'

const atAGlance = [
  { label: 'Founded', value: 'December 2025' },
  { label: 'Focus', value: 'Creators under 100K and small businesses' },
  { label: 'Creator model', value: '70/30 revenue share · no upfront cost' },
  { label: 'Based', value: 'Remote — India and international' },
  { label: 'Hours', value: site.hours },
]

const notForYou = [
  'Creators who want guaranteed income without building anything.',
  'Businesses looking for the cheapest possible template.',
  'Anyone who wants a large agency with layers of account managers.',
]

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title={
          <>
            I'm Harsh. I help small creators{' '}
            <span className="font-serif italic font-normal text-coral">
              earn from what they know.
            </span>
          </>
        }
        description="CreatorShiftMedia is a one-person studio for creators under 100K followers and businesses that need a simple, working presence online. No big team, no handoffs — you work directly with me."
      >
        <Button
          asChild
          size="lg"
          className="h-12 rounded-full bg-coral px-6 text-base text-ink hover:bg-[#ff6d4c]"
        >
          <a href={site.bookingHref} target="_blank" rel="noreferrer">
            Book a free call
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </PageIntro>

      {/* ── Story + at a glance ─────────────────────────────────── */}
      <section className="container-site section-space">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-coral-ink">
              <span aria-hidden className="h-px w-6 bg-coral" />
              Why I started
            </span>
            <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
              A small audience is still an audience.
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                I'm Harsh, a student and the founder of CreatorShiftMedia, which
                I started in December 2025. Before this, I ran a small social
                media agency for roofers, which taught me what it really takes to
                get clients. Now I help creators with small audiences turn what
                they know into digital products they can sell, at no upfront cost
                to them.
              </p>
              <p>
                The idea is simple: you don't need a huge audience to earn from
                what you know. A few hundred people who trust you are enough, if
                the product is actually useful. That is the part I help with —
                choosing the right idea, building it, and making it easy to buy.
              </p>
              <p>
                The 70/30 model exists because I would rather earn with you than
                charge you before anything works. You keep 70% of every sale. I
                take 30% when a product sells, not before. If it does not sell,
                you have not lost money on me — only the time we both chose to
                spend.
              </p>
              <p>
                For businesses, the work is more straightforward: a simple
                professional website, a lead capture path that works, and
                optional profile cleanup. Remote, across India and
                internationally.
              </p>
            </div>

            <figure className="relative mt-10 rounded-2xl border border-border bg-card p-6 md:p-8">
              <Quote className="h-6 w-6 text-coral" />
              <blockquote className="mt-4 font-serif text-xl italic leading-snug text-ink md:text-2xl">
                “You don't need a huge audience to earn from what you know.”
              </blockquote>
              <figcaption className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Harsh · Founder, CreatorShiftMedia
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-ink/10 bg-ink p-6 text-cream md:p-8">
              <div className="flex items-center justify-between">
                <Logo inverted />
                <span className="text-[0.6rem] font-medium uppercase tracking-[0.22em] text-cream/65">
                  At a glance
                </span>
              </div>

              <dl className="mt-8 divide-y divide-cream/10">
                {atAGlance.map((entry) => (
                  <div key={entry.label} className="py-4 first:pt-0 last:pb-0">
                    <dt className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-cream/65">
                      {entry.label}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-snug text-cream/85">
                      {entry.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 rounded-xl bg-cream/5 p-4">
                <p className="text-xs leading-relaxed text-cream/65">
                  No lock-in, no secret sauce. Your product, audience, accounts
                  and customer list stay yours. If you ever want to take the work
                  in-house, I will hand over everything cleanly.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Values ──────────────────────────────────────────────── */}
      <section className="border-y border-border/70 bg-sand/50">
        <div className="container-site section-space">
          <Reveal>
            <SectionHeading
              eyebrow="Principles"
              title="The rules I work by"
              description="These are not poster slogans. They decide what I take on, how I scope it, and when I say no."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={index * 0.06}>
                  <article className="flex h-full gap-5 rounded-2xl border border-border bg-card p-6 md:p-7">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-ink">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold tracking-[-0.01em] md:text-lg">
                        {value.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {value.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Who it's not for ────────────────────────────────────── */}
      <section className="container-site section-space">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Honesty"
              title="Who this is not for"
              description="A good fit matters more than a signed contract. If any of these sound like you, I am probably not the right person."
            />
            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                If you are not sure, that is fine — the call exists to work this
                out. I would rather point you somewhere better than take on work
                I cannot do well.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="divide-y divide-border border-y border-border">
              {notForYou.map((item) => (
                <li key={item} className="flex items-start gap-4 py-5">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sand text-ink/60">
                    <Minus className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-ink/75 md:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-teal/20 bg-teal/5 p-6">
              <h3 className="text-base font-semibold">Who it is for</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Creators under 100K who are ready to package what they know, and
                businesses that want a simple site that works — from someone who
                answers directly and tells you the truth.
              </p>
              <Link
                to="/services"
                className="focus-ring mt-4 inline-flex items-center gap-2 rounded text-sm font-medium text-teal underline-offset-4 hover:underline"
              >
                See the two tracks
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with me"
        title="Let's make something worth selling"
        description="Whether you have a product idea, a business that needs a site, or just a nagging feeling that you should be earning from what you know — the first conversation is free."
      />
    </>
  )
}
