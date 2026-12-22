import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import { Source_Sans_3, Source_Serif_4 } from 'next/font/google'
import './globals.css'
import { JsonLd } from '@/components/JsonLd'
import AnalyticsConsent from '@/components/AnalyticsConsent'
import MicrosoftClarity from '@/components/MicrosoftClarity'
import PageBeacon from '@/components/PageBeacon'
import SiteChrome from '@/components/SiteChrome'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'
import { SITE_ORIGIN } from '@/lib/site'

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-serif',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Remain Faithful: Free accountability with people you trust',
    template: '%s | Remain Faithful',
  },
  description:
    'Choose people you trust, set protection on your own iPhone, and check in every day. Free for everyone. Your images and screen content stay on your phone, never uploaded to the cloud.',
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
  itunes: { appId: '6774615426' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Remain Faithful',
    title: 'Remain Faithful: Free accountability with people you trust',
    description:
      'Choose people you trust, set protection on your own iPhone, and check in every day. Free for everyone, and your screen content stays on your phone.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Remain Faithful: Free accountability with people you trust',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remain Faithful: Free accountability with people you trust',
    description:
      'Choose people you trust, set protection on your own iPhone, and check in every day. Free for everyone, and your screen content stays on your phone.',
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
  themeColor: '#0A1638',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  return (
    <html lang="en" className={`${sourceSerif.variable} ${sourceSans.variable}`}>
      <body className="night font-sans">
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
