/**
 * Placeholder content layer. Everything a marketer would edit lives here in
 * plain, serialisable data — ready to be replaced by a headless CMS
 * (Sanity, Contentful, Payload…) without touching a single component.
 *
 * Icons are referenced by key (see components/ui/icon.tsx) so this file stays
 * free of React imports and remains CMS-friendly.
 */

export type IconKey =
  | 'compass'
  | 'sparkles'
  | 'code'
  | 'globe'
  | 'lifebuoy'
  | 'phone'
  | 'users'
  | 'calendar'
  | 'dashboard'
  | 'workflow'
  | 'boxes'
  | 'book'
  | 'kanban'
  | 'chart'
  | 'hardhat'
  | 'briefcase'
  | 'bag'
  | 'health'
  | 'utensils'
  | 'grad'
  | 'factory'
  | 'truck'
  | 'landmark'
  | 'shield'
  | 'layers'
  | 'gauge'
  | 'puzzle'
  | 'rocket'
  | 'search'
  | 'pen'
  | 'hammer'
  | 'trending'

/* ------------------------------------------------------------------ Stats */

export const stats = [
  { label: 'Projects delivered', value: 100, suffix: '+' },
  { label: 'Client satisfaction', value: 98, suffix: '%' },
  { label: 'Workflow actions automated', value: 4, suffix: 'M+' },
  { label: 'Avg. response uplift', value: 3, suffix: '×' },
]

/* --------------------------------------------------------------- Services */

export type Service = {
  slug: string
  icon: IconKey
  title: string
  description: string
  points: string[]
}

export const services: Service[] = [
  {
    slug: 'digital-strategy',
    icon: 'compass',
    title: 'Digital Strategy',
    description:
      'We map where technology creates real leverage in your business, then build a clear, costed plan to get there.',
    points: ['Business consulting', 'Process optimisation', 'Digital roadmaps', 'Technology planning'],
  },
  {
    slug: 'ai-automation',
    icon: 'sparkles',
    title: 'AI & Automation',
    description:
      'We replace repetitive manual work with dependable automation and assistants that free your team for higher-value work.',
    points: ['AI agents', 'Workflow automation', 'Voice AI', 'Knowledge assistants', 'CRM automation', 'Integrations'],
  },
  {
    slug: 'software-development',
    icon: 'code',
    title: 'Software Development',
    description:
      'We build custom software around how your business actually works — fast, reliable and built to scale.',
    points: ['Custom software', 'Web applications', 'Mobile apps', 'Internal dashboards', 'Client portals', 'API integrations'],
  },
  {
    slug: 'digital-presence',
    icon: 'globe',
    title: 'Digital Presence',
    description:
      'We create the storefront, tooling and foundations that make your business easy to find and easy to trust online.',
    points: ['Business websites', 'Shopify stores', 'Hosting & domains', 'SEO foundations', 'Business email', 'Google Business Profile'],
  },
  {
    slug: 'ongoing-support',
    icon: 'lifebuoy',
    title: 'Ongoing Support',
    description:
      'We stay on after launch — monitoring, improving and training your team so your systems keep getting better.',
    points: ['Maintenance', 'Monitoring', 'Continuous improvements', 'Training', 'Support retainers'],
  },
]

/* ------------------------------------------------------------ Why choose us */

export const whyChooseUs: {
  heading: string
  subheading: string
  reasons: { icon: IconKey; title: string; body: string }[]
} = {
  heading: 'Built for outcomes, not output',
  subheading:
    'We are not tied to a single platform or trend. We choose the right tools for your business and build systems that last.',
  reasons: [
    { icon: 'gauge', title: 'Technology-first thinking', body: 'We start with the problem and choose technology that earns its place.' },
    { icon: 'briefcase', title: 'Business-focused solutions', body: 'Every decision maps back to a measurable business outcome.' },
    { icon: 'shield', title: 'Future-proof systems', body: 'Architected to adapt as your business and the market change.' },
    { icon: 'layers', title: 'Scalable architecture', body: 'Foundations that hold up from your first user to your millionth.' },
    { icon: 'sparkles', title: 'AI-ready infrastructure', body: 'Clean data and modern platforms so AI is an upgrade, not a rebuild.' },
    { icon: 'puzzle', title: 'Custom-built, integrated', body: 'Solutions that fit your workflow and talk to the tools you already use.' },
  ],
}

/* ------------------------------------------------------ Transformation journey */

export type JourneyStep = {
  number: string
  icon: IconKey
  title: string
  description: string
}

