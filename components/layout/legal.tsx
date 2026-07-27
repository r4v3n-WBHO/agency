import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Reveal } from '@/components/ui/reveal'

export type LegalSection = { heading: string; body: string[] }

/** Shared layout for legal / policy pages (Privacy, Terms). */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}) {
  return (
    <section className="relative pb-24 pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-line-grid opacity-30 mask-fade-b" />
      </div>
      <Container className="max-w-3xl">
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>
        </Reveal>
        <Reveal delay={0.05} className="mt-6">
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 text-sm text-subtle">Last updated {updated}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 text-pretty leading-relaxed text-muted">{intro}</p>
        </Reveal>

        <div className="mt-10 rounded-2xl border border-line bg-accent-soft/40 p-4 text-sm text-muted">
          This is placeholder policy content for demonstration. Replace it with your own
          legally reviewed policy before launch.
        </div>

        <div className="mt-10 flex flex-col gap-8">
          {sections.map((s, i) => (
            <Reveal key={s.heading} delay={i * 0.04}>
              <div className="flex flex-col gap-3">
                <h2 className="font-display text-xl font-semibold tracking-tight">{s.heading}</h2>
                {s.body.map((p, j) => (
                  <p key={j} className="text-pretty leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
