import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Icon } from '@/components/ui/icon'
import { Counter } from '@/components/ui/counter'
import { whyChooseUs } from '@/lib/content'
import { Layers } from 'lucide-react'

const layers = [
  { icon: 'globe', label: 'Experience layer', sub: 'Web, mobile & interfaces' },
  { icon: 'code', label: 'Application logic', sub: 'APIs & services' },
  { icon: 'sparkles', label: 'Automation & AI', sub: 'Agents & workflows' },
  { icon: 'boxes', label: 'Data foundation', sub: 'Clean, connected data' },
] as const

const visualStats = [
  { value: 99, suffix: '.9%', label: 'Uptime target' },
  { value: 100, suffix: '%', label: 'Custom-built' },
  { value: 20, suffix: '+', label: 'Integrations' },
]

function WhyVisual() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-4xl border border-line bg-surface p-6 shadow-soft sm:p-8">
      <div className="accent-glow absolute -right-10 -top-10 h-72 w-72 blur-2xl" />
      <div className="relative flex h-full flex-col gap-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
              <Layers className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-sm font-semibold">Systems that scale</p>
              <p className="text-xs text-subtle">Architected in layers</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Live
          </span>
        </div>

        {/* Layered architecture graphic */}
        <div className="flex flex-1 animate-float-slow flex-col justify-center gap-2.5">
          {layers.map((l) => (
            <div
              key={l.label}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface-2 p-3"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent">
                <Icon name={l.icon} className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{l.label}</p>
                <p className="truncate text-[11px] text-subtle">{l.sub}</p>
              </div>
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2.5">
          {visualStats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-line bg-surface-2 p-3">
              <p className="font-display text-xl font-semibold sm:text-2xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-0.5 text-[11px] leading-tight text-muted">{s.label}</p>
            </div>
          ))}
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
