import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { siteConfig, canonicalFor, ogImageUrl } from '@/lib/site'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { SmoothScroll } from '@/components/providers/smooth-scroll'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { MobileCTA } from '@/components/layout/mobile-cta'
import { WhatsAppButton } from '@/components/layout/whatsapp-button'
import { CookieBanner } from '@/components/layout/cookie-banner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  // Origin only — Next applies the configured basePath to metadata image
  // routes, so including the sub-path here would double it (/agency/agency/…).
  metadataBase: new URL(new URL(siteConfig.url).origin),
  title: {
    default: `${siteConfig.name} — Digital Transformation Consultancy`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'digital transformation',
    'business automation',
    'AI automation',
    'custom software development',
    'website development',
    'mobile app development',
    'workflow automation',
    'business systems',
    'system integrations',
    'digital consulting',
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Digital Transformation Consultancy`,
    description: siteConfig.description,
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Digital Transformation Consultancy`,
    description: siteConfig.description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: canonicalFor('/') },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0b0a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

// Only emit contact fields we can actually stand behind — blank template
// values must not appear in structured data.
const sameAs = Object.values(siteConfig.socials).filter(Boolean)
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.legalName,
  alternateName: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  ...(siteConfig.email ? { email: siteConfig.email } : {}),
  ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
  areaServed: 'Worldwide',
  knowsAbout: [
    'Digital Transformation',
    'Business Automation',
    'AI Automation',
    'Custom Software Development',
    'Workflow Automation',
    'System Integrations',
  ],
  ...(sameAs.length ? { sameAs } : {}),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <SmoothScroll>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
            <MobileCTA />
            <WhatsAppButton />
            <CookieBanner />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  )
}
