/** @type {import('next').NextConfig} */

function contentSecurityPolicy() {
  const gaEnabled = Boolean(process.env.NEXT_PUBLIC_GA_ID)
  const scriptSrc = ["'self'", "'unsafe-inline'"]
  const imgSrc = ["'self'", 'data:']
  const connectSrc = ["'self'"]

  scriptSrc.push('https://*.clarity.ms', 'https://c.bing.com', 'https://challenges.cloudflare.com')
  imgSrc.push('https://*.clarity.ms', 'https://c.bing.com')
  connectSrc.push('https://*.clarity.ms', 'https://c.bing.com', 'https://challenges.cloudflare.com')

  if (gaEnabled) {
    scriptSrc.push(
      'https://www.googletagmanager.com',
      'https://www.google-analytics.com',
    )
    imgSrc.push(
      'https://www.google-analytics.com',
      'https://www.googletagmanager.com',
    )
    connectSrc.push(
      'https://www.google-analytics.com',
      'https://analytics.google.com',
      'https://*.google-analytics.com',
      'https://*.analytics.google.com',
      'https://www.googletagmanager.com',
    )
  }

  return [
    "default-src 'self'",
    `script-src ${scriptSrc.join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src ${imgSrc.join(' ')}`,
    "font-src 'self'",
    `connect-src ${connectSrc.join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "frame-src https://challenges.cloudflare.com",
    'upgrade-insecure-requests',
  ].join('; ')
}

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Content-Security-Policy', value: contentSecurityPolicy() },
]

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
  },
  async headers() {
    return [
      { source: '/', headers: securityHeaders },
      { source: '/:path*', headers: securityHeaders },
    ]
  },
  async rewrites() {
    return [
      { source: '/.well-known/assetlinks.json', destination: '/api/assetlinks' },
      { source: '/.well-known/apple-app-site-association', destination: '/api/apple-app-site-association' },
      { source: '/apple-app-site-association', destination: '/api/apple-app-site-association' },
    ]
  },
}

module.exports = nextConfig
