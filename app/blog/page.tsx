import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/page-hero'
import { canonicalFor } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Practical thinking on digital transformation, automation and building software that lasts. Coming soon.',
  alternates: { canonical: canonicalFor('/blog') },
}

export default function BlogPage() {
  return (
    <PageHero
      eyebrow="Insights"
      title="Ideas worth your time"
      description="Clear, practical writing on technology and business — no buzzwords. We're preparing our first articles now; check back soon."
    />
  )
}
