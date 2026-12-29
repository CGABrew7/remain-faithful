import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import FaqAccordion from '@/components/FaqAccordion'
import { CheckList, ClosingCta, SectionHead } from '@/components/PageParts'
import { comparisonSchema } from '@/lib/structured-data'
import { COMPARE_PRICING_NOTE, COMPARE_UPDATED_ON } from '@/lib/competitor-pricing'
import { UpdatedStamp } from '@/components/UpdatedStamp'
import { CheckedSources, WhatRemainFaithfulDoes } from '../what-rf-does'

export const metadata: Metadata = {
  title: 'Remain Faithful vs Accountable2You: Direct Comparison (2026)',
  description: `Remain Faithful is free on iPhone. Screenshots and browsing history stay on the phone. Accountable2You lists Personal at $11/month and Family at $16/month. Rechecked ${COMPARE_UPDATED_ON}.`,
  alternates: { canonical: 'https://www.remainfaithful.com/compare/accountable2you' },
}

const faqs = [
  {
    q: 'What is the main difference?',
    a: 'Remain Faithful is free on iPhone. It blocks apps you choose. Optional Session Shield holds those apps until you start Deep Scan, and optional Deep Scan classifies on the phone. A partner gets a fixed summary. Screenshots, page titles, and browsing history stay off that report. Accountable2You’s pricing page lists Personal at $11 a month or $121 a year, and Family at $16 a month or $176 a year. They say they do not capture screenshots. They do report browsing history, including Incognito, and full web page titles.',
  },
  {
    q: 'Does Accountable2You block websites?',
    a: 'Their pricing FAQ says they do not block websites or filter content. They describe Accountable2You as an accountability and reporting tool. Remain Faithful can block apps and categories you choose, using Apple Family Controls. Opening a blocked app shows the Screen Time shield. That shield does not itself send an alert.',
  },
  {
    q: 'Can I switch from Accountable2You to Remain Faithful?',
    a: `You can set up Remain Faithful on an iPhone running iOS 17 or later and invite your partners. Remain Faithful’s current app is for iPhone. Accountable2You’s iOS page covers iPhone and iPad, and the site also lists Windows, Mac, Android, Chromebook, and Linux. Their public pages checked on ${COMPARE_UPDATED_ON} do not describe a required VPN-profile removal step. End the Accountable2You plan from their own account.`,
  },
  {
    q: 'Does Remain Faithful send web page titles the way Accountable2You does?',
    a: 'Remain Faithful keeps web page titles and browsing history on the phone. A partner can receive time, category, severity, a confidence level when Deep Scan sends one, and a fixed summary or a check-in note you write. Those fixed summaries do not name the app. The privacy page lists the fields. Accountable2You’s features page says reports include full web page titles, and that Incognito and private browsing are visible to partners.',
  },
]

const pageFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

const rows = [
  ['Price', 'Free. No subscription.', 'Personal: $11/month or $121/year ($10.08/month, billed annually). Family: $16/month or $176/year ($14.67/month, billed annually).'],
  ['Who that covers', 'You, plus the partners you invite. A group holds up to 12.', 'Personal: up to 6 active installs and unlimited partners. Family: up to 20 active installs, parent and child accounts, and time-monitoring alerts.'],
  ['Devices', 'iPhone (iOS 17+)', 'iOS page: iPhone and iPad. Site list: Windows, Mac, Android, iOS (iPhone), Chromebook, and Linux.'],
  ['How it watches', 'Apple Family Controls for apps and categories you choose. Optional Session Shield keeps those apps shielded until you start Deep Scan. Optional Deep Scan classifies on the phone.', 'iOS page: VPN technology records browser activity in Safari, Chrome, or any browser. They say iOS cannot reliably monitor activity inside non-browser apps.'],
  ['Browsing history and page titles', 'Not collected, stored, or transmitted.', 'Yes. Browsing history, including Incognito, and full web page titles. Features page: stored 15 days, with export after that.'],
  ['Screenshots', 'Stay on the phone.', 'Their pricing FAQ says they do not capture screenshots.'],
  ['What a partner receives', 'Time, category, severity, a confidence level when Deep Scan sends one, and a fixed summary. Page titles stay off that report.', 'Activity reports and alerts. You can set full reports, alerts only, or reports from specific devices.'],
  ['Blocking', 'Chosen apps and categories, with Apple’s Screen Time shield.', 'Pricing FAQ: they do not block websites or filter content.'],
  ['Source you can read', 'iOS app, backend, and website on GitHub.', 'The pricing, features, and iOS pages do not publish the source.'],
]

