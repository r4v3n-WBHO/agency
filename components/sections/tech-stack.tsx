import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { techStack } from '@/lib/content'

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  // Duplicate the list so the marquee can loop seamlessly at -50%.
  const loop = [...items, ...items]
  return (
    <div className="group flex overflow-hidden">
      <div
        className="flex shrink-0 items-center gap-3 pr-3 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {loop.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium shadow-soft transition-colors hover:border-accent/30"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

export function TechStack() {
  const mid = Math.ceil(techStack.length / 2)
  return (
    <section id="tech" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Technology stack"
          title="Modern tools, chosen with intent"
          description="We work across a deliberately modern stack. We pick the right tool for the job — never the other way around."
        />
      </Container>

      <div className="mask-fade-edges relative mt-14 flex flex-col gap-4">
        <Row items={techStack.slice(0, mid)} />
        <Row items={techStack.slice(mid)} reverse />
      </div>
    </section>
  )
}
