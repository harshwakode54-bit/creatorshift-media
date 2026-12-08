import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/logo'
import { nav, site } from '@/lib/site'

const footerServices = [
  { label: 'Digital product creation', href: '/services#creators' },
  { label: 'Product setup & launch', href: '/services#creators' },
  { label: 'Business websites', href: '/services#businesses' },
  { label: 'Lead capture & booking', href: '/services#businesses' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-cream">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link to="/" className="focus-ring inline-block rounded-lg">
            <Logo inverted />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-cream/65">
            Digital products and selling systems for small creators, plus
            websites and lead capture for businesses. Turning what you know into
            something people can buy.
          </p>
          <p className="mt-6 flex items-start gap-2 text-sm text-cream/55">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
            {site.location}
          </p>
        </div>

        <div>
          <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-cream/65">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="focus-ring rounded text-cream/70 transition-colors hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-cream/65">
            Services
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {footerServices.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="focus-ring rounded text-cream/70 transition-colors hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-cream/65">
            Get in touch
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {site.hasEmail && (
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="focus-ring inline-flex items-center gap-2 rounded text-cream/70 transition-colors hover:text-cream"
                >
                  <Mail className="h-4 w-4 text-coral" />
                  {site.email}
                </a>
              </li>
            )}
            {site.hasPhone && (
              <li>
                <a
                  href={site.phoneHref}
                  className="focus-ring rounded text-cream/70 transition-colors hover:text-cream"
                >
                  {site.phoneDisplay}
                </a>
              </li>
            )}
            {site.hasWhatsapp && (
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded text-cream/70 transition-colors hover:text-cream"
                >
                  <MessageCircle className="h-4 w-4 text-coral" />
                  WhatsApp
                </a>
              </li>
            )}
            <li>
              <Link
                to="/contact#book"
                className="focus-ring inline-flex items-center gap-2 rounded text-cream transition-colors hover:text-coral"
              >
                Enquiry form
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </li>
            <li>
              <a
                href={site.bookingHref}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded text-cream transition-colors hover:text-coral"
              >
                Book a session
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
            <li className="pt-1 text-xs text-cream/55">{site.hours}</li>
          </ul>

          {site.socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-4 text-xs uppercase tracking-[0.18em] text-cream/65">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring rounded transition-colors hover:text-cream"
                  >
                    {social.handle ?? social.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-cream/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Designed and built with care.</p>
        </div>
      </div>
    </footer>
  )
}
