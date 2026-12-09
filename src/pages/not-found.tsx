import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Home as HomeIcon, Mail } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'

/**
 * Shown for any URL that is not one of the four real pages.
 * Keeps the visitor on the site instead of silently rendering the homepage,
 * and keeps the address out of search results.
 */
export default function NotFoundPage() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, follow'
    document.head.appendChild(meta)
    return () => {
      meta.remove()
    }
  }, [])

  return (
    <>
      <PageIntro
        eyebrow="Error 404"
        title={
          <>
            This page moved — or
            <br className="hidden sm:block" /> never existed.
          </>
        }
        description="The link may be old, mistyped, or from a page I have not built yet. Nothing is broken on your end. Pick a direction below and you will land somewhere useful."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-ink/90"
          >
            <HomeIcon className="size-4" aria-hidden />
            Back to home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
          >
            See the services
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </PageIntro>

      <section className="container-site py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'For creators',
              body: 'Digital products, paid launch plans, and the 70/30 model with no upfront cost.',
              to: '/services',
              label: 'Creator track',
            },
            {
              title: 'For businesses',
              body: 'A simple, professional website with lead capture and a working contact form.',
              to: '/services',
              label: 'Business track',
            },
            {
              title: 'Talk to me',
              body: 'Book a slot with Calendly, message on WhatsApp, or send the form. I reply within one working day.',
              to: '/contact',
              label: 'Get in touch',
            },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-ink/20 hover:bg-secondary/60"
            >
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-coral-ink">
                {item.label}
              </p>
              <h2 className="mt-3 text-lg font-semibold tracking-[-0.02em]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                Open
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-10 flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="size-4" aria-hidden />
          Found a broken link? Email{' '}
          <a href="mailto:harshwakode54@gmail.com" className="font-medium text-ink underline underline-offset-4">
            harshwakode54@gmail.com
          </a>{' '}
          and I will fix it.
        </p>
      </section>
    </>
  )
}
