import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { nav, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-cream/85 backdrop-blur-md">
      <div className="container-site flex h-18 items-center justify-between gap-4">
        <Link
          to="/"
          className="focus-ring rounded-lg"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-border/80 bg-white/70 p-1 shadow-[0_1px_0_rgba(16,24,40,0.03)] md:flex"
        >
          {nav.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'focus-ring relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  active ? 'text-cream' : 'text-ink/70 hover:text-ink',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden h-10 rounded-full bg-coral px-5 text-sm text-ink shadow-[0_10px_24px_-12px_rgba(255,90,54,0.9)] hover:bg-[#ff6d4c] sm:inline-flex"
          >
            <a href={site.bookingHref} target="_blank" rel="noreferrer">
              Book a call
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white/70 text-ink md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-border/70 bg-cream md:hidden"
          >
            <div className="container-site flex flex-col gap-1 py-5">
              {nav.map((item) => {
                const active = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'focus-ring flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium',
                      active
                        ? 'bg-ink text-cream'
                        : 'text-ink/80 hover:bg-white',
                    )}
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                )
              })}
              <Button
                asChild
                className="mt-2 h-12 rounded-xl bg-coral text-base text-ink hover:bg-[#ff6d4c]"
              >
                <a href={site.bookingHref} target="_blank" rel="noreferrer">
                  Book a free call
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
