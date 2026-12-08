import { MetadataRoute } from 'next'
import { COMPARE_UPDATED_ON } from '@/lib/competitor-pricing'
import { SITE_ORIGIN } from '@/lib/site'
import { donationsEnabled } from '@/lib/donations'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_ORIGIN
  const now = new Date().toISOString()

  return [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/how-it-works`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 },
    ...(donationsEnabled()
      ? [{ url: `${baseUrl}/give`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 }]
      : []),
    { url: `${baseUrl}/app-guide`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/feedback`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.4 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/partners`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/privacy-architecture`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${baseUrl}/group-setup-guide`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${baseUrl}/blog/biblical-accountability`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/blog/why-accountability-fails`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/blog/setting-up-your-first-group`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/blog/science-of-peer-accountability`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/blog/on-device-privacy-explained`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/blog/covenant-model`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/blog/mens-ministry-accountability`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/compare`, lastModified: COMPARE_UPDATED_ON, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/compare/covenant-eyes`, lastModified: COMPARE_UPDATED_ON, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/compare/ever-accountable`, lastModified: COMPARE_UPDATED_ON, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/compare/accountable2you`, lastModified: COMPARE_UPDATED_ON, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/free-accountability-app`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/christian-accountability-app`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${baseUrl}/church-accountability`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/what-is-accountability-software`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
  ]
}
