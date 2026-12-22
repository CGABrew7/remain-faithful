import { COMPARE_UPDATED_ON } from '@/lib/competitor-pricing'
import {
  ALERT_TRIGGER,
  FAQ_ANDROID,
  FAQ_CHURCH,
  FAQ_CLOUD,
  FAQ_COST,
  FAQ_DEEP_SCAN,
  FAQ_PARTNERS_SEE,
  FAQ_SLIP,
  FAQ_SPOUSE,
} from '@/lib/product-copy'
import { donationsEnabled } from '@/lib/donations'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Remain Faithful',
  legalName: 'Woodfield Foundation, Inc.',
  url: 'https://www.remainfaithful.com',
  description: 'Free accountability with people you choose. Groups of up to 12, daily check-ins, and protection on your own iPhone.',
  founder: {
    '@type': 'Person',
    name: 'Jeff Brewer',
    url: 'https://www.remainfaithful.com/about',
  },
  sameAs: [
    'https://github.com/CGABrew7/remain-faithful',
  ],
  nonprofitStatus: 'Nonprofit501c3',
  parentOrganization: {
    '@type': 'NGO',
    name: 'Woodfield Foundation, Inc.',
    legalName: 'Woodfield Foundation, Inc.',
    nonprofitStatus: 'Nonprofit501c3',
  },
}

export const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Remain Faithful',
  operatingSystem: 'iOS 17+',
  applicationCategory: 'LifestyleApplication',
  description: 'A free accountability app for iPhone. Choose people you trust, set protection on your own iPhone, and check in every day. Images and screen content stay on your phone, and are never uploaded to the cloud.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  featureList: [
    'Alerts: an on-device schedule, with a partner notice when you turn it off',
    'Blocking: Screen Time shield, Apple adult web filter, and a notice you send with Tell my partner',
    'Session Shield: chosen apps stay shielded until you start a Deep Scan broadcast',
    'Optional on-device Deep Scan',
    'Accountability partners and groups of up to 12 with a shared covenant',
    'Daily check-ins',
    'Future Self voice recordings in your own voice',
    'I Need Support, a one-tap message to partners and group',
    'Open source codebase',
    donationsEnabled() ? 'Free forever, donation funded' : 'Free forever, with no subscription',
  ],
  author: {
    '@type': 'Organization',
    name: 'Woodfield Foundation, Inc.',
    legalName: 'Woodfield Foundation, Inc.',
  },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Remain Faithful',
  url: 'https://www.remainfaithful.com',
  description: 'Free accountability with people you choose.',
}

/** Questions on the home page. The visible list and the FAQ schema both read this. */
export const homepageFaqs = [
  { q: 'Is anything on my screen uploaded to the cloud?', a: FAQ_CLOUD },
  { q: 'What do my partners see?', a: FAQ_PARTNERS_SEE },
  { q: 'What happens if I slip?', a: FAQ_SLIP },
  { q: 'Can my spouse be my partner?', a: FAQ_SPOUSE },
  { q: 'Can our church use this for small groups?', a: FAQ_CHURCH },
  { q: 'What is Deep Scan?', a: FAQ_DEEP_SCAN },
  { q: 'Is it really free?', a: FAQ_COST },
  { q: 'Is there an Android version?', a: FAQ_ANDROID },
]

export const homepageFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homepageFaqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

/** Questions on How it works. The visible list and the FAQ schema both read this. */
export const howItWorksFaqs = [
  {
    q: 'Is Remain Faithful really free?',
    a: donationsEnabled()
      ? 'Yes, always. Every feature is included, with no subscription and no advertising. Voluntary donations from people who find it valuable keep it running.'
      : 'Yes, always. Every feature is included, with no subscription and no advertising.',
  },
  { q: 'Who sees my data?', a: `${FAQ_CLOUD} The privacy policy lists what a partner can receive.` },
  { q: 'What does Remain Faithful watch for?', a: `${ALERT_TRIGGER} ${FAQ_DEEP_SCAN}` },
  {
    q: 'What name do my partners see?',
    a: 'You choose your display name when you create your account, and your partners see that name. Accountability works best between people who know each other, so most people use their real name.',
  },
  {
    q: 'How do I leave a group?',
    a: 'Open Settings, tap Manage Groups, then tap Leave Group. The other members are notified. Your alert history stays with your account, and it is deleted when you delete the account.',
  },
  { q: 'Is there an Android version?', a: FAQ_ANDROID },
]

export const howItWorksFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: howItWorksFaqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export function blogPostSchema(post: {
  title: string
  description: string
  slug: string
  datePublished: string
  readTime: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url: `https://www.remainfaithful.com/blog/${post.slug}`,
    datePublished: post.datePublished,
    dateModified: post.datePublished,
    author: {
      '@type': 'Person',
      name: 'Jeff Brewer',
      url: 'https://www.remainfaithful.com/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Woodfield Foundation, Inc.',
      legalName: 'Woodfield Foundation, Inc.',
      url: 'https://www.remainfaithful.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.remainfaithful.com/blog/${post.slug}`,
    },
    timeRequired: post.readTime,
  }
}

export function comparisonSchema(competitor: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Remain Faithful vs ${competitor}: Detailed Comparison`,
    description: `A detailed comparison of Remain Faithful and ${competitor} for Christian accountability.`,
    url: `https://www.remainfaithful.com/compare/${competitor.toLowerCase().replace(/\s+/g, '-')}`,
    dateModified: COMPARE_UPDATED_ON,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'SoftwareApplication',
          name: 'Remain Faithful',
          applicationCategory: 'LifestyleApplication',
          operatingSystem: 'iOS 17+',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
        {
          '@type': 'SoftwareApplication',
          name: competitor,
          applicationCategory: 'LifestyleApplication',
        },
      ],
    },
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
