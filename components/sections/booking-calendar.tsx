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
 *
 * hideEventTypeDetails removes Cal's left panel (organiser name/avatar, event
 * title, location/video, description) so only the calendar + time slots show.
 * The iframe is absolutely positioned inside a flex-filled box so this column's
 * height is driven by the sibling form — keeping the two cards the same size —
 * and the calendar scrolls internally rather than dictating the row height.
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
        // Hide the event-details panel (name, avatar, title, location, video).
        hideEventTypeDetails: true,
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
          <p className="text-xs text-muted">Pick a date, then choose a time that suits you.</p>
        </div>
      </div>

      {/* min-h keeps the calendar usable when stacked on mobile; on desktop
          flex-1 fills the card and the absolute layer stops the iframe's own
          height from stretching the row. */}
      <div className="relative min-h-[560px] flex-1 overflow-hidden rounded-2xl">
        <div className="absolute inset-0 overflow-y-auto">
          <Cal
            namespace={CAL_NS}
            calLink={CAL_LINK}
            style={{ width: '100%', height: '100%' }}
            config={{ layout: 'month_view', theme: resolvedTheme === 'dark' ? 'dark' : 'light' }}
          />
        </div>
      </div>
    </div>
  )
}
