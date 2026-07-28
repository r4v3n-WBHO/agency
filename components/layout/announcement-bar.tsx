'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { siteConfig } from '@/lib/site'

const MSG = siteConfig.announcement
// Store the dismissed message text, so changing the copy re-shows the bar.
const KEY = 'announcement-dismissed'

/** Slim, dismissible promo bar rendered at the top of the fixed header. */
export function AnnouncementBar() {
  const [open, setOpen] = useState(true)

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === MSG) setOpen(false)
    } catch {
      /* storage unavailable — keep it shown */
    }
  }, [])

  if (!MSG || !open) return null

  return (
    <div className="relative flex items-center justify-center gap-2 bg-fg px-10 py-2 text-center text-xs font-medium text-bg">
      <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
      <span>{MSG}</span>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => {
          try {
            localStorage.setItem(KEY, MSG)
          } catch {
            /* ignore */
          }
          setOpen(false)
        }}
        className="absolute right-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-bg/70 transition-colors hover:bg-bg/10 hover:text-bg"
      >
        <X className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
    </div>
  )
}
