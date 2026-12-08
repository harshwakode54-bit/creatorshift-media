import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/site'

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: 'easeOut' },
  },
}

const proof = [
  { label: 'Who I help', value: 'Creators under 100K & small businesses' },
  { label: 'What I build', value: 'Digital products, websites, lead capture' },
  { label: 'Creator model', value: 'No upfront cost · you keep 70% of sales' },
]

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <motion.section
      variants={container}
      initial={reduce ? false : 'hidden'}
      animate={reduce ? undefined : 'show'}
      className="relative isolate overflow-hidden rounded-b-[2rem] bg-[linear-gradient(to_bottom,#FBF7F2,#FBF7F2_55%,#F2EAE0_100%)] px-5 pb-14 pt-24 text-center sm:px-6 md:pb-20 md:pt-32 lg:pt-36"
    >
      {/* Grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] opacity-70 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_65%,transparent_100%)] bg-[linear-gradient(to_right,rgba(16,24,40,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,24,40,0.055)_1px,transparent_1px)] bg-[size:5.5rem_5rem]"
      />

      {/* Warm radial accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-full -z-10 h-[420px] w-[130%] -translate-x-1/2 -translate-y-32 rounded-[100%] border-t border-coral/20 bg-[radial-gradient(closest-side,#FFF3EC_35%,#FBF7F2_100%)] md:h-[560px] lg:h-[660px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[12%] top-40 -z-10 h-28 w-28 rounded-full bg-coral/15 blur-2xl motion-safe:animate-float md:left-[18%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[10%] top-28 -z-10 h-36 w-36 rounded-full bg-teal/10 blur-2xl motion-safe:animate-float [animation-delay:1.4s] md:right-[16%]"
      />

      <div className="mx-auto flex max-w-5xl flex-col items-center">
        {/* Eyebrow pill */}
        <motion.div variants={item}>
          <Link
            to="/services"
            className="group focus-ring inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ink/70 shadow-[0_1px_0_rgba(16,24,40,0.04)] backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-coral" />
            Creators under 100K × Small business
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={item}
          className="mt-7 max-w-4xl text-balance text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[5.4rem]"
        >
          Turn attention into{' '}
          <span className="font-serif italic font-normal tracking-[-0.02em] text-coral">
            income.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="mt-7 max-w-[48ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          I help small creators turn what they know into digital products they
          can sell — no upfront cost, just 70/30 when it sells. For businesses: a
          simple website and lead capture that turns visitors into enquiries.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="h-13 w-full rounded-full bg-coral px-7 text-base text-ink shadow-[0_18px_36px_-16px_rgba(255,90,54,0.85)] hover:bg-[#ff6d4c] sm:w-auto"
          >
            <a href={site.bookingHref} target="_blank" rel="noreferrer">
              Book a free call
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-13 w-full rounded-full border-ink/15 bg-white/60 px-7 text-base backdrop-blur hover:bg-white sm:w-auto"
          >
            <Link to="/services">
              See what I build
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-5 text-xs text-muted-foreground"
        >
          Based in India, working remotely with creators and businesses
          worldwide. No pressure, no jargon.
        </motion.p>

        {/* Proof strip */}
        <motion.div
          variants={item}
          className="mt-14 w-full max-w-4xl overflow-hidden rounded-2xl border border-ink/10 bg-white/65 text-left shadow-[0_24px_60px_-40px_rgba(16,24,40,0.45)] backdrop-blur md:mt-20"
        >
          <dl className="grid divide-y divide-ink/8 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {proof.map((entry) => (
              <div key={entry.label} className="px-5 py-5 md:px-6">
                <dt className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted-foreground">
                  {entry.label}
                </dt>
                <dd className="mt-2 text-sm font-medium leading-snug text-ink md:text-[0.95rem]">
                  {entry.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,#FBF7F2_10%,transparent)]"
      />
    </motion.section>
  )
}