export const journey: JourneyStep[] = [
  { number: '01', icon: 'search', title: 'Discovery', description: 'We learn how your business really works and where the friction lives.' },
  { number: '02', icon: 'compass', title: 'Strategy', description: 'We prioritise the highest-impact opportunities and agree a clear plan.' },
  { number: '03', icon: 'pen', title: 'Design', description: 'We design the experience and the system before a line of code is written.' },
  { number: '04', icon: 'hammer', title: 'Build', description: 'We build in tight iterations, with your team involved throughout.' },
  { number: '05', icon: 'rocket', title: 'Launch', description: 'We ship carefully, measure everything and support the rollout.' },
  { number: '06', icon: 'trending', title: 'Optimise', description: 'We keep refining based on real usage and real results.' },
]

/* ----------------------------------------------------------- Featured solutions */

export type Solution = {
  icon: IconKey
  title: string
  problem: string
  solution: string
  benefits: string[]
}

export const solutions: Solution[] = [
  {
    icon: 'phone',
    title: 'AI Receptionist',
    problem: 'Calls and enquiries go unanswered after hours, and staff lose focus to constant interruptions.',
    solution: 'A voice and chat assistant that answers, qualifies and books — around the clock, in your brand voice.',
    benefits: ['24/7 response', 'Fewer missed leads', 'Calendar-ready bookings'],
  },
  {
    icon: 'users',
    title: 'Customer Portal',
    problem: 'Customers email for updates and documents, creating a heavy manual admin load.',
    solution: 'A secure self-service portal for orders, documents, requests and status — always up to date.',
    benefits: ['Self-service', 'Fewer support tickets', 'Happier customers'],
  },
  {
    icon: 'calendar',
    title: 'Booking System',
    problem: 'Double-bookings, no-shows and back-and-forth scheduling waste hours every week.',
    solution: 'Online booking with reminders, payments and calendar sync built around your availability rules.',
    benefits: ['Fewer no-shows', 'Automated reminders', 'Instant scheduling'],
  },
  {
    icon: 'dashboard',
    title: 'Internal Dashboard',
    problem: 'Key numbers live in spreadsheets and different tools, so nobody sees the full picture.',
    solution: 'One live dashboard that pulls your data together into the metrics your team acts on daily.',
    benefits: ['Single source of truth', 'Real-time metrics', 'Faster decisions'],
  },
  {
    icon: 'workflow',
    title: 'CRM Automation',
    problem: 'Leads slip through the cracks and follow-ups depend on someone remembering.',
    solution: 'Automated capture, routing and follow-up so every lead is handled consistently and on time.',
    benefits: ['No dropped leads', 'Consistent follow-up', 'Shorter sales cycle'],
  },
  {
    icon: 'boxes',
    title: 'Inventory Management',
    problem: 'Stock levels are guesswork, leading to shortages and tied-up cash.',
    solution: 'Live inventory tracking with low-stock alerts and reordering across every location.',
    benefits: ['Accurate stock', 'Fewer shortages', 'Less waste'],
  },
  {
    icon: 'book',
    title: 'Knowledge Assistant',
    problem: 'Staff waste time hunting for policies, answers and documents.',
    solution: 'An assistant trained on your internal knowledge that answers questions with cited sources.',
    benefits: ['Instant answers', 'Faster onboarding', 'Consistent information'],
  },
  {
    icon: 'kanban',
    title: 'Project Management System',
    problem: 'Work is tracked in scattered tools with no clear view of progress or ownership.',
    solution: 'A tailored system for tasks, timelines and accountability that fits how your teams work.',
    benefits: ['Clear ownership', 'On-time delivery', 'Less status chasing'],
  },
  {
    icon: 'chart',
    title: 'Business Analytics',
    problem: 'Reporting is manual, slow and out of date by the time it lands.',
    solution: 'Automated analytics that turn raw data into clear, trustworthy insight on demand.',
    benefits: ['Automated reporting', 'Trusted numbers', 'Insight on demand'],
  },
]

/* ---------------------------------------------------------------- Industries */

export const industries: { icon: IconKey; name: string }[] = [
  { icon: 'hardhat', name: 'Construction' },
  { icon: 'briefcase', name: 'Professional Services' },
  { icon: 'bag', name: 'Retail' },
  { icon: 'health', name: 'Healthcare' },
  { icon: 'utensils', name: 'Hospitality' },
  { icon: 'grad', name: 'Education' },
  { icon: 'factory', name: 'Manufacturing' },
  { icon: 'truck', name: 'Logistics' },
  { icon: 'landmark', name: 'Finance' },
]

/* ------------------------------------------------------------- Technology stack */

export const techStack: string[] = [
  'React', 'Next.js', 'TypeScript', 'Node', 'Python', 'OpenAI', 'Supabase',
  'Firebase', 'PostgreSQL', 'Docker', 'Vercel', 'Shopify', 'Stripe', 'Azure',
  'Microsoft 365', 'Google Cloud', 'Power Automate', 'n8n', 'Make', 'Zapier',
]

