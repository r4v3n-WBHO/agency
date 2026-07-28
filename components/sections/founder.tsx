import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { founder } from '@/lib/content'

/** The founder section — the primary trust anchor for a young firm. A real
 *  person, named, with real credentials, rather than an anonymous "we". */
export function Founder() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="The founder"
          title="A senior engineer, hands on your project"
          description="No account managers, no hand-offs. You work directly with the person building your systems."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Identity card */}
          <Reveal>
            <div className="flex h-full flex-col items-start gap-5 rounded-4xl border border-line bg-surface p-8 shadow-soft">
              {/* Photo placeholder — swap for a real portrait when ready. Initials
                  avatar is honest interim (no stock face). */}
              <span className="grid h-20 w-20 place-items-center rounded-3xl bg-fg font-display text-2xl font-semibold text-bg">
                {founder.initials}
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{founder.name}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{founder.title}</p>
              </div>
              <dl className="mt-1 flex flex-col gap-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Works in</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {founder.tools.map((t) => (
                      <span key={t} className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs text-muted">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Languages</dt>
                  <dd className="mt-1 text-muted">{founder.languages.join(' · ')}</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Bio + skills */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-center gap-6">
              <div className="flex flex-col gap-4">
                {founder.bio.map((para, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? 'text-pretty text-lg leading-relaxed'
                        : 'text-pretty leading-relaxed text-muted'
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Core stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {founder.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium shadow-soft"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
