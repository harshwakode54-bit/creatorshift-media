import {
  ArrowUpRight,
  AtSign,
  CalendarCheck,
  Mail,
  MessageCircle,
  MousePointerClick,
  Phone,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ContactForm } from '@/components/contact-form'
import { PageIntro } from '@/components/page-intro'
import { Reveal } from '@/components/motion/reveal'
import { site } from '@/lib/site'

type Channel = {
  title: string
  description: string
  label: string
  href: string
  icon: LucideIcon
  external?: boolean
}

const channels: Channel[] = [
  ...(site.bookingHref
    ? [
        {
          title: 'Book a 1:1 session',
          description: `Pick a time that works — ${site.hours}.`,
          label: 'Open Calendly',
          href: site.bookingHref,
          icon: CalendarCheck,
          external: true,
        },
      ]
    : []),
  {
    title: 'Send a message',
    description: 'The form is the fastest way if you would rather write first.',
    label: 'Use the form',
    href: '#book',
    icon: MousePointerClick,
  },
  ...(site.hasWhatsapp
    ? [
        {
          title: 'WhatsApp',
          description: 'Prefer a quick message? Send the short version.',
          label: 'Open WhatsApp',
          href: site.whatsappHref,
          icon: MessageCircle,
          external: true,
        },
      ]
    : []),
  ...(site.hasPhone
    ? [
        {
          title: 'Call',
          description: `Talk to me directly during working hours.`,
          label: site.phoneDisplay,
          href: site.phoneHref,
          icon: Phone,
        },
      ]
    : []),
  ...(site.hasEmail
    ? [
        {
          title: 'Email',
          description: 'Send a brief, a question, or a link to your work.',
          label: site.email,
          href: `mailto:${site.email}`,
          icon: Mail,
        },
      ]
    : []),
  ...(site.socials.some((social) => social.label === 'Instagram')
    ? [
        {
          title: 'Instagram',
          description: 'See recent work and send a DM.',
          label: '@creator_shift_media',
          href: site.socials.find((social) => social.label === 'Instagram')!
            .href,
          icon: AtSign,
          external: true,
        },
      ]
    : []),
]

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={
          <>
            Let's find the{' '}
            <span className="font-serif italic font-normal text-coral">
              next step.
            </span>
          </>
        }
        description="Tell me who you are, what you know, and what you want to build. I reply within one working day — or book a slot straight away if you already know you want to talk."
      />

      <section id="book" className="container-site scroll-mt-24 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-coral-ink">
                Ways to reach me
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl">
                Pick whatever feels easiest.
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-muted-foreground md:text-base">
                There is no gatekeeper and no discovery-call maze. A short,
                specific message is enough to start.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col divide-y divide-border border-y border-border">
              {channels.map((channel, index) => {
                const Icon = channel.icon
                const isInternal = channel.href.startsWith('#')
                const content = (
                  <>
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand text-ink transition-colors group-hover:bg-coral group-hover:text-ink">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold">
                        {channel.title}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {channel.description}
                      </span>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-coral-ink">
                        {channel.label}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </>
                )

                return (
                  <Reveal key={channel.title} delay={index * 0.04}>
                    {isInternal ? (
                      <a
                        href={channel.href}
                        className="focus-ring group flex gap-4 rounded py-5"
                      >
                        {content}
                      </a>
                    ) : (
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noreferrer' : undefined}
                        className="focus-ring group flex gap-4 rounded py-5"
                      >
                        {content}
                      </a>
                    )}
                  </Reveal>
                )
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-sand/60 p-5">
              <p className="text-sm font-medium text-ink">A note on timing</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {site.hours}. Replies come from me, Harsh — not a support desk.
                You will normally hear back within one working day.
              </p>
            </div>

            <Link
              to="/services"
              className="focus-ring mt-6 inline-flex items-center gap-2 rounded text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              Not sure what you need? See the services
              <ArrowUpRight className="h-4 w-4 text-coral" />
            </Link>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border/70 bg-sand/50">
        <div className="container-site py-14 md:py-16">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Who should get in touch?',
                body: 'Creators under 100K who want to sell what they know, and businesses that need a simple website with working lead capture.',
              },
              {
                title: 'What should I include?',
                body: 'A link to your profile or site, what you do, roughly how big your audience is, and what you want to build. Two sentences is fine.',
              },
              {
                title: 'What happens next?',
                body: 'We talk for 20 minutes. If it is a fit, we agree on scope — and for creators, the 70/30 split. If not, I will tell you straight.',
              },
            ].map((entry, index) => (
              <Reveal key={entry.title} delay={index * 0.06}>
                <div>
                  <h3 className="text-sm font-semibold tracking-[-0.01em]">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {entry.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
