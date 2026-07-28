'use client'

import { useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { checkRateLimit, recordHit } from '@/lib/rate-limit'

// Set NEXT_PUBLIC_NEWSLETTER_ENDPOINT to a real subscribe URL
// (Formspree/Buttondown/Mailchimp proxy). Without it, the form tells the
// visitor sign-ups aren't live yet rather than faking a subscription.
const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT

/** Newsletter capture. */
export function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'unavailable'>('idle')
  const [email, setEmail] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email) return
    // Honeypot — silently drop bots that fill the hidden field.
    if (String(new FormData(e.currentTarget).get('_gotcha') ?? '')) {
      setStatus('done')
      return
    }
    // Client-side throttle (deterrent only).
    if (!checkRateLimit('newsletter-submits').ok) {
      setStatus('unavailable')
      return
    }
    if (!ENDPOINT) {
      // No delivery mechanism — don't pretend the address was captured.
      setStatus('unavailable')
      return
    }
    recordHit('newsletter-submits')
    setStatus('loading')
    try {
      await fetch(ENDPOINT, {
        method: 'POST',
        body: JSON.stringify({ email }),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      })
      setStatus('done')
    } catch {
      setStatus('unavailable')
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2">
      {/* Honeypot — hidden from humans; filled only by bots. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      />
      <label htmlFor="newsletter-email" className="text-sm font-medium">
        Occasional insights, no noise
      </label>
      <div className="flex items-center gap-2 rounded-full border border-line bg-surface p-1 pl-4 focus-within:border-accent/40">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-subtle"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          disabled={status === 'loading'}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-fg text-bg transition-transform hover:scale-105 disabled:opacity-70"
        >
          {status === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : status === 'done' ? (
            <Check className="h-4 w-4" />
          ) : (
            <ArrowRight className="h-4 w-4" />
          )}
        </button>
      </div>
      {status === 'done' && <p className="text-xs text-accent">Thanks — you&apos;re on the list.</p>}
      {status === 'unavailable' && (
        <p className="text-xs text-subtle">Sign-ups aren&apos;t live just yet — please check back soon.</p>
      )}
    </form>
  )
}
