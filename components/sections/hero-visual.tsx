'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Activity, Bot, Check, Cpu, Workflow, Zap } from 'lucide-react'

const float = (delay: number, y = 10) => ({
  initial: { y: 0 },
  animate: { y: [0, -y, 0] },
  transition: { duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay },
})

/**
 * Abstract "operations" dashboard: an analytics panel, a live workflow graph,
 * automation pulse and AI node — the kind of systems Helix builds. Built with
 * layered DOM + SVG so it stays crisp, themeable and dependency-free.
 */
export function HeroVisual() {
  const reduce = useReducedMotion()
  const wrap = (delay: number, y?: number) =>
    reduce ? {} : float(delay, y)

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* Ambient glow */}
      <div className="accent-glow absolute inset-0 -z-10 scale-125 blur-2xl" />

      {/* Main analytics card */}
      <motion.div
        {...wrap(0, 8)}
        className="absolute left-1/2 top-1/2 z-20 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-line bg-surface p-5 shadow-soft-lg"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-accent">
              <Activity className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-xs font-medium">Operations overview</p>
              <p className="text-[10px] text-subtle">Live · updated now</p>
            </div>
          </div>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent">
            +28%
          </span>
        </div>

        {/* Area chart */}
        <div className="mt-4">
          <svg viewBox="0 0 300 110" className="w-full" fill="none">
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.28" />
                <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0 82 C 40 78, 55 60, 90 58 S 150 70, 185 44 S 250 20, 300 14"
              stroke="rgb(var(--accent))"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={reduce ? undefined : { pathLength: 0 }}
              whileInView={reduce ? undefined : { pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            />
            <path
              d="M0 82 C 40 78, 55 60, 90 58 S 150 70, 185 44 S 250 20, 300 14 L 300 110 L 0 110 Z"
              fill="url(#area)"
            />
          </svg>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu'].map((d) => (
              <span key={d} className="text-center text-[9px] text-subtle">
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* Mini stat rows */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[
            { k: 'Automations', v: '1,284' },
            { k: 'Response time', v: '0.8s' },
          ].map((s) => (
            <div key={s.k} className="rounded-xl border border-line bg-surface-2 p-2.5">
              <p className="text-[10px] text-subtle">{s.k}</p>
              <p className="text-sm font-semibold">{s.v}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Floating: AI agent node */}
      <motion.div
        {...wrap(1.2, 14)}
        className="absolute -left-1 top-6 z-10 w-[46%] rounded-2xl border border-line bg-surface p-3.5 shadow-soft sm:-left-3"
      >
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-fg text-bg">
            <Bot className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <p className="text-xs font-medium">AI Assistant</p>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-surface-2" />
          <div className="h-1.5 w-[72%] rounded-full bg-surface-2" />
          <div className="h-1.5 w-[86%] rounded-full bg-accent/40" />
        </div>
      </motion.div>

      {/* Floating: automation pulse */}
      <motion.div
        {...wrap(0.6, 12)}
        className="absolute -right-1 top-16 z-30 w-[42%] rounded-2xl border border-line bg-surface p-3.5 shadow-soft sm:-right-3"
      >
        <div className="flex items-center justify-between">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent-soft text-accent">
            <Zap className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <span className="relative flex h-2.5 w-2.5">
            {!reduce && (
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
        </div>
        <p className="mt-2 text-xs font-medium">Workflow running</p>
        <p className="text-[10px] text-subtle">3 steps · automated</p>
      </motion.div>

      {/* Floating: workflow chip */}
      <motion.div
        {...wrap(1.8, 12)}
        className="absolute -left-2 bottom-10 z-30 flex items-center gap-2 rounded-2xl border border-line bg-surface px-3.5 py-2.5 shadow-soft sm:-left-4"
      >
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent-soft text-accent">
          <Workflow className="h-4 w-4" strokeWidth={1.8} />
        </span>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {i < 2 && <span className="h-px w-4 bg-line" />}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Floating: integration done */}
      <motion.div
        {...wrap(2.2, 10)}
        className="absolute -right-2 bottom-16 z-30 flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 shadow-soft sm:-right-4"
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-accent-contrast">
          <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
        </span>
        <span className="text-xs font-medium">Integrated</span>
      </motion.div>

      {/* Decorative rotating ring */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-line" />
        <span className="absolute left-1/2 top-0 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-line bg-surface shadow-soft">
          <Cpu className="h-4 w-4 text-accent" strokeWidth={1.8} />
        </span>
      </div>
    </div>
  )
}
