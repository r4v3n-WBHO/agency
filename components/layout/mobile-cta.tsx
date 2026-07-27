'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarClock } from 'lucide-react'

/** Sticky bottom CTA on mobile — appears after the user scrolls past the hero. */
export function MobileCTA() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.7
      const nearBottom =
        window.innerHeight + window.scrollY > document.body.offsetHeight - 720
      setShow(past && !nearBottom)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-3 bottom-3 z-40 md:hidden"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="/#contact"
            className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-fg text-base font-medium text-bg shadow-soft-lg"
          >
            <CalendarClock className="h-5 w-5" strokeWidth={1.7} />
            Book a discovery call
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
