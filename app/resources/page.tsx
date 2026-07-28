import type { Metadata } from 'next'
import { Download, FileText, BookOpen, Wrench } from 'lucide-react'
import { PageHero } from '@/components/layout/page-hero'
import { Reveal } from '@/components/ui/reveal'
import { canonicalFor } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Guides, tools and our company profile — practical resources for your digital transformation.',
  alternates: { canonical: canonicalFor('/resources') },
}

const resources = [
  { icon: FileText, title: 'Company Profile', desc: 'A one-page overview of who we are and how we work.', cta: 'Download PDF' },
  { icon: BookOpen, title: 'Transformation Guide', desc: 'A practical starter guide to digitising your operations.', cta: 'Read guide' },
  { icon: Wrench, title: 'Readiness Checklist', desc: 'Assess how ready your business is for automation.', cta: 'Open checklist' },
]

export default function ResourcesPage() {
  return (
    <PageHero
      eyebrow="Resources"
      title="Practical tools & guides"
      description="Free resources to help you plan your digital transformation. Downloadable versions are on the way."
    >
      <div className="mx-auto mt-4 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
        {resources.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08}>
            <div className="group flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-soft-lg">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                <r.icon className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <div>
                <p className="font-medium">{r.title}</p>
                <p className="mt-1 text-sm text-muted">{r.desc}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-fg transition-colors group-hover:text-accent">
                <Download className="h-4 w-4" />
                {r.cta}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </PageHero>
  )
}
