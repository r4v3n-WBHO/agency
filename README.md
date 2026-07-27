# Helix — Digital Transformation Consultancy

A premium, production-ready marketing website for a digital transformation
consultancy. Built to feel like the product: minimal, fast, and crafted.

Placeholder branding ("Helix") and content are designed to be swapped without
touching the layout or design system.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a token-driven design system (light/dark)
- **Framer Motion** for tasteful, reduced-motion-aware animation
- **lucide-react** icons
- **next-themes** for dark/light mode with no flash

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
app/                     Routes, metadata, SEO (sitemap, robots, manifest, OG image)
  page.tsx               Home page — composes all sections + JSON-LD
  layout.tsx             Root layout: fonts, metadata, theme, chrome
  blog | careers | resources   Placeholder routes (blog- & careers-ready)
components/
  ui/                    Design-system primitives (Button, Container, Reveal, …)
  layout/                Navbar, Footer, MobileCTA, CookieBanner, Newsletter
  sections/              Page sections (Hero, Services, Journey, …)
  providers/             ThemeProvider
lib/
  site.ts                Brand, contact details, navigation
  content.ts             Placeholder "CMS" content for every section
  utils.ts               cn() class helper
```

## Design system

All colour, typography and elevation tokens live as CSS variables in
`app/globals.css` (`:root` and `.dark`). Tailwind maps them to semantic names
(`bg`, `surface`, `fg`, `muted`, `line`, `accent`, …).

**Accent colour:** subtle emerald. To rebrand, change `--accent*` in
`app/globals.css` — nothing else needs to move.

## Replacing content

Everything a marketer edits lives in `lib/content.ts` and `lib/site.ts` as
plain, serialisable data — structured so a headless CMS (Sanity, Contentful,
Payload) can hydrate it at build time with minimal refactoring.

Icons are referenced by string key (see `components/ui/icon.tsx`) so the content
layer stays free of React imports.

## Deployment (GitHub Pages)

The site is a **static export** (`output: 'export'`). A GitHub Actions workflow
(`.github/workflows/deploy.yml`) builds and publishes it to GitHub Pages on
every push to `main`.

Because this is a project repo, Pages serves it from a sub-path
(`https://<user>.github.io/agency/`). The build sets `GITHUB_PAGES=true`, which
applies `basePath: '/agency'`. Local `npm run dev` / `npm run build` stay at the
root — no base path.

First deploy: push to `main` and let the workflow run. It enables Pages
automatically (Actions source). To host elsewhere at the root, deploy the `out/`
folder from a normal `npm run build` (without `GITHUB_PAGES`).

## Notes before launch

- Set `siteConfig.url`, contact details and social links in `lib/site.ts`.
- Wire the contact form (`components/sections/contact.tsx`) and newsletter to a
  real endpoint or form provider.
- Replace the calendar/map placeholders with a real scheduler (e.g. Cal.com) and
  an embedded map.
- Swap testimonial/case-study placeholders for real, approved content.
