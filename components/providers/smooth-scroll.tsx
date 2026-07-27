'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

// Height of the fixed header, so anchor targets aren't hidden underneath it.
const HEADER_OFFSET = 90

// Module singleton so non-provider components (e.g. the mobile drawer) can
// trigger the same smooth scroll.
let activeLenis: Lenis | null = null

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

/**
 * Smoothly scroll to a hash target (e.g. "#contact"), accounting for the fixed
 * header. Uses Lenis when active; otherwise falls back to native smooth scroll.
 * Fixed duration so long jumps (hero → contact) glide in ~1s rather than the
 * sluggish, distance-scaled native smooth scroll.
 */
export function scrollToHash(hash: string) {
  if (!hash || hash === '#') return
  let target: Element | null = null
  try {
    target = document.querySelector(hash)
  } catch {
    return
  }
  if (!target) return

  // Compute the absolute Y ourselves — passing a number avoids Lenis's
  // element-offset calc (which mis-measures under transformed ancestors).
  const y = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - HEADER_OFFSET

  if (activeLenis) {
    activeLenis.scrollTo(y, { duration: 1.1, easing: easeOutExpo })
  } else {
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

/**
 * Inertia-based smooth scrolling (the "buttery" feel of Linear / Framer).
 *
 * - Disabled entirely when the user prefers reduced motion (native scroll).
 * - Touch devices keep native scrolling for performance; only the desktop
 *   wheel is smoothed.
 * - Same-page anchor links are routed through Lenis with a header offset.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false, // leave touch native — smoother and lighter on mobile
    })
    activeLenis = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Capture-phase so this fully owns in-page anchors and Next's Link doesn't
    // also fire an instant jump. Drawer links are handled by the drawer itself.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest?.('a')
      if (!anchor || anchor.closest('[data-mobile-drawer]')) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return

      let url: URL
      try {
        url = new URL(anchor.href)
      } catch {
        return
      }
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return
      if (!url.hash || url.hash === '#' || !document.querySelector(url.hash)) return

      e.preventDefault()
      e.stopPropagation()
      scrollToHash(url.hash)
      history.pushState(null, '', url.hash)
    }

    document.addEventListener('click', onClick, true)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', onClick, true)
      lenis.destroy()
      activeLenis = null
    }
  }, [])

  return <>{children}</>
}