export default function Accountable2YouCompare() {
  return (
    <>
      <JsonLd data={comparisonSchema('Accountable2You')} />
      <JsonLd data={pageFaqSchema} />

      <PageHero
        breadcrumbs={[
          { name: 'Compare', url: 'https://www.remainfaithful.com/compare' },
          { name: 'Accountable2You', url: 'https://www.remainfaithful.com/compare/accountable2you' },
        ]}
        kicker="Compare"
        title="Remain Faithful vs Accountable2You"
        lede="Remain Faithful is free on iPhone. Screenshots, page titles, and browsing history stay off the partner report."
        actions={<UpdatedStamp />}
      />

      <section className="section pb-0">
        <div className="shell">
          <p className="lede max-w-[62ch]">{faqs[0].a}</p>
          <p className="mt-5 max-w-[70ch] leading-relaxed text-ink-soft">
            We built Remain Faithful. The prices and features below are what each public site said on the date in the stamp.
          </p>
        </div>
      </section>

      <WhatRemainFaithfulDoes />

      <section className="section bg-white">
        <div className="shell">
          <SectionHead title="Side by side" />
          <p className="mb-5 max-w-[70ch] text-[0.95rem] text-ink-faint">{COMPARE_PRICING_NOTE}</p>
          <div className="surface overflow-x-auto !bg-paper" role="region" aria-label="Remain Faithful and Accountable2You" tabIndex={0}>
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="text-ink">
                  <th scope="col" className="px-5 py-4 font-semibold">Feature</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Remain Faithful</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Accountable2You</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([feature, rf, a2y]) => (
                  <tr key={feature} className="border-t border-hairline align-top">
                    <th scope="row" className="px-5 py-4 font-medium text-ink">{feature}</th>
                    <td className="px-5 py-4 text-ink">{rf}</td>
                    <td className="px-5 py-4 text-ink-soft">{a2y}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="What their public pages say" />
          <div className="grid gap-4">
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">Personal, Family, and the other plans</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The individual pricing page says “Choose your plan and get started with our 30-day money-back guarantee.” Annual cards say GET 1 MONTH FREE. The page does not show an end date for that line. Personal is $11 per month or $121 per year, shown as $10.08 per month billed annually, with up to 6 active installs and unlimited partners. Family is $16 per month or $176 per year, shown as $14.67 per month billed annually, with up to 20 active installs, parent and child accounts, and time-monitoring alerts. The same site lists more plans. The business page lists an organization plan at $50 per month plus $2 per active installation per month, and says the $50 base fee does not include installs. The ministry page lists Foundation at 25 credits for $155 per month ($6.20 per credit), Launch at 40 credits for $240 ($6.00 per credit), Growth at 60 credits for $345 ($5.75 per credit), and Impact at 100 credits for $550 ($5.50 per credit). A personal account uses 1 credit and up to 6 devices. A family account uses 2 credits and up to 20 devices. The school page does not list a price. It includes the line “No sharing URLs or screenshots.”
              </p>
            </article>
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">Reports, screenshots, and blocking</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The pricing page says reports include internet browsing history, even in Incognito, plus app and device usage. The features page says reports include full web page titles, with color ratings, and that every action is stored for 15 days, with export after that. The pricing FAQ says they do not capture screenshots, and that they do not block websites or filter content. A partner can receive full activity reports, alerts only, or reports from specific devices. The pricing page says you can opt out of recording sensitive apps on Windows, Mac, and Android. The features page says an enhanced app from support can show texts and calls on Android only.
              </p>
            </article>
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">iPhone, in their words</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The iOS page says VPN technology records internet activity in Safari, Chrome, or any browser, and shows the title of each web page. It says that, because of iOS limits, they cannot reliably monitor activity inside non-browser apps, including Facebook, Instagram, and TikTok. Alerts on that page are Reports app notifications and email. The monitoring table marks iOS app usage as limited, YouTube as limited, and social media as in the browser only. The calls and texts cell for iOS is a dash. The note says call and text monitoring on Android requires an enhanced app from support.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="heading">Accountable2You fits when</h2>
            <CheckList
              className="mt-5"
              items={[
                'You need iPad, Android, Windows, Mac, Linux, or Chromebook coverage',
                'A partner should see browsing history and page titles',
                'The public Personal, Family, ministry, or organization price fits',
              ]}
            />
          </div>
          <div>
            <h2 className="heading">Remain Faithful fits when</h2>
            <CheckList
              className="mt-5"
              items={[
                'You are on iPhone and want on-device classification at no cost',
                'You want Session Shield, optional Deep Scan, and check-ins on the phone',
                'You want browsing history, page titles, and screenshots to stay on the phone',
                'You want to read the source',
                'You want a group of up to 12 people included',
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Frequently asked questions" />
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      <CheckedSources links={[
        { href: 'https://accountable2you.com/pricing/', title: 'Accountable2You pricing' },
        { href: 'https://accountable2you.com/features/', title: 'Accountable2You features' },
        { href: 'https://accountable2you.com/ios', title: 'Accountable2You for iPhone and iPad' },
        { href: 'https://accountable2you.com/monitoring/', title: 'What Accountable2You monitors' },
        { href: 'https://accountable2you.com/business/', title: 'Accountable2You organization plan' },
        { href: 'https://accountable2you.com/ministry/', title: 'Accountable2You ministry plans' },
        { href: 'https://accountable2you.com/school/', title: 'Accountable2You for schools' },
      ]} />

      <section className="section pt-0">
        <div className="shell grid gap-4 sm:grid-cols-2">
          <Link href="/compare/covenant-eyes" className="surface surface-link text-wax">Remain Faithful vs Covenant Eyes</Link>
          <Link href="/compare/ever-accountable" className="surface surface-link text-wax">Remain Faithful vs Ever Accountable</Link>
        </div>
      </section>

      <ClosingCta title="Try Remain Faithful free">
        No subscription. Screenshots stay on your phone.
      </ClosingCta>
    </>
  )
}
