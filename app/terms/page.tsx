import type { Metadata } from 'next'
import { LegalPage } from '@/components/layout/legal'
import { siteConfig, canonicalFor } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `The terms that govern your use of the ${siteConfig.name} website.`,
  robots: { index: false, follow: true },
  alternates: { canonical: canonicalFor('/terms') },
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="July 2026"
      intro={`These terms govern your use of the ${siteConfig.legalName} website. By using the site, you agree to them.`}
      sections={[
        {
          heading: 'Use of this website',
          body: [
            'You may use this website for lawful purposes only. You agree not to misuse it, attempt to disrupt it, or access it in any way that could damage or impair the service.',
          ],
        },
        {
          heading: 'Intellectual property',
          body: [
            'All content, design and code on this site are owned by us or our licensors and are protected by applicable intellectual-property laws. You may not reproduce or reuse it without permission.',
          ],
        },
        {
          heading: 'Enquiries & proposals',
          body: [
            'Information on this site is provided for general guidance and does not constitute a binding offer. Any engagement will be governed by a separate written agreement.',
          ],
        },
        {
          heading: 'Limitation of liability',
          body: [
            'We work hard to keep the site accurate and available, but we provide it "as is" without warranties. To the fullest extent permitted by law, we are not liable for any loss arising from use of the site.',
          ],
        },
        {
          heading: 'Contact',
          body: [
            `Questions about these terms? Email us at ${siteConfig.email} or call ${siteConfig.phone}.`,
          ],
        },
      ]}
    />
  )
}
