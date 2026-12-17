import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { profile } from '@/content'
import { SITE_URL as SITE } from '@/site'
import './globals.css'

// Self-hosted (no request to Google). Archivo's width axis is part of the design.
const archivo = localFont({
  src: '../fonts/archivo-wdth.woff2',
  variable: '--font-archivo',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
})

const jetbrains = localFont({
  src: '../fonts/jetbrains-mono.woff2',
  variable: '--font-jetbrains',
  weight: '100 800',
  display: 'swap',
  preload: false,
})

const description =
  'Sujeet Yadav, security engineer. Penetration testing and AI security. M.S. Cybersecurity, Rowan University (Dec 2026), with a self-built home lab, hands-on projects, and an article on AI agent security.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Sujeet Yadav, security engineer',
  description,
  alternates: { canonical: SITE + '/' },
  openGraph: {
    type: 'website',
    url: SITE,
    title: 'Sujeet Yadav, security engineer',
    description,
    images: [{ url: SITE + '/og.png', width: 1200, height: 630, alt: 'Sujeet Yadav’s access badge' }],
  },
  twitter: { card: 'summary_large_image', title: 'Sujeet Yadav, security engineer', description, images: [SITE + '/og.png'] },
}

export const viewport: Viewport = {
  themeColor: '#bab9b7',
  colorScheme: 'light',
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  alumniOf: 'Rowan University',
  sameAs: [profile.links.linkedin, profile.links.github].filter(Boolean),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrains.variable}`}>
      <head>
        {/* GitHub Pages can't send security headers, so the policy is declared here instead.
            Only in production: Next.js dev mode (Turbopack/Fast Refresh) needs eval(), which
            this policy intentionally forbids. The static production build never uses eval(). */}
        {process.env.NODE_ENV === 'production' && (
          <meta
            httpEquiv="Content-Security-Policy"
            content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:"
          />
        )}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brass focus:text-paper focus:px-5 focus:py-3 focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  )
}
