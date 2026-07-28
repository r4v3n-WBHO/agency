'use client'

import { useEffect, useState } from 'react'
import Cal, { getCalApi } from '@calcom/embed-react'
import { useTheme } from 'next-themes'
import { CalendarClock } from 'lucide-react'
import { siteConfig } from '@/lib/site'

const CAL_LINK = siteConfig.calLink

/**
 * Inline Cal.com scheduler. Renders a real, availability-aware booking
 * calendar (themed to match the site) only when siteConfig.calLink is set.
 * Replaces the removed hand-drawn placeholder grid, which faked availability.
 */
export function BookingCalendar() {
  const { resolvedTheme } = useTheme()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!CAL_LINK) return
    let cancelled = false
    ;(async () => {
      const cal = await getCalApi()
      if (cancelled) return
      cal('ui', {
        // Emerald accent to match --accent; Cal handles light/dark internally.
        styles: { branding: { brandColor: '#10b981' } },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
      setReady(true)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  if (!CAL_LINK) return null

  return (
    <div className="flex h-full flex-col rounded-4xl border border-line bg-surface p-4 shadow-soft sm:p-5">
      <div className="mb-3 flex items-center gap-2 px-1">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent">
          <CalendarClock className="h-4 w-4" strokeWidth={1.8} />
        </span>
        <div>
          <h3 className="font-medium leading-tight">Book a call directly</h3>
          <p className="text-xs text-muted">Pick a time that suits you — no back-and-forth.</p>
        </div>
      </div>

      {!ready && (
        <div className="grid flex-1 place-items-center rounded-2xl bg-surface-2 py-16 text-sm text-subtle">
          Loading calendar…
        </div>
      )}

      <div className={ready ? 'min-h-[560px] flex-1 overflow-hidden rounded-2xl' : 'hidden'}>
        <Cal
          calLink={CAL_LINK}
          style={{ width: '100%', height: '100%', overflow: 'scroll' }}
          config={{ layout: 'month_view', theme: resolvedTheme === 'dark' ? 'dark' : 'light' }}
        />
      </div>
    </div>
  )
}
