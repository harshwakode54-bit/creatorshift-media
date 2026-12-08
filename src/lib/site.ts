import {
  AtSign,
  Globe2,
  Laptop,
  Layers,
  LineChart,
  MousePointerClick,
  Package,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

/* ─────────────────────────────────────────────────────────────────────────
   EDIT YOUR DETAILS HERE
   Fill in a value to switch it on across the whole site. Leave it as ''
   and that channel is hidden automatically — no broken links.
   ───────────────────────────────────────────────────────────────────────── */
const contact = {
  email: 'harshwakode54@gmail.com',
  phoneDisplay: '+91 96995 53145',
  phoneHref: 'tel:+919699553145',
  whatsappHref:
    "https://wa.me/919699553145?text=Hi%20CreatorShiftMedia%2C%20I%27d%20like%20to%20talk%20about%20my%20business.",
  bookingHref:
    'https://calendly.com/upridgedigital/11-session-to-grow-your-business-and-audiance',
  instagram: 'https://www.instagram.com/creator_shift_media',
  youtube: 'https://youtube.com/@creator-harsh-t2w',
  linkedin: '',
  hours: 'Mon–Sat · 10 AM – 7 PM IST',
  location: 'Remote · India and international',
}

export const site = {
  name: 'CreatorShiftMedia',
  shortName: 'CreatorShift',
  tagline: 'Turn attention into income.',
  description:
    'CreatorShiftMedia helps small creators turn what they know into digital products they can sell — no upfront cost. For businesses: a simple website and lead capture that turns visitors into enquiries.',
  email: contact.email,
  hasEmail: contact.email.length > 0,
  phoneDisplay: contact.phoneDisplay,
  phoneHref: contact.phoneHref,
  hasPhone: contact.phoneHref.length > 0,
  whatsappHref: contact.whatsappHref,
  hasWhatsapp: contact.whatsappHref.length > 0,
  bookingHref: contact.bookingHref,
  hours: contact.hours,
  location: contact.location,
  socials: [
    {
      label: 'Instagram',
      handle: '@creator_shift_media',
      href: contact.instagram,
    },
    {
      label: 'YouTube',
      handle: '@creator-harsh-t2w',
      href: contact.youtube,
    },
    { label: 'LinkedIn', handle: 'CreatorShiftMedia', href: contact.linkedin },
  ].filter((social) => social.href.length > 0),
}

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export type Service = {
  title: string
  description: string
  icon: LucideIcon
  tag: string
}

export const creatorServices: Service[] = [
  {
    title: 'Digital product creation',
    description:
      'We build the product with you — Notion templates, trackers, PDF guides or ebooks — shaped around what your audience already asks you about.',
    icon: Package,
    tag: 'Product',
  },
  {
    title: 'Product setup for selling',
    description:
      'The product page, selling link, delivery and link-in-bio — set up so someone can go from interested to paid without confusion.',
    icon: Globe2,
    tag: 'Setup',
  },
  {
    title: 'Launch plan',
    description:
      'A simple plan for announcing the product and selling it to the audience you already have, without turning your feed into a shop.',
    icon: Rocket,
    tag: 'Launch',
  },
]

export const businessServices: Service[] = [
  {
    title: 'Simple professional website',
    description:
      'A fast, mobile-first site that explains what you do, shows trust, and gives visitors one obvious next step.',
    icon: Laptop,
    tag: 'Website',
  },
  {
    title: 'Lead capture',
    description:
      'An enquiry form, Calendly booking, call and WhatsApp buttons — connected so enquiries do not disappear into DMs.',
    icon: MousePointerClick,
    tag: 'Leads',
  },
  {
    title: 'Instagram profile setup',
    description:
      'An optional add-on: a clean bio, highlights and links that match the website and make your profile easy to act on.',
    icon: AtSign,
    tag: 'Optional',
  },
]

export const process = [
  {
    step: '01',
    title: 'Call',
    description:
      'We talk about your audience or business, what you know, and what people would actually pay for. No pitch deck required.',
    icon: Phone,
  },
  {
    step: '02',
    title: 'Build',
    description:
      'I build the product and the selling setup, or the website and lead capture — then we connect the payment, booking and contact paths.',
    icon: Layers,
  },
  {
    step: '03',
    title: 'Launch',
    description:
      'We plan the announcement and the content that gives the product or website a fair first push to the people who already know you.',
    icon: Rocket,
  },
  {
    step: '04',
    title: 'Review',
    description:
      'We look at what sold, what fell flat, and what enquiries came in. Then we refine the product, the message, or the page.',
    icon: LineChart,
  },
]

export const audiences = [
  {
    id: 'creators',
    number: '01',
    title: 'Creators under 100K',
    subtitle: 'You have a small audience. Let’s turn what you know into a product.',
    description:
      'For creators who post consistently but have nothing to sell. We pick a product idea that fits your audience, build it, set up the selling page, and plan the launch — with no upfront cost.',
    bullets: [
      'A digital product built around what you know',
      'Notion templates, trackers, PDF guides or ebooks',
      'Selling page, delivery and link-in-bio set up',
      'Launch plan for the audience you already have',
    ],
    icon: Sparkles,
    href: '/services#creators',
    cta: 'See the creator model',
  },
  {
    id: 'businesses',
    number: '02',
    title: 'Small businesses',
    subtitle: 'You have a real business. Let’s make it easy to find and contact.',
    description:
      'For local and online businesses that need a clean, professional presence — a simple website, a way to capture enquiries, and booking that actually works.',
    bullets: [
      'A simple, professional, mobile-first website',
      'Enquiry form, Calendly, call and WhatsApp',
      'Instagram profile setup, if useful',
      'Remote — working across India and internationally',
    ],
    icon: Users,
    href: '/services#businesses',
    cta: 'See the business services',
  },
]

export const values = [
  {
    title: 'Incentives aligned',
    description:
      'No upfront fee for creators. I earn 30% only when your product sells, so the work is judged by the same result you care about.',
    icon: Wallet,
  },
  {
    title: 'Small audience, real business',
    description:
      'You do not need 100K followers. You need a few hundred people who trust what you know. That is enough to start selling.',
    icon: Users,
  },
  {
    title: 'You own it',
    description:
      'Your product, audience, accounts and customer list stay yours. I help build and launch — I do not lock you in.',
    icon: ShieldCheck,
  },
  {
    title: 'Honest about being new',
    description:
      'No invented case studies, no guaranteed income. Founding partner creators get hands-on attention and straight answers.',
    icon: Sparkles,
  },
]

export const faqs = [
  {
    question: 'Do I need a big audience to work with you?',
    answer:
      'No. I work with creators under 100K followers, and often much smaller. You need a few hundred people who trust you and something useful to teach them. A small audience that pays beats a big one that scrolls past.',
  },
  {
    question: 'What does “no upfront cost” actually mean?',
    answer:
      'For creators, there is no fee to start. We build the product together and I take 30% of sales. If nothing sells, you owe nothing. The catch is simple: I only make money when the product does.',
  },
  {
    question: 'How does the 70/30 split work?',
    answer:
      'You keep 70% of every sale. CreatorShiftMedia keeps 30%, which covers the product build, the selling setup and the launch support. It is paid only when a product sells.',
  },
  {
    question: 'What kind of products can we create?',
    answer:
      'Notion templates, trackers, PDF guides and ebooks — things you can build once and sell repeatedly. If you have a different idea that fits your audience, bring it to the call and we will pressure-test it.',
  },
  {
    question: 'What do businesses get?',
    answer:
      'A simple professional website plus lead capture: an enquiry form, Calendly booking, and call and WhatsApp buttons. Instagram profile setup is an optional add-on. Plans and pricing are discussed on a call.',
  },
  {
    question: 'Who owns the product?',
    answer:
      'You do. Your product, audience, accounts and customer list stay yours. I help build and launch the thing; you keep the asset.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'A first product usually takes one to three weeks, depending on how quickly we make decisions and how much material you already have. A website is typically one to two weeks. We agree scope and timeline before starting.',
  },
  {
    question: 'You are new — why should I trust you?',
    answer:
      'Because I will not pretend otherwise. CreatorShiftMedia started in December 2025 and I am onboarding my first founding partner creators. That means direct access to me, careful work, and honest expectations instead of made-up results.',
  },
]

export const marqueeItems = [
  'Notion templates',
  'Trackers',
  'PDF guides',
  'Ebooks',
  'Creators under 100K',
  'Small businesses',
  'Coaches',
  'Students',
  'Consultants',
]

export const outcomeRows = [
  {
    from: 'Posting and hoping',
    to: 'A product your audience can buy',
  },
  {
    from: 'A huge following',
    to: 'A small audience that pays',
  },
  {
    from: 'Waiting for brand deals',
    to: 'Revenue you own',
  },
]

export const samples = [
  {
    title: "The Builder's Vault",
    word: 'Vault',
    kind: 'Notion template',
    href: 'https://flannel-dandelion-ccb.notion.site/THE-BUILDER-S-VAULT-3d4ccb9f51718059993cd839250eec8c',
  },
  {
    title: 'Daily Command Center',
    word: 'Daily',
    kind: 'Notion template',
    href: 'https://flannel-dandelion-ccb.notion.site/DAILY-COMMAND-CENTER-2f5ccb9f517180f4b92bed63c1cc0bd7',
  },
  {
    title: "The Java Dev's Command Center",
    word: 'Java',
    kind: 'Notion template',
    href: 'https://flannel-dandelion-ccb.notion.site/THE-JAVA-DEV-S-COMMAND-CENTER-3e6ccb9f51718043ac23cc7c21311bf8',
  },
]

export const youtubeChannel = {
  label: '@creator-harsh-t2w',
  title: 'Build videos and creator notes',
  description:
    'Short, practical videos on building products, organising your work, and earning from a small audience.',
  href: 'https://youtube.com/@creator-harsh-t2w',
}
