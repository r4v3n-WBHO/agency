'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarClock, Check, ChevronDown, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

const projectTypes = [
  'Digital strategy',
  'AI & automation',
  'Software development',
  'Website / e-commerce',
  'Ongoing support',
  'Not sure yet',
]
const budgets = ['Under R50k', 'R50k – R150k', 'R150k – R500k', 'R500k+', 'To be discussed']

const fieldClass =
  'h-11 w-full rounded-xl border border-line bg-bg px-3.5 text-sm outline-none transition-colors placeholder:text-subtle focus:border-accent/50 focus:ring-2 focus:ring-accent-soft'

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium">
      {children}
    </label>
  )
}

// Set NEXT_PUBLIC_FORM_ENDPOINT to a Formspree/Getform/Basin URL to receive
// submissions. If unset, the form falls back to opening a pre-filled email so
// it still works on a static host with no backend.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT

// Set NEXT_PUBLIC_BOOKING_URL to a real scheduler (Cal.com / Calendly). Until
// then, "Open scheduling" opens a pre-filled booking email so it still works.
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL
const bookingHref =
  BOOKING_URL ||
  `mailto:${siteConfig.email}?subject=${encodeURIComponent('Book a discovery call')}&body=${encodeURIComponent(
    "Hi Helix team,\n\nI'd like to book a 30-minute discovery call. A few times that suit me:\n\n- \n- \n\nThanks,",
  )}`

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('loading')

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        })
        if (!res.ok) throw new Error('Request failed')
      } else {
        // No endpoint configured — open a pre-filled email as a graceful fallback.
        const get = (k: string) => String(data.get(k) ?? '')
        const body = [
          `Name: ${get('name')}`,
          `Company: ${get('company')}`,
          `Email: ${get('email')}`,
          `Phone: ${get('phone')}`,
          `Project type: ${get('projectType')}`,
          `Budget: ${get('budget')}`,
          '',
          get('message'),
        ].join('\n')
        const subject = `New enquiry from ${get('name') || 'the website'}`
        window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
          subject,
        )}&body=${encodeURIComponent(body)}`
      }
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-4xl border border-line bg-surface p-10 text-center shadow-soft"
      >
        <span className="grid h-16 w-16 place-items-center rounded-full bg-accent-soft text-accent">
          <Check className="h-8 w-8" strokeWidth={2} />
        </span>
        <h3 className="font-display text-2xl font-semibold tracking-tight">Thank you — message received</h3>
        <p className="max-w-sm text-pretty text-muted">
          We&apos;ll be in touch within one business day. In the meantime, feel free to book a call at a time
          that suits you.
        </p>
      </motion.div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-4xl border border-line bg-surface p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <input id="name" name="name" required autoComplete="name" placeholder="Jane Smith" className={fieldClass} />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <input id="company" name="company" autoComplete="organization" placeholder="Acme Inc." className={fieldClass} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@acme.com" className={fieldClass} />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+27 82 000 0000" className={fieldClass} />
        </div>
        <div>
          <Label htmlFor="projectType">Project type</Label>
          <div className="relative">
            <select id="projectType" name="projectType" className={cn(fieldClass, 'appearance-none pr-10')} defaultValue="">
              <option value="" disabled>
                Select an option
              </option>
              {projectTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          </div>
        </div>
        <div>
          <Label htmlFor="budget">Budget</Label>
          <div className="relative">
            <select id="budget" name="budget" className={cn(fieldClass, 'appearance-none pr-10')} defaultValue="">
              <option value="" disabled>
                Select a range
              </option>
              {budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          </div>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Tell us a little about what you're trying to achieve…"
            className={cn(fieldClass, 'h-auto resize-none py-3')}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-bg shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft-lg disabled:opacity-70 sm:w-auto sm:px-8"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
      {status === 'error' && (
        <p className="mt-3 text-sm text-red-500" role="alert">
          Something went wrong. Please try again, or email us directly at{' '}
          <a href={`mailto:${siteConfig.email}`} className="underline">
            {siteConfig.email}
          </a>
          .
        </p>
      )}
      <p className="mt-3 text-xs text-subtle">
        By submitting, you agree to our processing of your details to respond to your enquiry.
      </p>
    </form>
  )
}

function Aside() {
  return (
    <div className="flex flex-col gap-4">
      {/* Booking placeholder */}
      <div className="rounded-4xl border border-line bg-surface p-6 shadow-soft">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent">
            <CalendarClock className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <h3 className="font-medium">Book a call directly</h3>
        </div>
        <p className="mt-3 text-sm text-muted">Prefer to skip the form? Grab a 30-minute slot.</p>
        {/* Calendar grid placeholder */}
        <div className="mt-4 grid grid-cols-7 gap-1.5" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                'grid aspect-square place-items-center rounded-md text-[11px]',
                [9, 12, 17, 22].includes(i)
                  ? 'bg-accent-soft font-medium text-accent'
                  : 'bg-surface-2 text-subtle',
              )}
            >
              {i + 1}
            </span>
          ))}
        </div>
        <a
          href={bookingHref}
          target={BOOKING_URL ? '_blank' : undefined}
          rel={BOOKING_URL ? 'noopener noreferrer' : undefined}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent"
        >
          Open scheduling
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* Map placeholder */}
      <div className="relative overflow-hidden rounded-4xl border border-line bg-surface shadow-soft">
        <div className="relative h-40 bg-line-grid">
          <div className="accent-glow absolute inset-0" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="relative flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent" />
              <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-bg bg-accent" />
            </span>
          </div>
        </div>
        <div className="flex items-start gap-2 p-5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.8} />
          <div className="text-sm">
            <p className="font-medium">{siteConfig.address.line1}</p>
            <p className="text-muted">
              {siteConfig.address.line2} · {siteConfig.address.country}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Full-width contact bar spanning the whole section. */
function ContactBar() {
  return (
    <div className="flex flex-col gap-5 rounded-4xl border border-line bg-surface p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div>
        <h3 className="font-medium">Prefer to reach us directly?</h3>
        <p className="mt-1 text-sm text-muted">We reply to every message within one business day.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <a
          href={`mailto:${siteConfig.email}`}
          className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm font-medium transition-colors hover:border-accent/30"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
            <Mail className="h-4 w-4" strokeWidth={1.8} />
          </span>
          {siteConfig.email}
        </a>
        <a
          href={siteConfig.phoneHref}
          className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm font-medium transition-colors hover:border-accent/30"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
            <Phone className="h-4 w-4" strokeWidth={1.8} />
          </span>
          {siteConfig.phone}
        </a>
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something that lasts"
          description="Tell us about your business and what you're trying to achieve. We'll reply within one business day."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1}>
            <Aside />
          </Reveal>
        </div>
        <Reveal delay={0.15} className="mt-6">
          <ContactBar />
        </Reveal>
      </Container>
    </section>
  )
}
