import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Icon } from '@/components/ui/icon'
import { Counter } from '@/components/ui/counter'
import { whyChooseUs } from '@/lib/content'
import { Layers } from 'lucide-react'

function WhyVisual() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-4xl border border-line bg-surface p-8 shadow-soft">
      <div className="accent-glow absolute -right-10 -top-10 h-72 w-72 blur-2xl" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent">
            <Layers className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <span className="text-sm font-medium">Systems that scale</span>
        </div>

        {/* Layered architecture graphic */}
        <div className="relative mx-auto flex w-full max-w-xs flex-1 items-center justify-center">
          <div className="relative w-full">
            {[
              { w: 'w-full', label: 'Experience layer', delay: 'animation-delay-0' },
              { w: 'w-[86%]', label: 'Application logic', delay: '' },
              { w: 'w-[72%]', label: 'Automation & AI', delay: '' },
              { w: 'w-[58%]', label: 'Data foundation', delay: '' },
            ].map((row, i) => (
              <div
                key={row.label}
                className={`animate-float-slow ${row.w} mx-auto mb-3 flex items-center justify-between rounded-2xl border border-line bg-surface-2 px-4 py-3 shadow-soft`}
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                <span className="text-xs font-medium">{row.label}</span>
                <span className="h-2 w-2 rounded-full bg-accent" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-line bg-surface-2 p-4">
            <p className="font-display text-2xl font-semibold">
              <Counter value={99} suffix=".9%" />
            </p>
            <p className="text-xs text-muted">Uptime target</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-2 p-4">
            <p className="font-display text-2xl font-semibold">
              <Counter value={100} suffix="%" />
            </p>
            <p className="text-xs text-muted">Custom-built</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function WhyChooseUs() {
  return (
    <section id="why" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <WhyVisual />
          </Reveal>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Reveal>
                <Eyebrow>Why choose us</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {whyChooseUs.heading}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-xl text-pretty leading-relaxed text-muted sm:text-lg">
                  {whyChooseUs.subheading}
                </p>
              </Reveal>
            </div>

            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {whyChooseUs.reasons.map((r, i) => (
                <Reveal key={r.title} delay={i * 0.06} className="flex gap-3.5">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent">
                    <Icon name={r.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{r.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{r.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
