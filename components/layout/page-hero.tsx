import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Button } from '@/components/ui/button'

/** Reusable inner-page hero for placeholder routes (blog, careers, resources). */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative overflow-hidden pb-24 pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-line-grid opacity-40 mask-fade-b" />
        <div className="accent-glow absolute -top-20 left-1/2 h-[420px] w-[720px] -translate-x-1/2 blur-2xl" />
      </div>
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-pretty text-lg leading-relaxed text-muted">{description}</p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-col gap-3 sm:flex-row">
            <Button href="/#contact" size="lg">
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4" />
              Back home
            </Link>
          </Reveal>
          {children && <div className="mt-6 w-full">{children}</div>}
        </div>
      </Container>
    </section>
  )
}
