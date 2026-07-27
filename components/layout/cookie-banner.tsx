'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie } from 'lucide-react'

const STORAGE_KEY = 'helix.cookie-consent'

/** Cookie consent placeholder — records choice in localStorage. */
export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) setVisible(true)
      } catch {
        /* localStorage unavailable — skip */
      }
    }, 1200)
    return () => clearTimeout(t)
  }, [])

  function resolve(choice: 'accepted' | 'declined') {
    try {
      localStorage.setItem(STORAGE_KEY, choice)
    } catch {
      /* ignore */
    }
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-md sm:inset-x-auto sm:left-4 sm:bottom-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="glass rounded-2xl border border-line p-4 shadow-soft-lg">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                <Cookie className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div className="flex-1">
                <p className="text-sm text-muted">
                  We use cookies to understand how the site is used and to improve your experience.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => resolve('accepted')}
                    className="h-9 flex-1 rounded-full bg-fg text-sm font-medium text-bg transition-transform hover:scale-[1.02]"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => resolve('declined')}
                    className="h-9 flex-1 rounded-full border border-line text-sm font-medium transition-colors hover:bg-surface-2"
                  >
                    Decline
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
