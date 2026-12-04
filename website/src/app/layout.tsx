import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import { JsonLd } from '@/components/JsonLd'
import AnalyticsConsent from '@/components/AnalyticsConsent'
import MicrosoftClarity from '@/components/MicrosoftClarity'
import PageBeacon from '@/components/PageBeacon'
import SiteChrome from '@/components/SiteChrome'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'
import { SITE_ORIGIN } from '@/lib/site'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-source',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Remain Faithful: Accountability That Works',
    template: '%s | Remain Faithful',
  },
  description:
    'Free peer accountability for Christians committed to purity. On-device AI, privacy-first, built on trust, not surveillance. Available for iPhone (iOS 17+).',
  keywords: [
    'accountability app',
    'purity',
    'Christian accountability',
    'accountability partner',
    'purity app',
    'church accountability',
    'small group accountability',
    'screen monitoring',
    'privacy-first',
    'open source accountability',
    'free accountability app',
  ],
  authors: [{ name: 'Jeff Brewer' }],
  creator: 'Jeff Brewer',
  publisher: 'Woodfield Foundation, Inc.',
  metadataBase: new URL(SITE_ORIGIN),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Remain Faithful',
    title: 'Remain Faithful: Accountability That Works',
    description:
      'Free peer accountability for Christians committed to purity. On-device AI, privacy-first, built on trust, not surveillance.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Remain Faithful: Accountability That Works',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remain Faithful: Accountability That Works',
    description:
      'Free peer accountability for Christians committed to purity. On-device AI, privacy-first.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-192x192.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: [{ url: '/favicon.ico' }],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: '#12214C',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  return (
    <html lang="en" className={`scroll-smooth ${playfair.variable} ${sourceSans.variable}`}>
      <head />
      <body className="text-ink-soft font-sans">
        <a href="#main" className="skip">Skip to content</a>
        <Suspense fallback={null}>
          <PageBeacon />
        </Suspense>
        <AnalyticsConsent gaId={gaId} />
        <MicrosoftClarity />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  )
}
