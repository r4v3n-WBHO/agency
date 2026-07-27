// GitHub Pages serves a project repo from https://<user>.github.io/<repo>/.
// The workflow sets GITHUB_PAGES=true so the base path is only applied in that
// build — local `npm run dev` / `npm run build` stay at the site root.
const isPages = process.env.GITHUB_PAGES === 'true'
const basePath = isPages ? '/agency' : ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export — no server needed, hostable on GitHub Pages / any CDN.
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  // Emit /route/index.html so Pages resolves clean URLs reliably.
  trailingSlash: true,
  basePath,
  // Expose the base path to client code (e.g. for building asset URLs).
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    // The export target has no image optimisation server.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  // NOTE: custom headers() / redirects() are not applied to a static export.
  // Configure security headers at the host/CDN (GitHub Pages doesn't allow it).
}

export default nextConfig
