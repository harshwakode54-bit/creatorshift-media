import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '@/components/page-intro'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { ProcessSteps } from '@/components/sections/process-steps'
import { WaysToWork } from '@/components/sections/ways-to-work'
import { Samples } from '@/components/sections/samples'
import { FaqList } from '@/components/sections/faq-list'
import { CtaBand } from '@/components/sections/cta-band'
import { Button } from '@/components/ui/button'
import {
  businessServices,
  creatorServices,
  site,
  type Service,
} from '@/lib/site'

type TrackProps = {
  id: string
  number: string
  eyebrow: string
  title: string
  intro: string
  services: Service[]
  bullets: string[]
  ctaLabel: string
  ctaHref: string
  external?: boolean
  note?: string
}

function Track({
  id,
  number,
  eyebrow,
  title,
  intro,
  services,
  bullets,
  ctaLabel,
  ctaHref,
  external = false,
  note,
}: TrackProps) {
  const ctaClass =
    'focus-ring mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-cream transition-colors hover:bg-ink/90'

  return (
    <section id={id} className="container-site section-space scroll-mt-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="font-serif text-5xl italic text-ink/15">{number}</span>
            <p className="mt-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-coral-ink">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted-foreground md:text-base">
              {intro}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-ink/75">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  {bullet}
                </li>
              ))}
            </ul>

            {external ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noreferrer"
                className={ctaClass}
              >
                {ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <Link to={ctaHref} className={ctaClass}>
                {ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}

            {note && (
              <p className="mt-4 max-w-[42ch] text-xs leading-relaxed text-muted-foreground">
                {note}
              </p>
            )}
          </Reveal>
        </div>

        <div className="flex flex-col divide-y divide-border border-t border-border">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={index * 0.05}>
                <article className="group flex gap-5 py-6 md:gap-6">
                  <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-ink transition-colors group-hover:bg-coral group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-base font-semibold tracking-[-0.01em] md:text-lg">
                        {service.title}
                      </h3>
                      <span className="rounded-full border border-border px-2 py-0.5 text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                        {service.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title={
          <>
            A product to sell, or a site that{' '}
            <span className="font-serif italic font-normal text-coral">
              works.
            </span>
          </>
        }
        description="Two tracks, one principle: make it obvious what you offer and how someone takes the next step. For creators that means a product worth paying for. For businesses, a clear way to get in touch."
      >
        <div className="flex flex-wrap gap-3">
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
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 rounded-full border-ink/15 bg-white/60 px-6 text-base"
          >
            <a href="#creators">Jump to the tracks</a>
          </Button>
        </div>
      </PageIntro>

      <Track
        id="creators"
        number="01"
        eyebrow="Creator track"
        title="You have a small audience. Let's give it something to buy."
        intro="For creators under 100K followers who post consistently but have nothing to sell. We turn what you already know into a digital product, set up the selling side, and plan the launch — with no upfront cost."
        services={creatorServices}
        bullets={[
          'No upfront cost — paid only when products sell',
          'You keep 70%, CreatorShiftMedia keeps 30%',
          'Notion templates, trackers, PDF guides or ebooks',
          'Works with an audience under 100K',
        ]}
        ctaLabel="Apply as a founding creator"
        ctaHref="/contact#book"
        note="I am onboarding the first founding partner creators now, so early partners get the most hands-on attention."
      />

      <div className="border-y border-border/70 bg-sand/50">
        <Track
          id="businesses"
          number="02"
          eyebrow="Business track"
          title="You have a real business. Let's make it easy to contact."
          intro="For local and online businesses that need a clean, professional presence. A simple website, a working enquiry path, and booking that does not rely on DMs. Working remotely across India and internationally."
          services={businessServices}
          bullets={[
            'Simple, professional, mobile-first website',
            'Enquiry form, Calendly, call and WhatsApp',
            'Instagram profile setup available as an add-on',
            'Remote — India and international',
          ]}
          ctaLabel="Call or book a session to discuss plans"
          ctaHref={site.bookingHref}
          external
          note="Plans and pricing are discussed on the call, based on what your business actually needs."
        />
      </div>

      {/* ── Samples ─────────────────────────────────────────────── */}
      <section className="container-site section-space">
        <Reveal>
          <SectionHeading
            eyebrow="Samples"
            title="Live work you can open right now"
            description="Three Notion templates I designed and published. No screenshots, no mockups — the real thing."
          />
        </Reveal>
        <div className="mt-10">
          <Samples />
        </div>
      </section>

      {/* ── Process ─────────────────────────────────────────────── */}
      <section className="border-y border-border/70 bg-sand/50">
        <div className="container-site section-space">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="Four steps, agreed up front"
              description="The sequence stays the same whether we are building a product or a website. The details inside each step change."
            />
          </Reveal>
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* ── Engagements ─────────────────────────────────────────── */}
      <section className="container-site section-space">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Engagements"
            title="Free to start, or scoped to your business"
            description="Creator partnerships carry no upfront fee. Business projects are quoted after a call so you know exactly what you are paying for."
          />
        </Reveal>
        <div className="mt-12">
          <WaysToWork />
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <section className="border-y border-border/70 bg-sand/50">
        <div className="container-site section-space">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Details"
                title="Before you ask"
                description="Straight answers to the questions that usually come up on the first call."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <FaqList />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title="Find your first product"
        description="Bring your audience, your skills, and one honest question: what would they pay for? We will work it out on the call."
      />
    </>
  )
}
