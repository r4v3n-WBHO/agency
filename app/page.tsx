import { Hero } from '@/components/sections/hero'
import { TrustBar } from '@/components/sections/trust-bar'
import { Services } from '@/components/sections/services'
import { WhyChooseUs } from '@/components/sections/why-choose-us'
import { Journey } from '@/components/sections/journey'
import { FeaturedSolutions } from '@/components/sections/featured-solutions'
import { Industries } from '@/components/sections/industries'
import { TechStack } from '@/components/sections/tech-stack'
import { CaseStudies } from '@/components/sections/case-studies'
import { Testimonials } from '@/components/sections/testimonials'
import { FAQ } from '@/components/sections/faq'
import { FinalCTA } from '@/components/sections/final-cta'
import { Contact } from '@/components/sections/contact'
import { faqs, services } from '@/lib/content'
import { siteConfig } from '@/lib/site'

// Structured data for rich results.
const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

const servicesLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: { '@type': 'Service', name: s.title, description: s.description, provider: { '@type': 'Organization', name: siteConfig.legalName } },
  })),
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesLd) }} />

      <Hero />
      <TrustBar />
      <Services />
      <WhyChooseUs />
      <Journey />
      <FeaturedSolutions />
      <Industries />
      <TechStack />
      <CaseStudies />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Contact />
    </>
  )
}
