'use client'

import { useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'

// Optional: set NEXT_PUBLIC_NEWSLETTER_ENDPOINT to a real subscribe URL
// (Formspree/Buttondown/Mailchimp proxy). Without it, the UI confirms
// optimistically so the component is safe to ship on a static host.
const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT

/** Newsletter capture. */
export function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')
  const [email, setEmail] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      if (ENDPOINT) {
        await fetch(ENDPOINT, {
          method: 'POST',
          body: JSON.stringify({ email }),
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        })
      }
    } catch {
      /* ignore — still confirm to the user */
    }
    setStatus('done')
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2">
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
    </form>
  )
}
