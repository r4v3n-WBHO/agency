import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/page-hero'
import { Reveal } from '@/components/ui/reveal'
import { canonicalFor } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Practical thinking on digital transformation, automation and building software that lasts. Coming soon.',
  alternates: { canonical: canonicalFor('/blog') },
}

// Placeholder posts — a headless CMS will populate this list later.
const upcoming = [
  { tag: 'Automation', title: 'When to automate a process — and when not to', read: '6 min' },
  { tag: 'Strategy', title: 'A practical framework for digital transformation', read: '8 min' },
  { tag: 'AI', title: 'Using AI assistants without the hype', read: '5 min' },
]

export default function BlogPage() {
  return (
    <PageHero
      eyebrow="Insights"
      title="Ideas worth your time"
      description="Clear, practical writing on technology and business — no buzzwords. Our first articles are on the way."
    >
      <div className="mx-auto mt-4 grid max-w-3xl gap-3 text-left">
        {upcoming.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.08}>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 shadow-soft">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{post.tag}</span>
                <p className="mt-1 font-medium">{post.title}</p>
              </div>
              <span className="shrink-0 text-xs text-subtle">{post.read}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </PageHero>
  )
}
