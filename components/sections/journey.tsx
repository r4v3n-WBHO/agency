'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Icon } from '@/components/ui/icon'
import { journey } from '@/lib/content'

export function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 65%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section id="journey" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title="Your digital transformation journey"
          description="A clear, proven path from first conversation to continuous improvement — with your team involved at every step."
        />

        <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
          {/* Track */}
          <div className="absolute bottom-0 left-[27px] top-2 w-px bg-line md:left-1/2 md:-translate-x-1/2" />
          {/* Progress fill */}
          <motion.div
            className="absolute left-[27px] top-2 w-px origin-top bg-accent md:left-1/2 md:-translate-x-1/2"
            style={{ scaleY: reduce ? 1 : progress, bottom: 0 }}
          />

          <ol className="space-y-8 md:space-y-2">
            {journey.map((step, i) => {
              const left = i % 2 === 0
              return (
                <li
                  key={step.number}
                  className="relative grid grid-cols-[56px_1fr] items-start gap-4 md:grid-cols-2 md:gap-8"
                >
                  {/* Node */}
                  <div className="absolute left-[14px] top-1 z-10 md:left-1/2 md:-translate-x-1/2">
                    <motion.span
                      initial={reduce ? undefined : { scale: 0, opacity: 0 }}
                      whileInView={reduce ? undefined : { scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="grid h-7 w-7 place-items-center rounded-full border border-line bg-surface text-accent shadow-soft"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    </motion.span>
                  </div>

                  {/* Card — alternating sides on desktop */}
                  <motion.div
                    initial={reduce ? undefined : { opacity: 0, y: 24 }}
                    whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={`col-start-2 md:py-6 ${
                      left ? 'md:col-start-1 md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'
                    }`}
                  >
                    <div className="group rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-soft-lg">
                      <div className={`flex items-center gap-3 ${left ? 'md:flex-row-reverse' : ''}`}>
                        <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-surface-2 text-accent transition-colors group-hover:border-accent/30">
                          <Icon name={step.icon} className="h-5 w-5" />
                        </span>
                        <div className={left ? 'md:text-right' : ''}>
                          <span className="font-display text-xs font-semibold tracking-widest text-accent">
                            {step.number}
                          </span>
                          <h3 className="font-display text-lg font-semibold tracking-tight">{step.title}</h3>
                        </div>
                      </div>
                      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">{step.description}</p>
                    </div>
                  </motion.div>

                  {/* Faded echo filling the opposite side on desktop */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none hidden md:flex md:items-center md:py-6 ${
                      left ? 'md:col-start-2 md:justify-start md:pl-12' : 'md:col-start-1 md:justify-end md:pr-12'
                    }`}
                  >
                    <div className={`flex items-center gap-4 ${left ? '' : 'flex-row-reverse'}`}>
                      <span className="select-none font-display text-7xl font-bold leading-none text-fg/[0.06]">
                        {step.number}
                      </span>
                      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-dashed border-line text-accent/30">
                        <Icon name={step.icon} className="h-6 w-6" />
                      </span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </Container>
    </section>
  )
}
