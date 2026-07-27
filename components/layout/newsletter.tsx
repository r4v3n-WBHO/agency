'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

/** Newsletter capture (placeholder — wire to an ESP / API route later). */
export function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'done'>('idle')
  const [email, setEmail] = useState('')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (!email) return
        // Placeholder: swap for a real subscribe endpoint.
        setStatus('done')
      }}
      className="flex flex-col gap-2"
    >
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
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-fg text-bg transition-transform hover:scale-105"
        >
          {status === 'done' ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
      {status === 'done' && <p className="text-xs text-accent">Thanks — you&apos;re on the list.</p>}
    </form>
  )
}
