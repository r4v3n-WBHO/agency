'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, ChevronDown, Loader2, Mail, MessageCircle, Phone } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/ui/reveal'
import { BookingCalendar } from './booking-calendar'
import { siteConfig, whatsappHref } from '@/lib/site'
import { checkRateLimit, recordHit } from '@/lib/rate-limit'
import { cn } from '@/lib/utils'

// When a Cal.com link is configured, show the scheduler alongside the form.
const HAS_BOOKING = Boolean(siteConfig.calLink)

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
// submissions. If it's unset AND no contact email is configured, the form has
// nowhere to send — so it tells the visitor honestly rather than faking success.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT
const CAN_SUBMIT = Boolean(FORM_ENDPOINT || siteConfig.email)

// Set NEXT_PUBLIC_BOOKING_URL to a real scheduler (Cal.com / Calendly) to show
// a "Book a call" action. No fake calendar is rendered until a real one exists.
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL

const RATE_KEY = 'contact-submits'

function ContactForm() {
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'done' | 'error' | 'unavailable' | 'ratelimited'
  >('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Honeypot: a hidden field no human fills. If it has a value, silently
    // treat it as spam — show "success" so bots don't retry, but send nothing.
    if (String(data.get('_gotcha') ?? '')) {
      setStatus('done')
      return
    }

    // Client-side throttle (deterrent only — real enforcement is server-side).
    if (!checkRateLimit(RATE_KEY).ok) {
      setStatus('ratelimited')
      return
    }

    // No delivery mechanism configured yet — don't pretend the message sent.
    if (!CAN_SUBMIT) {
      setStatus('unavailable')
      return
    }

    // Count the attempt (not just success) so repeated tries are throttled.
    recordHit(RATE_KEY)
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
        // No endpoint, but a real email exists — open a pre-filled email.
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
      className="flex h-full flex-col rounded-4xl border border-line bg-surface p-6 shadow-soft sm:p-8"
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

      {/* Honeypot — hidden from humans; bots that fill it are silently dropped. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden" style={{ position: 'absolute' }}>
        <label htmlFor="_gotcha">Leave this field empty</label>
        <input id="_gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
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
          Something went wrong. Please try again{siteConfig.email ? ', or email us directly at ' : '.'}
          {siteConfig.email && (
            <a href={`mailto:${siteConfig.email}`} className="underline">
              {siteConfig.email}
            </a>
          )}
        </p>
      )}
      {status === 'unavailable' && (
        <p className="mt-3 text-sm text-muted" role="status">
          Thanks for your interest. Online enquiries aren&apos;t live on this preview yet — please check
          back shortly.
        </p>
      )}
      {status === 'ratelimited' && (
        <p className="mt-3 text-sm text-muted" role="status">
          You&apos;ve sent a few messages already — please give it a minute before sending another, or reach
          us on WhatsApp.
        </p>
      )}
      <p className="mt-3 text-xs text-subtle">
        By submitting, you agree to our processing of your details to respond to your enquiry.
      </p>
    </form>
  )
}

// At least one real, direct channel (email, phone, WhatsApp, or a scheduler).
const HAS_DIRECT_CONTACT = Boolean(siteConfig.email || siteConfig.phone || whatsappHref || BOOKING_URL)

/** Direct-contact bar — rendered only when a real channel exists. No fake
 *  calendar widget or fictional address is shown. */
function ContactBar() {
  return (
    <div className="flex flex-col gap-5 rounded-4xl border border-line bg-surface p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div>
        <h3 className="font-medium">Prefer to reach us directly?</h3>
        <p className="mt-1 text-sm text-muted">We reply to every message within one business day.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        {siteConfig.email && (
          <a
            href={`mailto:${siteConfig.email}`}
            className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm font-medium transition-colors hover:border-accent/30"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <Mail className="h-4 w-4" strokeWidth={1.8} />
            </span>
            {siteConfig.email}
          </a>
        )}
        {siteConfig.phone && (
          <a
            href={siteConfig.phoneHref}
            className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm font-medium transition-colors hover:border-accent/30"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <Phone className="h-4 w-4" strokeWidth={1.8} />
            </span>
            {siteConfig.phone}
          </a>
        )}
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm font-medium transition-colors hover:border-accent/30"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#25D366]/10 text-[#25D366]">
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
            </span>
            WhatsApp
          </a>
        )}
        {BOOKING_URL && (
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm font-medium transition-colors hover:border-accent/30"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </span>
            Book a call
          </a>
        )}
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
        <div
          className={cn(
            'mt-14',
            HAS_BOOKING ? 'grid gap-6 lg:grid-cols-2 lg:items-stretch' : 'mx-auto max-w-2xl',
          )}
        >
          <Reveal className={cn(HAS_BOOKING && 'h-full')}>
            <ContactForm />
          </Reveal>
          {HAS_BOOKING && (
            <Reveal delay={0.1} className="h-full">
              <BookingCalendar />
            </Reveal>
          )}
          {HAS_DIRECT_CONTACT && (
            <Reveal delay={0.15} className={cn('mt-6', HAS_BOOKING && 'lg:col-span-2')}>
              <ContactBar />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  )
}
