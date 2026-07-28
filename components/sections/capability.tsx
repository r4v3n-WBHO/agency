import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Icon } from '@/components/ui/icon'
import { flagship } from '@/lib/content'

/** A single, real capability example — anonymised and attributed to the
 *  founder's experience, not presented as a client the firm served. Replaces
 *  the removed placeholder case-studies section with one honest proof point. */
export function Capability() {
  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={flagship.eyebrow}
          title="Proof, not promises"
          description="One example of the kind of system we build — drawn from real, enterprise-scale experience."
        />

        <Reveal className="mt-14">
          <article className="overflow-hidden rounded-4xl border border-line bg-surface shadow-soft">
            <div className="grid gap-px bg-line lg:grid-cols-2">
              {/* Problem */}
              <div className="bg-surface p-8 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {flagship.sector}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{flagship.title}</h3>
                <div className="mt-6 space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">The problem</p>
                    <p className="mt-1.5 leading-relaxed text-muted">{flagship.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">What we built</p>
                    <p className="mt-1.5 leading-relaxed text-muted">{flagship.build}</p>
                  </div>
                </div>
              </div>

              {/* Outcomes */}
              <div className="flex flex-col justify-center gap-4 bg-surface p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">The outcome</p>
                <ul className="flex flex-col gap-3">
                  {flagship.outcomes.map((o) => (
                    <li key={o.text} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                        <Icon name={o.icon} className="h-4 w-4" />
                      </span>
                      <span className="text-sm leading-relaxed">{o.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Honest disclosure */}
            <p className="border-t border-line bg-surface-2 px-8 py-4 text-xs text-subtle sm:px-10">
              {flagship.disclosure}
            </p>
          </article>
        </Reveal>
      </Container>
    </section>
  )
}
