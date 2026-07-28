import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/page-hero'
import { canonicalFor } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Guides, tools and our company profile — practical resources for your digital transformation.',
  alternates: { canonical: canonicalFor('/resources') },
}

export default function ResourcesPage() {
  return (
    <PageHero
      eyebrow="Resources"
      title="Practical tools & guides"
      description="Free guides and tools to help you plan your digital transformation are in the works. Check back soon, or get in touch if there's something specific you'd find useful."
    />
  )
}
