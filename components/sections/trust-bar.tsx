import { Container } from '@/components/ui/container'
import { Counter } from '@/components/ui/counter'
import { Reveal } from '@/components/ui/reveal'
import { stats } from '@/lib/content'

export function TrustBar() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-subtle">
            Trusted by ambitious businesses across industries
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="flex flex-col items-center justify-center gap-1 bg-surface px-4 py-8 text-center"
            >
              <span className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="text-sm text-muted">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
