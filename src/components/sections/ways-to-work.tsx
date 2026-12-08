import { Check, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '@/lib/site'
import { Reveal } from '@/components/motion/reveal'

const creatorIncludes = [
  'A digital product built with you — Notion template, tracker, PDF guide or ebook',
  'Product page, delivery, selling link and link-in-bio set up',
  'A launch plan for the audience you already have',
  'Paid only when a product sells',
]

const businessIncludes = [
  'A simple, professional, mobile-first website',
  'Enquiry form, Calendly booking, call and WhatsApp buttons',
  'Instagram profile setup, if you want it',
  'Remote — working across India and internationally',
]

export function WaysToWork() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Creator partnership */}
      <Reveal>
        <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink bg-ink p-6 text-cream md:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-coral/20 blur-3xl"
          />

          <div className="flex items-center justify-between gap-4">
            <span className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-coral">
              For creators
            </span>
            <span className="rounded-full border border-cream/15 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-cream/70">
              No upfront cost
            </span>
          </div>

          <div className="mt-8 flex items-end gap-3">
            <span className="text-7xl font-semibold leading-none tracking-[-0.05em] md:text-8xl">
              70%
            </span>
            <span className="pb-2 text-sm text-cream/65">yours on every sale</span>
          </div>

          <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-cream/70 md:text-base">
            You keep 70% of every sale. CreatorShiftMedia keeps 30% — and only
            when a product sells. No retainer, no invoice to start.
          </p>

          <ul className="mt-6 flex-1 space-y-3 border-t border-cream/10 pt-6 text-sm text-cream/80">
            {creatorIncludes.map((line) => (
              <li key={line} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                {line}
              </li>
            ))}
          </ul>

          <Link
            to="/contact#book"
            className="focus-ring mt-7 inline-flex h-11 items-center justify-center rounded-full bg-coral px-6 text-sm font-medium text-ink transition-colors hover:bg-[#ff6d4c]"
          >
            Apply as a founding creator
          </Link>
          <p className="mt-3 text-center text-xs text-cream/60">
            Onboarding the first founding partner creators now.
          </p>
        </article>
      </Reveal>

      {/* Business plans */}
      <Reveal delay={0.08}>
        <article className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-coral-ink">
              For businesses
            </span>
            <span className="rounded-full border border-border px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Quote on call
            </span>
          </div>

          <h3 className="mt-8 max-w-[18ch] text-3xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-4xl">
            Website +{' '}
            <span className="font-serif italic font-normal text-coral">
              lead capture.
            </span>
          </h3>

          <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-muted-foreground md:text-base">
            Plans are built around what your business actually needs. Call or
            book a session and we will scope it together — no packages you have
            to guess at.
          </p>

          <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6 text-sm text-ink/75">
            {businessIncludes.map((line) => (
              <li key={line} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-coral-ink" />
                {line}
              </li>
            ))}
          </ul>

          <a
            href={site.bookingHref}
            target="_blank"
            rel="noreferrer"
            className="focus-ring mt-7 inline-flex h-11 items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-cream transition-colors hover:bg-ink/90"
          >
            Call or book a session to discuss plans
          </a>
          {site.hasPhone && (
            <a
              href={site.phoneHref}
              className="focus-ring mt-3 inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              <Phone className="h-4 w-4 text-coral-ink" />
              {site.phoneDisplay}
            </a>
          )}
        </article>
      </Reveal>
    </div>
  )
}
