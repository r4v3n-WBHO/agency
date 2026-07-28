/**
 * Site-wide configuration. Centralised so branding, contact details and
 * navigation can be swapped without touching component code — and so a
 * headless CMS can later hydrate these values at build time.
 */
export const siteConfig = {
  name: 'Helix',
  legalName: 'Helix Digital Transformation',
  tagline: 'Digital systems for operations still running on paper',
  description:
    'We digitise the work still running on paper, spreadsheets and phone calls — custom web and mobile apps, automation and AI, including WhatsApp workflows and live dashboards. Built by an engineer with enterprise-scale experience.',
  // Live (temporary) deployment URL. Replace with the production domain once
  // a custom domain is connected — canonical, sitemap and JSON-LD use this.
  url: 'https://r4v3n-wbho.github.io/agency',
  locale: 'en_ZA',
  // Contact details are intentionally blank until real, deliverable ones exist.
  // The previous template values (a .example.com email that cannot receive
  // mail, a 000-0000 phone and a fictional address) have been removed. Every
  // UI/JSON-LD usage guards on these being truthy, so blanks render nothing
  // rather than fake details. Fill these in when the real ones are ready.
  email: '',
  phone: '',
  phoneHref: '',
  // Cal.com public booking link, e.g. 'revan/discovery' (the part after
  // cal.com/). When set, an inline scheduling calendar renders in the contact
  // section; when blank, no calendar is shown. Real availability only — no
  // hand-drawn placeholder grid.
  calLink: 'revan-lombard-o0ig8u/30min',
  // WhatsApp number in international format (no +, no spaces) for wa.me links.
  // NOTE: currently a personal number and PUBLICLY visible/clickable on the
  // live site — swap for the business line here when ready (single source).
  whatsapp: '27722375833',
  // Thin dismissible bar above the nav. Set to '' to hide it entirely.
  announcement: 'Currently booking new projects — limited availability.',
  address: {
    line1: '',
    line2: '',
    country: 'South Africa',
  },
  // Real profiles only — template placeholders (bare linkedin.com etc.) removed.
  // Add each URL when the account exists; the footer hides empty ones.
  socials: {
    linkedin: '',
    x: '',
    github: '',
    instagram: '',
  },
} as const

/**
 * Build a production-absolute, trailing-slashed canonical URL for a route.
 * Each page must set its own canonical via `alternates` — otherwise every page
 * inherits the root layout's canonical and Google treats them as duplicates of
 * the homepage. `siteConfig.url` is always the production origin+basePath, so
 * these are correct even in local builds (canonicals must be prod-absolute).
 */
export function canonicalFor(path = '/'): string {
  const base = siteConfig.url.replace(/\/$/, '')
  const clean = `/${path}`.replace(/\/{2,}/g, '/').replace(/\/$/, '')
  return `${base}${clean}/`
}

/** Absolute URL of the OG/Twitter share image (basePath-safe, prod-absolute). */
export const ogImageUrl = `${siteConfig.url.replace(/\/$/, '')}/opengraph-image`

/** wa.me click-to-chat link with a friendly prefilled message (empty if unset). */
export const whatsappHref = siteConfig.whatsapp
  ? `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
      "Hi Revan, I'd like to chat about digitising my operations.",
    )}`
  : ''

export type NavItem = { label: string; href: string }

export const primaryNav: NavItem[] = [
  { label: 'Services', href: '/#services' },
  { label: 'Approach', href: '/#journey' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
]

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: 'Services',
    links: [
      { label: 'Digital Strategy', href: '/#services' },
      { label: 'AI & Automation', href: '/#services' },
      { label: 'Software Development', href: '/#services' },
      { label: 'Digital Presence', href: '/#services' },
      { label: 'Ongoing Support', href: '/#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Approach', href: '/#journey' },
      { label: 'Work', href: '/#work' },
      { label: 'About', href: '/#about' },
      { label: 'Industries', href: '/#industries' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Insights', href: '/blog' },
      { label: 'Guides & Tools', href: '/resources' },
      { label: 'Company Profile', href: '/resources' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
]