/* -------------------------------------------------------------- Case studies */

export type CaseStudy = {
  company: string
  sector: string
  challenge: string
  solution: string
  metric: { value: string; label: string }
  secondary: { value: string; label: string }[]
  accent: string
}

export const caseStudies: CaseStudy[] = [
  {
    company: 'Meridian Group',
    sector: 'Professional Services',
    challenge:
      'A growing firm was drowning in manual admin — client onboarding, document handling and status updates all lived in email and spreadsheets.',
    solution:
      'We built a client portal and automated the onboarding workflow end to end, integrating their existing accounting and e-signature tools.',
    metric: { value: '70%', label: 'less manual administration' },
    secondary: [
      { value: '2×', label: 'faster onboarding' },
      { value: '100%', label: 'audit-ready records' },
    ],
    accent: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    company: 'Northwind Retail',
    sector: 'Retail',
    challenge:
      'Online enquiries went unanswered for hours and stock data was unreliable, costing sales during peak periods.',
    solution:
      'We deployed an AI assistant for instant enquiry handling and connected it to a live inventory system across all stores.',
    metric: { value: '3×', label: 'faster enquiry response' },
    secondary: [
      { value: '24/7', label: 'coverage' },
      { value: '+28%', label: 'online conversions' },
    ],
    accent: 'from-sky-500/20 to-indigo-500/10',
  },
  {
    company: 'Atlas Logistics',
    sector: 'Logistics',
    challenge:
      'Dispatch relied on phone calls and whiteboards, making it impossible to see live status or plan capacity.',
    solution:
      'We built a real-time operations dashboard and automated status notifications for customers and drivers.',
    metric: { value: '41%', label: 'fewer status calls' },
    secondary: [
      { value: 'Live', label: 'fleet visibility' },
      { value: '−19%', label: 'idle time' },
    ],
    accent: 'from-amber-500/20 to-orange-500/10',
  },
]

/* --------------------------------------------------------------- Testimonials */

export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  initials: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Honestly, I was sceptical — we'd been burned by an automation project before. But they sat with our team, understood how we actually work, and built around it. It's given us back the best part of a day every week, and people genuinely use it.",
    name: 'Sarah Delport',
    role: 'Operations Director',
    company: 'Meridian Group',
    initials: 'SD',
  },
  {
    quote:
      'What stood out was how little jargon there was. Everything was explained in plain terms, they kept us in the loop, and they delivered when they said they would. It just became the way we run the business.',
    name: 'James Okafor',
    role: 'Managing Director',
    company: 'Northwind Retail',
    initials: 'JO',
  },
  {
    quote:
      'We came in asking for a new website and left with something far more useful. Enquiries that used to sit for hours now get answered in seconds — and you can see it in the numbers at the end of the month.',
    name: 'Priya Naidoo',
    role: 'Head of Growth',
    company: 'Atlas Logistics',
    initials: 'PN',
  },
  {
    quote:
      "Everything just feels considered — it's quick, tidy and easy to use. My team picked it up in a day with no real training, which never happens. I've already recommended them to two other founders.",
    name: 'Michael Chen',
    role: 'Founder',
    company: 'Vantage Studio',
    initials: 'MC',
  },
]

/* ------------------------------------------------------------------------ FAQ */

export const faqs: { question: string; answer: string }[] = [
  {
    question: 'What is digital transformation?',
    answer:
      'Digital transformation means replacing manual, disconnected ways of working with modern digital systems. In practice that could be automating a workflow, building custom software, or connecting the tools you already use. The goal is always the same — save time, reduce errors and help the business grow.',
  },
  {
    question: 'Can you build custom software?',
    answer:
      'Yes. Custom software is one of our core services. We build web applications, mobile apps, internal dashboards and client portals designed around how your business actually works, rather than forcing you into off-the-shelf tools.',
  },
  {
    question: 'Do you offer AI solutions?',
    answer:
      'We do — but only where it genuinely helps. That includes AI assistants, workflow automation, voice AI and knowledge tools. We are not an AI agency; AI is simply one of the tools we use to solve real business problems.',
  },
  {
    question: 'Can you improve existing systems?',
    answer:
      'Absolutely. Many of our projects start with what you already have. We can modernise, integrate and automate around existing systems so you keep what works and improve what does not.',
  },
  {
    question: 'Do you provide ongoing support?',
    answer:
      'Yes. We offer maintenance, monitoring, training and support retainers. We see launch as the start of the relationship — good systems keep improving with real-world use.',
  },
  {
    question: 'How long do projects take?',
    answer:
      'It depends on scope, but most engagements begin with a short discovery phase, followed by design and build in focused iterations. Smaller solutions can launch in a few weeks; larger platforms take longer. We give you a clear timeline before we start.',
  },
]
