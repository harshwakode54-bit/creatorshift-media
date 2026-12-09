# CreatorShiftMedia — website

**Live:** https://creatorshiftmedia.netlify.app

A fast, animated marketing site for CreatorShiftMedia: digital products for creators under 100K, and simple websites with lead capture for businesses.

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

## Editing content

### Contact details

Everything lives in the `contact` object at the top of `src/lib/site.ts`:

```ts
const contact = {
  email: 'harshwakode54@gmail.com',
  phoneDisplay: '+91 96995 53145',
  phoneHref: 'tel:+919699553145',
  whatsappHref: 'https://wa.me/919699553145?text=…',
  bookingHref: 'https://calendly.com/upridgedigital/…',
  instagram: 'https://www.instagram.com/creator_shift_media',
  youtube: 'https://youtube.com/@creator-harsh-t2w',
  linkedin: '',
  hours: 'Mon–Sat · 10 AM – 7 PM IST',
  location: 'Remote · India and international',
}
```

Leave any field as `''` and that button or link hides itself automatically — nothing breaks.

### Business copy

All services, values, process and FAQ content lives in `src/lib/site.ts`.
Edit the text there; the pages update themselves.

### Logo and social preview

The brand is a plain text wordmark — `CreatorShiftMedia`, with “Shift” in coral.
It lives in `src/components/brand/logo.tsx`; `public/logo.svg` is the favicon.
Edit the colours there to change it everywhere at once.

`public/og.png` is the 1200×630 link-preview card used by WhatsApp, Instagram,
iMessage, Slack, X and Facebook. The matching tags (absolute URLs) are in the
`<head>` of `index.html`. Replace `og.png` with any 1200×630 image to update it.

## Deploying

This site deploys automatically from GitHub:

- Repo: <https://github.com/harshwakode54-bit/creatorshift-media>
- Netlify project: `creatorshiftmedia` → <https://creatorshiftmedia.netlify.app>
- Every push to `main` triggers a build and production deploy.

`netlify.toml` sets:

- build command: `npm run build`
- publish directory: `dist`
- SPA redirect so `/services`, `/about`, `/contact` work on refresh

To ship a change, commit and push:

```bash
git add .
git commit -m "What changed"
git push
```

Netlify builds it in about a minute. Watch the deploy under **Deploys** in the
Netlify dashboard. Manual fallback: drag the built `dist` folder onto
<https://app.netlify.com/drop>.

## Contact form

The form posts to **Netlify Forms** (form name: `contact`), which works automatically
on Netlify — no backend needed. The static copy of the form lives in `index.html` so
Netlify detects it at deploy time.

- Submissions appear in **Netlify → Forms**.
- Email notifications go to `harshwakode54@gmail.com` on every new submission.
- On localhost the form simulates a successful send so you can test the flow.

## Knowing what is happening

| Question | Where to look |
| --- | --- |
| How many people visited? | Netlify → **Analytics & metrics → Web analytics** (server-side, cookie-free, no script tag needed) |
| Where did they come from? | Same page → **Top sources** and **Top locations** |
| Did anyone contact me? | Netlify → **Forms**, plus the email notification in your inbox |
| Did the site break? | Netlify → **Deploys** (check the latest is "Published") and **Forms** (submissions still arriving) |
| Is the site up right now? | `https://creatorshiftmedia.netlify.app` in any browser, or add a free uptime monitor (UptimeRobot / Better Stack) |

Web Analytics counts pageviews and unique visitors per day, top pages, referrers and
countries. It keeps a rolling history, so check it weekly rather than hourly.

## Google Search Console

The site is verified in Search Console as a **URL prefix** property:

- Property: `https://creatorshiftmedia.netlify.app/`
- Account: `harshwakode54@gmail.com`
- Verified with the HTML file `public/google7d86ac2093a445b4.html`
- Sitemap `https://creatorshiftmedia.netlify.app/sitemap.xml` submitted (4 pages)

**Do not delete `public/google7d86ac2093a445b4.html`.** Removing it loses verification
and with it access to all Search data. It is a one-line file; it costs nothing to keep.

Where to look: <https://search.google.com/search-console>

| Report | What it tells you |
| --- | --- |
| Performance | Queries people used, impressions, clicks, average position |
| Page indexing | Which URLs Google has indexed, and why others were excluded |
| Sitemaps | Whether Google read the sitemap (should say *Success*, 4 discovered pages) |
| Core Web Vitals | Real-user speed data from Chrome |
| URL inspection | Inspect any URL and request indexing |

Search data appears 1–3 days after verification and builds from there. Brand searches
for "CreatorShiftMedia" will show the site once it is indexed; non-brand searches take
weeks to months on a four-page site.

If the domain ever changes, add the new property, verify it, submit the new sitemap and
update `public/sitemap.xml`, `public/robots.txt` and the absolute URLs in `index.html`.

The `<head>` also carries JSON-LD structured data — an `Organization` with the founder,
contact details, `sameAs` links to Instagram and YouTube, a `WebSite` node and the
founder `Person`. This is what tells Google that the site, the Instagram account and the
YouTube channel are the same brand. Keep the `sameAs` URLs current if a profile changes.



## Security

`netlify.toml` and `public/_headers` set the same headers on every response:

- `Content-Security-Policy` — only this site's own JS, styles, fonts and images may load
- `X-Frame-Options: DENY` — the site cannot be embedded in someone else's frame
- `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`
- Hashed `/assets/*` files cached for a year; HTML is always revalidated

HTTPS is automatic. There are no cookies, no third-party trackers and no user accounts,
so there is nothing to consent to and nothing to leak. Payments are never taken on the
site. Form spam is filtered by Netlify's honeypot field.

If you ever change the fonts or add an embed (YouTube, Calendly inline, a chat widget),
update the CSP line in both files or the browser will block it.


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
  pages/                     home, services, about, contact, not-found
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
