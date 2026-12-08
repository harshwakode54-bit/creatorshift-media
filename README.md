# CreatorShift Media — website

A fast, animated marketing site for CreatorShift Media: strategy, brand, websites and content systems for micro-creators and local businesses.

Built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui + Framer Motion**.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173`).

```bash
npm run build     # type-check + production build into dist/
npm run preview   # preview the production build
```

## Before you publish — 3 edits

### 1. Your contact details

Open `src/lib/site.ts` and fill in the `contact` object at the top:

```ts
const contact = {
  email: 'harshwakode54@gmail.com',
  phoneDisplay: '+91 96995 53145',
  phoneHref: 'tel:+919699553145',
  whatsappHref:
    "https://wa.me/919699553145?text=Hi%20CreatorShift%2C%20I%27d%20like%20to%20talk%20about%20my%20business.",
  bookingHref: '/contact#book',
  instagram: 'https://www.instagram.com/creator_shift_media',
  youtube: '',
  linkedin: '',
  location: 'Remote-first · Working with creators and local businesses',
}
```

Leave a field as `''` and that button/link is hidden automatically — nothing breaks.
Once you add WhatsApp and phone, they appear on the contact page, in the footer, and the WhatsApp button shows up in the closing CTA.

`bookingHref` currently points at the enquiry form (`/contact#book`). If you later get a
Cal.com or Calendly link, replace it and update the "Book a call" links (search for
`/contact#book` across `src/`).

### 2. The business copy

All services, packages, values, process and FAQ content lives in `src/lib/site.ts`.
Edit the text there; the pages update themselves.

### 3. Your logo

The mark is `src/components/brand/logo.tsx` (inline SVG) and `public/logo.svg` (favicon).
Replace both with your own logo, or keep the current one: three rising bars for content,
reach and revenue, with the final bar in coral for the shift.

## Deploy to Netlify

**Option A — drag and drop**

```bash
npm run build
```

Drop the `dist` folder onto <https://app.netlify.com/drop>. Done.

**Option B — Git**

Push the repo to GitHub, then "Add new site → Import an existing project" in Netlify.
`netlify.toml` already sets:

- build command: `npm run build`
- publish directory: `dist`
- SPA redirect so `/services`, `/about`, `/contact` work on refresh

Rename the site under **Site configuration → Change site name** to get a cleaner
`your-name.netlify.app` URL. There is no watermark on the page.

## Contact form

The form posts to **Netlify Forms** (form name: `contact`), which works automatically
on Netlify — no backend needed. The static copy of the form lives in `index.html` so
Netlify detects it at deploy time.

- Submissions appear in **Netlify → Forms**.
- Add email notifications under **Forms → Settings → Form notifications**.
- On localhost the form simulates a successful send so you can test the flow.

## Structure

```
src/
  components/
    brand/logo.tsx           logo mark + wordmark
    motion/reveal.tsx        scroll + entrance animation helpers
    sections/                hero, marquee, services, process, packages, FAQ, CTA
    ui/button.tsx            shadcn button
    contact-form.tsx         Netlify form + status states
    site-header.tsx          sticky nav with animated pill + mobile menu
    site-footer.tsx
  lib/site.ts                ALL content and contact config
  pages/                     home, services, about, contact
  index.css                  design tokens, fonts, keyframes
```

## Design notes

- **Palette:** warm cream base, deep ink for authority, coral for energy and action,
  teal as a calm, trustworthy accent for success states.
- **Type:** Geist for clarity and a modern-tech feel; Instrument Serif italic for warmth
  and a human, editorial contrast.
- **Motion:** short entrance reveals, a spring-animated nav pill, tab crossfades,
  accordion height animation and a marquee — all disabled or reduced when the visitor
  prefers reduced motion.
- **Accessibility:** semantic landmarks, visible focus rings, labelled fields,
  `aria-expanded` controls, skip link, and 100/100 Lighthouse accessibility.

## Notes

- Node 20+ recommended.
- Fonts load from Google Fonts; for a fully self-hosted setup, download Geist and
  Instrument Serif into `public/fonts` and swap the `<link>` in `index.html` for
  `@font-face` rules.
