import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { businessServices, creatorServices } from '@/lib/site'
import { cn } from '@/lib/utils'

type Track = 'creators' | 'businesses'

const tracks: { id: Track; label: string }[] = [
  { id: 'creators', label: 'For creators' },
  { id: 'businesses', label: 'For businesses' },
]

export function ServicesShowcase() {
  const [track, setTrack] = useState<Track>('creators')
  const reduce = useReducedMotion()
  const services = track === 'creators' ? creatorServices : businessServices

  return (
    <div>
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Choose who you are"
          className="relative inline-flex rounded-full border border-border bg-white/70 p-1 shadow-[0_1px_0_rgba(16,24,40,0.04)]"
        >
          {tracks.map((option) => {
            const active = track === option.id
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTrack(option.id)}
                className={cn(
                  'focus-ring relative rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5',
                  active ? 'text-cream' : 'text-ink/65 hover:text-ink',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="track-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={track}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                className="group card-lift flex flex-col rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-ink transition-colors group-hover:bg-coral group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    {service.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </article>
            )
          })}
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex justify-center">
        <Link
          to={track === 'creators' ? '/services#creators' : '/services#businesses'}
          className="focus-ring group inline-flex items-center gap-2 rounded-full text-sm font-medium text-ink underline-offset-4 hover:underline"
        >
          See the full {track === 'creators' ? 'creator' : 'business'} track
          <ArrowUpRight className="h-4 w-4 text-coral transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  )
}
