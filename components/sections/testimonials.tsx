'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { testimonials } from '@/lib/content'
import { cn } from '@/lib/utils'

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const [paused, setPaused] = useState(false)
  const count = testimonials.length

  const go = useCallback(
    (next: number) => {
      setState(([prev]) => {
        const wrapped = (next + count) % count
        return [wrapped, next > prev ? 1 : -1]
      })
    },
    [count],
  )

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setState(([prev]) => [(prev + 1) % count, 1]), 6000)
    return () => clearInterval(t)
  }, [paused, count])

  const active = testimonials[index]

  return (
    <section id="testimonials" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say"
          description="A few words from the businesses we've partnered with. Names and companies are placeholders."
        />

        <Reveal className="mt-14">
          <div
            className="relative mx-auto max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative overflow-hidden rounded-4xl border border-line bg-surface p-8 shadow-soft sm:p-12">
              <Quote className="absolute right-8 top-8 h-16 w-16 text-accent-soft" strokeWidth={1} />
              <div className="relative min-h-[220px] sm:min-h-[180px]">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.figure
                    key={index}
                    custom={dir}
                    initial={{ opacity: 0, x: dir >= 0 ? 40 : -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir >= 0 ? -40 : 40 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <blockquote className="text-balance font-display text-xl font-medium leading-relaxed tracking-tight sm:text-2xl">
                      &ldquo;{active.quote}&rdquo;
                    </blockquote>
                    <figcaption className="flex items-center gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-fg font-semibold text-bg">
                        {active.initials}
                      </span>
                      <div>
                        <p className="font-medium">{active.name}</p>
                        <p className="text-sm text-muted">
                          {active.role}, {active.company}
                        </p>
                      </div>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    aria-label={`Show testimonial ${i + 1}`}
                    onClick={() => go(i)}
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-300',
                      i === index ? 'w-8 bg-accent' : 'w-1.5 bg-line hover:bg-subtle',
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  aria-label="Previous testimonial"
                  onClick={() => go(index - 1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface transition-colors hover:bg-surface-2"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
                </button>
                <button
                  aria-label="Next testimonial"
                  onClick={() => go(index + 1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface transition-colors hover:bg-surface-2"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
