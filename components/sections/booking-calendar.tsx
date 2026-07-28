'use client'

import { useEffect } from 'react'
import Cal, { getCalApi } from '@calcom/embed-react'
import { useTheme } from 'next-themes'
import { CalendarClock } from 'lucide-react'
import { siteConfig } from '@/lib/site'

const CAL_LINK = siteConfig.calLink
// Namespacing binds getCalApi() and <Cal> to the same embed instance, avoiding
// the "iframe doesn't exist" race when the ui() theming call would otherwise
// fire against the global (not-yet-created) iframe under React StrictMode.
const CAL_NS = 'discovery'

/**
 * Inline Cal.com scheduler. Renders a real, availability-aware booking
 * calendar (themed to match the site) only when siteConfig.calLink is set.
 * Replaces the removed hand-drawn placeholder grid, which faked availability.
 *
 * The <Cal> element is always mounted in a sized container so it can inject
 * its iframe; getCalApi is used purely to apply brand theming once ready.
 */
export function BookingCalendar() {
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    if (!CAL_LINK) return
    let cancelled = false
    ;(async () => {
      const cal = await getCalApi({ namespace: CAL_NS })
      if (cancelled) return
      cal('ui', {
        // Emerald accent to match --accent.
        styles: { branding: { brandColor: '#10b981' } },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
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

      <div className="min-h-[600px] flex-1 overflow-auto rounded-2xl">
        <Cal
          namespace={CAL_NS}
          calLink={CAL_LINK}
          style={{ width: '100%', height: '100%', minHeight: '600px', overflow: 'scroll' }}
          config={{ layout: 'month_view', theme: resolvedTheme === 'dark' ? 'dark' : 'light' }}
        />
      </div>
    </div>
  )
}
