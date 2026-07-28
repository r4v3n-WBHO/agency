import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/page-hero'
import { Reveal } from '@/components/ui/reveal'
import { canonicalFor } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join a team that solves real business problems through technology. Open roles coming soon.',
  alternates: { canonical: canonicalFor('/careers') },
}

const roles = [
  { title: 'Senior Full-Stack Engineer', type: 'Full-time · Remote / Cape Town' },
  { title: 'Automation & AI Specialist', type: 'Full-time · Remote' },
  { title: 'Product Designer', type: 'Full-time · Hybrid' },
]

export default function CareersPage() {
  return (
    <PageHero
      eyebrow="Careers"
      title="Build things that matter"
      description="We're a small team that cares deeply about craft and outcomes. We're not actively hiring right now — but we always want to meet good people."
    >
      <div className="mx-auto mt-4 grid max-w-3xl gap-3 text-left">
        {roles.map((role, i) => (
          <Reveal key={role.title} delay={i * 0.08}>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 shadow-soft">
              <div>
                <p className="font-medium">{role.title}</p>
                <p className="mt-0.5 text-sm text-muted">{role.type}</p>
              </div>
              <span className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-subtle">
                Coming soon
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </PageHero>
  )
}
