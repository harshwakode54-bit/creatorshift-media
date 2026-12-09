import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import HomePage from '@/pages/home'
import ServicesPage from '@/pages/services'
import AboutPage from '@/pages/about'
import ContactPage from '@/pages/contact'
import NotFoundPage from '@/pages/not-found'

const pageTitles: Record<string, string> = {
  '/': 'CreatorShiftMedia — Turn attention into income',
  '/services': 'Services — CreatorShiftMedia',
  '/about': 'About Harsh — CreatorShiftMedia',
  '/contact': 'Contact — CreatorShiftMedia',
  '/404': 'Page not found — CreatorShiftMedia',
}

function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const known = pathname in pageTitles
    document.title = known ? pageTitles[pathname] : pageTitles['/404']
    if (!known) return

    const url = `https://creatorshiftmedia.netlify.app${pathname === '/' ? '/' : pathname}`
    const setMeta = (selector: string, attr: 'href' | 'content', value: string) => {
      let el = document.head.querySelector(selector)
      if (!el) {
        el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
        if (selector.includes('rel=')) el.setAttribute('rel', 'canonical')
        else if (selector.includes('property=')) el.setAttribute('property', 'og:url')
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:url"]', 'content', url)
  }, [pathname])

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        const el = document.querySelector(hash)
        if (el instanceof HTMLElement) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        window.scrollTo({ top: 0, behavior: 'auto' })
      })
      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>
      <RouteEffects />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
