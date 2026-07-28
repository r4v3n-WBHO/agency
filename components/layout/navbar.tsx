'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import { primaryNav } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/container'
import { Logo } from '@/components/ui/logo'
import { Button } from '@/components/ui/button'
import { scrollToHash } from '@/components/providers/smooth-scroll'
import { ThemeToggle } from './theme-toggle'
import { AnnouncementBar } from './announcement-bar'

/** Close the drawer, then smooth-scroll to the target once scroll is unlocked. */
function hashOf(href: string) {
  const i = href.indexOf('#')
  return i === -1 ? '' : href.slice(i)
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <AnnouncementBar />
      <div
        className={cn(
          'transition-all duration-500 ease-out-expo',
          scrolled ? 'py-2.5' : 'py-4',
        )}
      >
        <Container>
          <nav
            className={cn(
              'flex items-center justify-between gap-4 rounded-full px-3 pl-4 transition-all duration-500 ease-out-expo',
              scrolled
                ? 'glass border border-line py-2 shadow-soft'
                : 'border border-transparent py-2.5',
            )}
          >
            <Logo />

            <div className="hidden items-center gap-1 lg:flex">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button href="/#contact" size="sm" className="hidden sm:inline-flex">
                Book a call
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-fg lg:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.7} />
              </button>
            </div>
          </nav>
        </Container>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="absolute inset-0 bg-fg/20 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              data-mobile-drawer
              className="absolute inset-x-3 top-3 rounded-3xl border border-line bg-surface p-5 shadow-soft-lg"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-fg"
                >
                  <X className="h-5 w-5" strokeWidth={1.7} />
                </button>
              </div>
              <div className="mt-6 flex flex-col">
                {primaryNav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        const hash = hashOf(item.href)
                        if (hash && document.querySelector(hash)) {
                          e.preventDefault()
                          setOpen(false)
                          // Wait for the scroll lock to lift before scrolling.
                          window.setTimeout(() => scrollToHash(hash), 90)
                        } else {
                          setOpen(false)
                        }
                      }}
                      className="flex items-center justify-between border-b border-line py-4 text-lg font-medium"
                    >
                      {item.label}
                      <ArrowRight className="h-4 w-4 text-subtle" />
                    </Link>
                  </motion.div>
                ))}
              </div>
              <Button
                href="/#contact"
                size="lg"
                className="mt-6 w-full"
                onClick={(e) => {
                  e.preventDefault()
                  setOpen(false)
                  window.setTimeout(() => scrollToHash('#contact'), 90)
                }}
              >
                Book a discovery call
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
