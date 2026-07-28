import type { Metadata } from 'next'
import { LegalPage } from '@/components/layout/legal'
import { siteConfig, canonicalFor } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
  robots: { index: false, follow: true },
  alternates: { canonical: canonicalFor('/privacy') },
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="July 2026"
      intro={`This policy explains how ${siteConfig.legalName} collects, uses and protects the information you share with us when you use our website or get in touch.`}
      sections={[
        {
          heading: 'Information we collect',
          body: [
            'When you submit an enquiry or subscribe to updates, we collect the details you provide — such as your name, company, email address, phone number and message.',
            'We also collect basic, anonymised usage data (such as pages viewed) to understand how the site is used and to improve it.',
          ],
        },
        {
          heading: 'How we use your information',
          body: [
            'We use your details only to respond to your enquiry, provide the services you request, and — where you have opted in — to send occasional relevant updates.',
            'We do not sell your personal information to third parties.',
          ],
        },
        {
          heading: 'Cookies',
          body: [
            'We use a small number of cookies to remember your preferences and to measure how the site is used. You can accept or decline non-essential cookies via the banner shown on your first visit.',
          ],
        },
        {
          heading: 'Data retention & your rights',
          body: [
            'We keep enquiry information only as long as needed to respond and to meet our legal obligations.',
            `You may request access to, correction of, or deletion of your personal information at any time by emailing ${siteConfig.email}.`,
          ],
        },
        {
          heading: 'Contact',
          body: [
            `Questions about this policy? Email us at ${siteConfig.email} or call ${siteConfig.phone}.`,
          ],
        },
      ]}
    />
  )
}
