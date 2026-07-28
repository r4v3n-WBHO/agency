/**
 * Site-wide configuration. Centralised so branding, contact details and
 * navigation can be swapped without touching component code — and so a
 * headless CMS can later hydrate these values at build time.
 */
export const siteConfig = {
  name: 'Helix',
  legalName: 'Helix Digital Transformation',
  tagline: 'Transforming Businesses Through Technology',
  description:
    'Helix is a digital transformation consultancy. We design digital experiences, automate operations, build intelligent software, and help businesses grow through practical digital transformation.',
  // Live (temporary) deployment URL. Replace with the production domain once
  // a custom domain is connected — canonical, sitemap and JSON-LD use this.
  url: 'https://r4v3n-wbho.github.io/agency',
  locale: 'en_ZA',
  email: 'hello@helix.example.com',
  phone: '+27 21 000 0000',
  phoneHref: 'tel:+27210000000',
  address: {
    line1: 'The Foundry, 1 Harbour Road',
    line2: 'Cape Town, 8001',
    country: 'South Africa',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/',
    x: 'https://x.com/',
    github: 'https://github.com/',
    instagram: 'https://www.instagram.com/',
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

export type NavItem = { label: string; href: string }

export const primaryNav: NavItem[] = [
  { label: 'Services', href: '/#services' },
  { label: 'Approach', href: '/#journey' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Work', href: '/#case-studies' },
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
      { label: 'Case Studies', href: '/#case-studies' },
      { label: 'Industries', href: '/#industries' },
      { label: 'Careers', href: '/careers' },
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
