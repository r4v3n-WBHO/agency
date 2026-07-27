import { ArrowRight, CalendarClock } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Reveal } from '@/components/ui/reveal'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/site'

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-4xl border border-line bg-fg px-6 py-16 text-center sm:px-12 sm:py-20">
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/2 top-0 h-72 w-[720px] -translate-x-1/2 rounded-full bg-accent/25 blur-[100px]" />
              <div className="absolute inset-0 bg-dot-grid opacity-[0.15]" />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-bg/15 bg-bg/10 px-3 py-1.5 text-xs font-medium text-bg/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Available for new projects
            </span>

            <h2 className="mx-auto mt-6 max-w-2xl text-balance font-display text-4xl font-semibold tracking-tight text-bg sm:text-5xl">
              Ready to modernise your business?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-bg/70 sm:text-lg">
              Let&apos;s talk about where technology can save time, reduce errors and help you grow. No
              obligation, no jargon — just a practical conversation.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/#contact"
                size="lg"
                className="bg-bg text-fg hover:bg-bg/90"
              >
                <CalendarClock className="h-4 w-4" />
                Book a discovery call
              </Button>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-bg/80 transition-colors hover:text-bg"
              >
                or email {siteConfig.email}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
