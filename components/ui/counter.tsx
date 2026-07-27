'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/**
 * Counts up to `value` once scrolled into view.
 *
 * SEO / no-JS safe: the real value is what renders on the server and on the
 * initial client render, so crawlers and no-script visitors see the true
 * number. The count-up is a progressive enhancement layered on top.
 */
export function Counter({
  value,
  suffix = '',
  prefix = '',
  duration = 1600,
  className,
}: {
  value: number
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(value) // SSR + hydration render the real value
  const started = useRef(false)

  // On the client (motion allowed), arm the animation by resetting to 0.
  // This runs after hydration so there's no markup mismatch; off-screen
  // counters reset while nobody's looking, then count up on entry.
  useEffect(() => {
    if (reduce) return
    setDisplay(0)
  }, [reduce])

  useEffect(() => {
    if (reduce || !inView || started.current) return
    started.current = true
    let raf = 0
    let start: number | null = null
    const step = (t: number) => {
      if (start === null) start = t
      const progress = Math.min((t - start) / duration, 1)
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress) // easeOutExpo
      setDisplay(Math.round(eased * value))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration, reduce])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
