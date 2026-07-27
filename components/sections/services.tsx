'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { Icon } from '@/components/ui/icon'
import { services, type Service } from '@/lib/content'
import { cn } from '@/lib/utils'

function ServiceCard({ service, className, featured }: { service: Service; className?: string; featured?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-soft-lg sm:p-8',
        className,
      )}
    >
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(340px circle at var(--mx) var(--my), var(--accent-soft), transparent 65%)',
        }}
      />

      <div className="relative flex flex-1 flex-col">
        <div className="mb-5 flex items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface-2 text-accent transition-colors duration-500 group-hover:border-accent/30">
            <Icon name={service.icon} className="h-6 w-6" />
          </span>
          <ArrowUpRight className="h-5 w-5 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>

        <h3 className="font-display text-xl font-semibold tracking-tight">{service.title}</h3>
        <p className="mt-2 max-w-md text-pretty text-sm leading-relaxed text-muted">{service.description}</p>

        <ul className={cn('mt-5 gap-x-4 gap-y-2', featured ? 'grid grid-cols-2' : 'flex flex-col')}>
          {service.points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-sm text-muted">
              <Check className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={2.4} />
              {p}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            Learn more
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="One partner, from strategy to support"
          description="We solve business problems through technology. These are the capabilities we bring — used together, and always in service of a clear outcome."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          <Reveal className="lg:col-span-3">
            <ServiceCard service={services[0]} featured className="h-full" />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-3">
            <ServiceCard service={services[1]} featured className="h-full" />
          </Reveal>
          {services.slice(2).map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08} className="lg:col-span-2">
              <ServiceCard service={s} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
