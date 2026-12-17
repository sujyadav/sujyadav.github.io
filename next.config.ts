import type { NextConfig } from 'next'

// Built as plain static files (the `out/` folder) so it can be hosted on GitHub Pages.
// GitHub Pages can't send custom response headers, so the security policy that used to live
// here is now a <meta> Content-Security-Policy in src/app/layout.tsx.
const nextConfig: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
}

export default nextConfig
