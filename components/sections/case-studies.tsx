import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Counter } from '@/components/ui/counter'
import { caseStudies } from '@/lib/content'
import { cn } from '@/lib/utils'

export function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Case studies"
          title="Outcomes we're proud of"
          description="Placeholder engagements shown for illustration. Real numbers, once yours are live, tell the story far better than we can."
        />

        <div className="mt-14 flex flex-col gap-6">
          {caseStudies.map((cs, i) => {
            const flip = i % 2 === 1
            return (
              <Reveal key={cs.company} delay={0.04}>
                <article className="group grid overflow-hidden rounded-4xl border border-line bg-surface shadow-soft transition-all duration-500 ease-out-expo hover:shadow-soft-lg lg:grid-cols-2">
                  {/* Visual / metric panel */}
                  <div
                    className={cn(
                      'relative flex min-h-[280px] items-center justify-center overflow-hidden p-10',
                      flip && 'lg:order-2',
                    )}
                  >
                    <div className={cn('absolute inset-0 bg-gradient-to-br', cs.accent)} />
                    <div className="absolute inset-0 bg-dot-grid opacity-40" />
                    <div className="relative text-center">
                      <p className="font-display text-6xl font-semibold tracking-tight sm:text-7xl">
                        <Counter value={parseInt(cs.metric.value, 10)} suffix={cs.metric.value.replace(/[0-9]/g, '')} />
                      </p>
                      <p className="mx-auto mt-2 max-w-[16ch] text-pretty text-sm text-muted">{cs.metric.label}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center gap-5 p-8 sm:p-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                          {cs.sector}
                        </span>
                        <h3 className="font-display text-2xl font-semibold tracking-tight">{cs.company}</h3>
                      </div>
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Challenge</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{cs.challenge}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Solution</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{cs.solution}</p>
                      </div>
                    </div>

                    <div className="flex gap-6 border-t border-line pt-5">
                      {cs.secondary.map((m) => (
                        <div key={m.label}>
                          <p className="font-display text-xl font-semibold">{m.value}</p>
                          <p className="text-xs text-muted">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
