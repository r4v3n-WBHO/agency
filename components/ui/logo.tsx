import Link from 'next/link'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

/** Brand mark — an abstract "helix" formed from two interlocking strands. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" className="fill-fg" />
      <path
        d="M10 9c0 5 12 5 12 14M22 9c0 5-12 5-12 14"
        className="stroke-accent"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="10" cy="9" r="1.9" className="fill-bg" />
      <circle cx="22" cy="23" r="1.9" className="fill-bg" />
    </svg>
  )
}

export function Logo({ className, showWord = true }: { className?: string; showWord?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn('group inline-flex items-center gap-2.5', className)}
    >
      <LogoMark className="h-8 w-8 transition-transform duration-500 ease-out-expo group-hover:rotate-[8deg]" />
      {showWord && (
        <span className="font-display text-lg font-semibold tracking-tight">{siteConfig.name}</span>
      )}
    </Link>
  )
}
