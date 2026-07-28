import Link from 'next/link'
import { Linkedin, Twitter, Github, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { siteConfig, footerNav } from '@/lib/site'
import { Container } from '@/components/ui/container'
import { Logo } from '@/components/ui/logo'
import { Newsletter } from './newsletter'

const socialIcons = [
  { icon: Linkedin, href: siteConfig.socials.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: siteConfig.socials.x, label: 'X' },
  { icon: Github, href: siteConfig.socials.github, label: 'GitHub' },
  { icon: Instagram, href: siteConfig.socials.instagram, label: 'Instagram' },
].filter((s) => s.href)

const hasAddress = siteConfig.address.line1 || siteConfig.address.line2

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line bg-surface">
      <Container className="py-20 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1.7fr] lg:gap-20">
          <div className="flex flex-col gap-7">
            <Logo />
            <p className="max-w-xs text-pretty text-sm leading-relaxed text-muted">
              A digital transformation consultancy. We help businesses replace manual processes with
              modern digital systems.
            </p>
            <Newsletter />
            {socialIcons.length > 0 && (
              <div className="flex gap-2">
                {socialIcons.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:pt-1">
            {footerNav.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">{col.title}</h3>
                <ul className="flex flex-col gap-3.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-muted transition-colors hover:text-fg">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {(siteConfig.email || siteConfig.phone || hasAddress) && (
          <div className="mt-16 grid gap-4 border-t border-line pt-10 text-sm text-muted sm:grid-cols-3">
            {siteConfig.email && (
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 hover:text-fg">
                <Mail className="h-4 w-4 text-accent" strokeWidth={1.7} />
                {siteConfig.email}
              </a>
            )}
            {siteConfig.phone && (
              <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 hover:text-fg">
                <Phone className="h-4 w-4 text-accent" strokeWidth={1.7} />
                {siteConfig.phone}
              </a>
            )}
            {hasAddress && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" strokeWidth={1.7} />
                {[siteConfig.address.line1, siteConfig.address.line2].filter(Boolean).join(', ')}
              </span>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-subtle sm:flex-row">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-fg">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-fg">
              Terms
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Available for new projects
            </span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
