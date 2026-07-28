'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { heroStats } from '@/lib/content'
import { HeroVisual } from './hero-visual'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export function Hero() {
  const reduce = useReducedMotion()
  const motionProps = reduce
    ? {}
    : { variants: container, initial: 'hidden' as const, animate: 'show' as const }
  const childProps = reduce ? {} : { variants: item }

  return (
    <section className="relative overflow-hidden pt-40 sm:pt-44 lg:pt-48">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-line-grid opacity-[0.5] mask-fade-b" />
        <div className="accent-glow absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 blur-2xl" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <motion.div className="flex flex-col items-start gap-6" {...motionProps}>
            <motion.h1
              {...childProps}
              className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              We digitise the work still running on{' '}
              <span className="gradient-text">paper and spreadsheets</span>
            </motion.h1>

            <motion.p
              {...childProps}
              className="max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
            >
              Custom web and mobile apps, automation and AI — from digital forms and WhatsApp workflows to
              live dashboards that finally give you a clear view of your business. Built by an engineer who
              has shipped them at enterprise scale.
            </motion.p>

            <motion.div {...childProps} className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/#contact" size="lg" className="hover:translate-y-0 hover:scale-[1.03]">
                Book a discovery call
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
            </motion.div>

            <motion.p {...childProps} className="text-sm text-subtle">
              No obligation. A 30-minute call to explore where technology can help.
            </motion.p>

            <motion.dl
              {...childProps}
              className="mt-2 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-line pt-6"
            >
              {heroStats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {s.value}
                  </dd>
                  <p className="text-xs leading-snug text-muted">{s.label}</p>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, scale: 0.94 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
