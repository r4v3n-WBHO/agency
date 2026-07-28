'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Icon } from '@/components/ui/icon'
import { Button } from '@/components/ui/button'
import { solutions } from '@/lib/content'
import { cn } from '@/lib/utils'

export function FeaturedSolutions() {
  const [active, setActive] = useState(0)
  const current = solutions[active]

  return (
    <section id="solutions" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured solutions"
          title="Practical systems, real outcomes"
          description="A selection of solutions we build often. Each one starts with a business problem — not a technology."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
          {/* Selector list */}
          <Reveal className="min-w-0">
            <div
              data-lenis-prevent
              className="flex min-w-0 max-w-full gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {solutions.map((s, i) => {
                const isActive = i === active
                return (
                  <button
                    key={s.title}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={cn(
                      'group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 lg:w-full',
                      isActive
                        ? 'border-accent/30 bg-surface shadow-soft'
                        : 'border-line bg-surface-2 hover:bg-surface',
                    )}
                  >
                    <span
                      className={cn(
                        'grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors',
                        isActive ? 'border-accent/30 bg-accent-soft text-accent' : 'border-line text-muted',
                      )}
                    >
                      <Icon name={s.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className={cn('whitespace-nowrap text-sm font-medium lg:whitespace-normal', !isActive && 'text-muted')}>
                      {s.title}
                    </span>
                    <ArrowRight
                      className={cn(
                        'ml-auto hidden h-4 w-4 shrink-0 transition-all lg:block',
                        isActive ? 'translate-x-0 text-accent opacity-100' : '-translate-x-1 opacity-0',
                      )}
                    />
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={0.08} className="h-full min-w-0">
            <div className="relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-4xl border border-line bg-surface p-8 shadow-soft sm:p-10">
              <div className="accent-glow absolute -right-16 -top-16 h-64 w-64 blur-2xl" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-1 flex-col justify-center gap-6"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-surface-2 text-accent">
                    <Icon name={current.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{current.title}</h3>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">The problem</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{current.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Our solution</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{current.solution}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {current.benefits.map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium"
                      >
                        <Check className="h-3 w-3 text-accent" strokeWidth={2.6} />
                        {b}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Button href="/#contact" variant="secondary" size="sm">
                      Discuss a solution like this
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
