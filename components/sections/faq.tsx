import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { faqs } from '@/lib/content'
import { ArrowRight } from 'lucide-react'

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Questions, answered
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-pretty leading-relaxed text-muted">
                Everything you need to know before we talk. Can&apos;t find what you&apos;re looking for?
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <Button href="/#contact" variant="secondary" size="md">
                Ask us directly
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
