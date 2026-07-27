import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-line-grid opacity-40 mask-fade-b" />
        <div className="accent-glow absolute left-1/2 top-1/3 h-[420px] w-[720px] -translate-x-1/2 blur-2xl" />
      </div>
      <Container>
        <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
          <span className="font-display text-7xl font-semibold tracking-tight gradient-text sm:text-8xl">404</span>
          <h1 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            This page took a different path
          </h1>
          <p className="text-pretty text-muted">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.
          </p>
          <Button href="/" size="lg">
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Button>
        </div>
      </Container>
    </section>
  )
}
