import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Icon } from '@/components/ui/icon'
import { industries } from '@/lib/content'

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title="Experience across sectors"
          description="The tools change, the discipline does not. We have delivered transformation for businesses in a wide range of industries."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {industries.map((industry, i) => (
            <Reveal key={industry.name} delay={(i % 3) * 0.06}>
              <div className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-line bg-surface p-5 shadow-soft transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-soft-lg">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-surface-2 text-accent transition-colors duration-500 group-hover:border-accent/30 group-hover:bg-accent-soft">
                  <Icon name={industry.icon} className="h-6 w-6" />
                </span>
                <span className="font-medium">{industry.name}</span>
                <span className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-accent-soft opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
