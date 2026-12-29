import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import FaqAccordion from '@/components/FaqAccordion'
import { CheckList, ClosingCta, SectionHead } from '@/components/PageParts'
import { comparisonSchema } from '@/lib/structured-data'
import { COMPARE_PRICING_NOTE } from '@/lib/competitor-pricing'
import { UpdatedStamp } from '@/components/UpdatedStamp'
import { CheckedSources, WhatRemainFaithfulDoes } from '../what-rf-does'

export const metadata: Metadata = {
  title: 'Remain Faithful vs Ever Accountable: Direct Comparison (2026)',
  description: 'Remain Faithful is free on iPhone and keeps screenshots on the device. During the holiday sale, Ever Accountable shows $14.99/month for the first 12 months, then $18/month, and $129 for the first year, renewing at $179.',
  alternates: { canonical: 'https://www.remainfaithful.com/compare/ever-accountable' },
}

const faqs = [
  {
    q: 'What is the main difference?',
    a: 'Remain Faithful is free on iPhone. Optional Session Shield holds chosen apps until you start Deep Scan. Optional Deep Scan classifies on the phone, and screenshots stay on the device. A partner gets a fixed summary. Screenshots and browsing history stay off that report. During the holiday sale, Ever Accountable’s plans page shows $14.99 a month for the first 12 months, then $18 a month, and $129 for the first year, renewing at $179 a year. Their how-it-works page says partners have access to browsing history. Their plans table checks Screenshot Accountability on every platform they list. A June 6, 2026 post says an AI on the iPhone looks at the screen. Those statements describe different sharing, and this page keeps them separate.',
  },
  {
    q: 'Does Ever Accountable also classify on the iPhone?',
    a: 'Their June 6, 2026 post says they use the iPhone’s screen-recording feature so an AI on the phone can look at the screen, and that it is not a video anyone watches. Their iOS explainer says App Unlock uses an AI to watch the screen for sexualized content, and that it is not recording a video. The founder note on that page says a partner can see when something sexualized shows up. Their plans table still checks Screenshot Accountability for iPhone and iPad. Their how-it-works page still says partners have browsing history. Remain Faithful is free, keeps screenshots on the phone, and publishes the iOS app, backend, and website source.',
  },
  {
    q: 'Can I switch from Ever Accountable to Remain Faithful?',
    a: 'You can set up Remain Faithful on an iPhone running iOS 17 or later and invite your partners. Remain Faithful is for iPhone. Ever Accountable lists Android, iPhone and iPad, Windows, Mac, ChromeOS, and Kindle. End the Ever Accountable plan from their own account.',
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
  ['Price', 'Free. No subscription.', 'Holiday sale, through the window on their plans page: $14.99/month for the first 12 months, then $18/month. Annual: $129 for the first year, renews at $179/year. A Lifetime card at $799 once, with $899 struck through, shows only in the lifetime test.'],
  ['Who that covers', 'You, plus the partners you invite. A group holds up to 12.', 'Monthly and annual cards: unlimited monitored devices, up to twelve family members, unlimited accountability partners, and text and email alerts. The footnote says family member functionality is launching in early 2027.'],
  ['Devices', 'iPhone (iOS 17+)', 'Plans table: Android, iPhone/iPad, Windows, Mac, ChromeOS, and Kindle. The FAQ also names Chromebook.'],
  ['How it watches', 'Apple Family Controls for apps and categories you choose. Optional Session Shield keeps those apps shielded until you start Deep Scan. Optional Deep Scan classifies on the phone.', 'How-it-works says partners have browsing history. The plans table checks Screenshot Accountability on each listed platform. A June 6, 2026 post describes on-phone AI for iPhone.'],
  ['What a partner receives', 'Time, category, severity, a confidence level when Deep Scan sends one, and a fixed summary. Screenshots and browsing history stay off that report.', 'How-it-works says partners see blacklisted or questionable content and have browsing history. The plans table checks Screenshot Accountability. The June 6 post says the iPhone AI is not a video anyone watches.'],
  ['Blocking', 'Chosen apps and categories, with Apple’s Screen Time shield. Optional Session Shield holds those apps until Deep Scan is running.', 'Plans table: checked for Android, iPhone/iPad, and Mac. Not checked for Windows, ChromeOS, or Kindle. Their FAQ says filtering on Android and iOS can be turned on at no extra charge, and that blocking is off by default.'],
  ['Coaching', 'Check-ins on the phone, and a voice recording that stays on the phone. No paid coaching plan.', 'Optional. Essential is $99/month. Premium is $197/month.'],
  ['Source you can read', 'iOS app, backend, and website on GitHub.', 'The plans and how-it-works pages do not publish the source.'],
]

export default function EverAccountableCompare() {
  return (
    <>
      <JsonLd data={comparisonSchema('Ever Accountable')} />
      <JsonLd data={pageFaqSchema} />

      <PageHero
        breadcrumbs={[
          { name: 'Compare', url: 'https://www.remainfaithful.com/compare' },
          { name: 'Ever Accountable', url: 'https://www.remainfaithful.com/compare/ever-accountable' },
        ]}
        kicker="Compare"
        title="Remain Faithful vs Ever Accountable"
        lede="Remain Faithful is free on iPhone, and screenshots stay on the device. Ever Accountable describes partner reports that include browsing history."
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
          <div className="surface overflow-x-auto !bg-paper" role="region" aria-label="Remain Faithful and Ever Accountable" tabIndex={0}>
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="text-ink">
                  <th scope="col" className="px-5 py-4 font-semibold">Feature</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Remain Faithful</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Ever Accountable</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([feature, rf, ea]) => (
                  <tr key={feature} className="border-t border-hairline align-top">
                    <th scope="row" className="px-5 py-4 font-medium text-ink">{feature}</th>
                    <td className="px-5 py-4 text-ink">{rf}</td>
                    <td className="px-5 py-4 text-ink-soft">{ea}</td>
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
              <h3 className="heading !text-[1.3rem]">Price, trial, sale, and coaching</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The home page says Holiday Special, and “New members save on every plan until January 2.” The plans page script turns holiday prices on from December 25, 2026 at 5:00 a.m. Eastern until January 3, 2027 at 5:00 a.m. Eastern. During that window the monthly card shows $18 struck through and $14.99 a month for the first 12 months, then $18 a month after 12 months, with a badge that says Save $36 in first year. The annual card shows $179 struck through and $129 a year, only $10.75 a month, for the first year, and renews at $179 a year. It also says Annual 2 Months Free and Save $50. Outside that window the plans page shows $18 a month and $179 a year, only $14.92 a month. Those buttons say a 14-day free trial. The page source also includes a Lifetime card. During the sale it shows $899 struck through and $799 once, only $6.65 a month over 10 years. Outside the sale it shows $899 once, only $7.49 a month over 10 years. The lifetime button says Get Lifetime access. That card stays hidden unless the page assigns the lifetime test. A plans FAQ says they will refund payments for up to 90 days. Coaching is separate. Essential is $99 per month: one call, 30 minutes, one weekly check-in, and a weekly report review. Premium is $197 per month: two calls, 60 minutes each, twice-weekly check-ins, a weekly report review, and priority support after relapse. The Premium card strikes through 30 minutes and shows 2 hours. It is marked Best value.
              </p>
            </article>
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">Family members, and the device table</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The monthly and annual cards say unlimited monitored devices, up to twelve family members, unlimited accountability partners, and text and email alerts. The lifetime card says unlimited family members. A footnote says family member functionality is launching in early 2027. The plan cards describe family members. The FAQ says the subscription covers all of your devices, with no device limit. The table columns are Android, iPhone/iPad, Windows, Mac, ChromeOS, and Kindle. The FAQ names Android, iOS, Windows, MacOS, Chromebook, and Kindle. A footer line says 5 platforms. This page uses the named list. Screenshot Accountability is checked in every column. “Shares content viewed inside apps” is checked for Android, iPhone/iPad, Windows, Mac, and Kindle. The iPhone/iPad cell also says Most Apps. The Windows cell also says Common Apps. ChromeOS is not checked for in-app content. Blocking is checked for Android, iPhone/iPad, and Mac, and not for Windows, ChromeOS, or Kindle.
              </p>
            </article>
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">iPhone, in their words</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The June 6, 2026 post says they rebuilt the iPhone app four times over six years. It says protection for a social app, or a browser other than Safari, starts with a button and takes about four seconds. It says the AI uses about 1% of the battery while it is on. The iOS explainer describes three layers you choose: accountability, on-screen warnings, and optional blocking. Protected apps stay locked until App Unlock. App Unlock uses an AI to watch the screen. The founder note says that if something sexualized shows up, he is warned, it can be blocked, and his accountability partner can see. Taking an app off the protected list is not an instant alert. Their explainer says time in unprotected apps that are known to contain sexualized content is included in the weekly report. The plans FAQ says filtering on Android and iOS can be turned on at no extra charge, that it is off by default, and that it uses safe search and filters known porn, malware, and spyware sites. The plans page footer says 700,000+ installs. That is their figure.
              </p>
            </article>
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">What these pages say separately</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                How-it-works says partners have browsing history and will see blacklisted or questionable content. The plans table checks Screenshot Accountability, including on iPhone and iPad. The June 6 post and the iOS explainer say the on-phone AI is not a video anyone watches. Those pages are all public. This comparison leaves those statements separate.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="heading">Ever Accountable fits when</h2>
            <CheckList
              className="mt-5"
              items={[
                'You need Android, Windows, Mac, Chromebook, or Kindle today',
                'You want the install count they publish (700,000+)',
                'You want the optional coaching plans on their plans page',
                'You are ready to pay the public monthly, yearly, or lifetime price',
              ]}
            />
          </div>
          <div>
            <h2 className="heading">Remain Faithful fits when</h2>
            <CheckList
              className="mt-5"
              items={[
                'You are on iPhone and want protection with no subscription',
                'You want Session Shield, optional Deep Scan, and check-ins on the phone',
                'You want the partner report to be a summary, with screenshots and browsing history staying on the phone',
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
        { href: 'https://everaccountable.com/', title: 'Ever Accountable home' },
        { href: 'https://everaccountable.com/plans/', title: 'Ever Accountable plans' },
        { href: 'https://everaccountable.com/how-it-works/', title: 'Ever Accountable how it works' },
        { href: 'https://everaccountable.com/blog/how-ever-accountable-sees-inside-any-iphone-app/', title: 'June 6, 2026 post on iPhone protection' },
        { href: 'https://everaccountable.com/ios-nextgen-explainer/', title: 'Ever Accountable iOS explainer' },
      ]} />

      <section className="section pt-0">
        <div className="shell grid gap-4 sm:grid-cols-2">
          <Link href="/compare/covenant-eyes" className="surface surface-link text-wax">Remain Faithful vs Covenant Eyes</Link>
          <Link href="/compare/accountable2you" className="surface surface-link text-wax">Remain Faithful vs Accountable2You</Link>
        </div>
      </section>

      <ClosingCta title="Try Remain Faithful free">
        No subscription. Screenshots stay on your phone.
      </ClosingCta>
    </>
  )
}
