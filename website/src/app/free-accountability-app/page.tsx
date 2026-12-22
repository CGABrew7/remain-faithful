import type { Metadata } from 'next'
import Link from 'next/link'
import AppStoreLink from '@/components/AppStoreLink'
import FaqAccordion from '@/components/FaqAccordion'
import { JsonLd } from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import { CheckList, ClosingCta, SectionHead } from '@/components/PageParts'
import { softwareApplicationSchema } from '@/lib/structured-data'
import { COMPETITOR_PRICING_NOTE } from '@/lib/competitor-pricing'
import { donationsEnabled } from '@/lib/donations'

export const metadata: Metadata = {
  title: 'Free Accountability App for iPhone | No Subscription, No Ads',
  description: 'Remain Faithful is a free accountability app for iPhone, with every feature included. Partners, groups of up to 12, daily check-ins, blocking, and on-device Deep Scan.',
  alternates: { canonical: 'https://www.remainfaithful.com/free-accountability-app' },
}

const faqs = [
  {
    q: 'Why is Remain Faithful free?',
    a: 'Voluntary donations through Woodfield Foundation, Inc., a 501(c)(3) nonprofit, pay for it. The founder believes everyone should have a friend in their corner, whatever their budget. People who find the app valuable can choose to support it, and everyone uses the same app.',
  },
  {
    q: 'Will Remain Faithful stay free?',
    a: 'Yes. Every feature is included today, and every feature will stay included. The donation model was chosen so the only goal is helping people.',
  },
  {
    q: 'How is it paid for?',
    a: 'Remain Faithful is a nonprofit project sustained by voluntary donations. Gifts cover servers and push notifications, development time is volunteered, and the founder personally funds any shortfall.',
  },
  {
    q: 'How do I know my data stays private?',
    a: 'The source code is public on GitHub, so anyone can read exactly how it works. Your screen content stays on your phone, and your information is never sold.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

const pricing = [
  ['Remain Faithful', 'Free', 'Every feature included'],
  ['Covenant Eyes', '$18/mo or $198/yr', 'Account price, not per-user'],
  ['Ever Accountable', '$129/yr', 'One reporting user'],
  ['Accountable2You', '$121/yr', 'Personal plan'],
]

export default function FreeAccountabilityApp() {
  const giving = donationsEnabled()
  return (
    <>
      <JsonLd data={softwareApplicationSchema} />
      {giving && <JsonLd data={faqSchema} />}

      <PageHero
        breadcrumbs={[{ name: 'Free accountability app', url: 'https://www.remainfaithful.com/free-accountability-app' }]}
        title="A free accountability app with everything included"
        lede="Remain Faithful gives every adult the same full app on iPhone: partners, groups, daily check-ins, blocking, and an optional on-device Deep Scan. It is free the way a library is free, because it belongs to everyone who needs it."
        actions={
          <>
            <AppStoreLink />
            <Link href="/how-it-works" className="btn-ghost">See how it works</Link>
          </>
        }
      />

      <section className="section">
        <div className="shell">
          <SectionHead title="Everything you get, from day one" />
          <CheckList
            className="gap-y-4 text-lg sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12"
            items={[
              'One-to-one accountability partners',
              'Groups of up to 12 with a shared covenant',
              'Daily check-ins with a gentle reminder',
              'Blocking for the apps and categories you choose',
              'Alerts when your protection changes',
              'Session Shield for the apps that need extra care',
              'Future Self recordings in your own voice',
              'I Need Support, one tap to reach your people',
              'Deep Scan, an optional check that runs on your phone',
              'Screen content that stays on your device',
              'Source code anyone can read on GitHub',
              'An ad-free app for every adult',
            ]}
          />
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <SectionHead title="What the same kind of help costs elsewhere">
            Published prices from the most common accountability apps.
          </SectionHead>
          <div className="surface overflow-x-auto !bg-paper" role="region" aria-label="Published prices" tabIndex={0}>
            <table className="w-full min-w-[34rem] text-left">
              <thead>
                <tr className="text-ink">
                  <th className="px-6 py-5 font-semibold sm:px-8">App</th>
                  <th className="px-6 py-5 font-semibold">Public list price</th>
                  <th className="px-6 py-5 font-semibold sm:px-8">Notes</th>
                </tr>
              </thead>
              <tbody>
                {pricing.map(([app, price, note], i) => (
                  <tr key={app} className={`border-t border-hairline ${i === 0 ? 'bg-wax/20 font-semibold text-ink' : ''}`}>
                    <td className="px-6 py-5 text-ink sm:px-8">{app}</td>
                    <td className="px-6 py-5 tabular-nums">{price}</td>
                    <td className="px-6 py-5 sm:px-8">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-[80ch] text-[0.95rem] text-ink-faint">{COMPETITOR_PRICING_NOTE}</p>
          <p className="mt-6 leading-relaxed">
            Read the full comparisons:{' '}
            <Link href="/compare/covenant-eyes" className="link">Covenant Eyes</Link>,{' '}
            <Link href="/compare/ever-accountable" className="link">Ever Accountable</Link>, and{' '}
            <Link href="/compare/accountable2you" className="link">Accountable2You</Link>.
          </p>
        </div>
      </section>

      {giving && (
        <section className="section">
          <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Carried by people who care</h2>
              <p className="lede mt-6">
                Remain Faithful is a project of Woodfield Foundation, Inc., a 501(c)(3) nonprofit. Donations are tax-deductible to the extent allowed by law.
              </p>
              <Link href="/give" className="btn-ghost mt-8">Give a gift</Link>
            </div>
            <FaqAccordion faqs={faqs} />
          </div>
        </section>
      )}

      <ClosingCta title="Start today, for free">
        Download the app, and invite one person you trust.
      </ClosingCta>
    </>
  )
}
