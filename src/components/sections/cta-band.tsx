import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/motion/reveal'
import { site } from '@/lib/site'

type CtaBandProps = {
  eyebrow?: string
  title?: string
  description?: string
}

export function CtaBand({
  eyebrow = 'Start here',
  title = 'Ready to make the shift?',
  description = 'Tell me who you are, what you know, and what you want to build. We will work out honestly whether it is worth doing — and what the first step looks like.',
}: CtaBandProps) {
  const words = title.trim().split(' ')
  const lead = words.slice(0, -1).join(' ')
  const lastWord = words[words.length - 1]

  return (
    <section className="container-site pb-20 md:pb-28">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center text-cream md:px-14 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[300px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:4rem_4rem]"
          />

          <span className="text-[0.68rem] font-medium uppercase tracking-[0.26em] text-coral">
            {eyebrow}
          </span>
          <h2 className="mx-auto mt-5 max-w-2xl text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-4xl md:text-5xl">
            {lead}{' '}
            <span className="font-serif italic font-normal text-coral">
              {lastWord}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-pretty text-sm leading-relaxed text-cream/65 md:text-base">
            {description}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 w-full rounded-full bg-coral px-7 text-base text-ink hover:bg-[#ff6d4c] sm:w-auto"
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
              className="h-12 w-full rounded-full border-cream/20 bg-transparent px-7 text-base text-cream hover:bg-cream/10 hover:text-cream sm:w-auto"
            >
              <a
                href={
                  site.hasWhatsapp
                    ? site.whatsappHref
                    : site.hasEmail
                      ? `mailto:${site.email}`
                      : '/contact'
                }
                {...(site.hasWhatsapp
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
              >
                <MessageCircle className="h-4 w-4" />
                {site.hasWhatsapp ? 'Message on WhatsApp' : 'Send a message'}
              </a>
            </Button>
          </div>

          <p className="mt-6 text-xs text-cream/65">
            {site.hours} · Usually replies within one working day.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
