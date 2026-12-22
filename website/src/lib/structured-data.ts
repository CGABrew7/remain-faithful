import { COMPARE_UPDATED_ON } from '@/lib/competitor-pricing'
import {
  ALERT_TRIGGER,
  FAQ_ANDROID,
  FAQ_CHURCH,
  FAQ_COST,
  FAQ_DEEP_SCAN,
  FAQ_PARTNERS_SEE,
  FAQ_SLIP,
  FAQ_SPOUSE,
  PRIVACY_POINTER,
} from '@/lib/product-copy'
import { donationsEnabled } from '@/lib/donations'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Remain Faithful',
  legalName: 'Woodfield Foundation, Inc.',
  url: 'https://www.remainfaithful.com',
  description: 'Free accountability for adults, with people they choose. Groups of up to 12, daily check-ins, and protection on your own iPhone.',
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
  description: 'A free accountability app for adults. Choose people you trust, set protection on your own iPhone, and check in every day. Screenshots and screen content stay on the device.',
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
  description: 'Free accountability for adults, with people they choose.',
}

/** Questions on the home page. The visible list and the FAQ schema both read this. */
export const homepageFaqs = [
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

export const howItWorksFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is Remain Faithful really free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: donationsEnabled()
          ? 'Yes, always. Remain Faithful has no subscription tier, no premium features, and no advertising. The app is sustained by voluntary donations from users who find it valuable. This model is committed to indefinitely.'
          : 'Yes, always. Remain Faithful has no subscription tier, no premium features, and no advertising.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who sees my data when using Remain Faithful?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: PRIVACY_POINTER,
      },
    },
    {
      '@type': 'Question',
      name: 'What exactly does Remain Faithful monitor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${ALERT_TRIGGER} ${FAQ_DEEP_SCAN}`,
      },
    },
    {
      '@type': 'Question',
      name: 'Can I be anonymous on Remain Faithful?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You choose your display name when you create your account, and your partners see that name. Accountability works best between people who know each other, so most people use their real name.',
      },
    },
  ],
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
