'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Play, Star } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { Magnetic } from '@/components/ui/magnetic'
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
    <section className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-line-grid opacity-[0.5] mask-fade-b" />
        <div className="accent-glow absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 blur-2xl" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <motion.div className="flex flex-col items-start gap-6" {...motionProps}>
            <motion.div {...childProps}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted">
                <span className="flex -space-x-1">
                  {[0, 1, 2].map((i) => (
                    <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                  ))}
                </span>
                Trusted by ambitious businesses
              </span>
            </motion.div>

            <motion.h1
              {...childProps}
              className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Transforming businesses through <span className="gradient-text">technology</span>
            </motion.h1>

            <motion.p
              {...childProps}
              className="max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
            >
              We design digital experiences, automate operations, build intelligent software, and help
              businesses grow through practical digital transformation.
            </motion.p>

            <motion.div {...childProps} className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <Button href="/#contact" size="lg">
                  Book a discovery call
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Button>
              </Magnetic>
              <Magnetic strength={0.25}>
                <Button href="/#case-studies" variant="secondary" size="lg">
                  <Play className="h-4 w-4 fill-current" />
                  View our work
                </Button>
              </Magnetic>
            </motion.div>

            <motion.p {...childProps} className="text-sm text-subtle">
              No obligation. A 30-minute call to explore where technology can help.
            </motion.p>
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
