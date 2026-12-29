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
  title: 'Remain Faithful vs Covenant Eyes: Direct Comparison (2026)',
  description: 'Remain Faithful is free on iPhone and keeps screenshots on the device. Covenant Eyes Victory lists $19/month, $209/year, or $950 once, a 7-day free trial on monthly and annual plans, and Screen Accountability that shares screenshots with an ally.',
  alternates: { canonical: 'https://www.remainfaithful.com/compare/covenant-eyes' },
}

const faqs = [
  {
    q: 'What is the main difference?',
    a: 'Remain Faithful is free on iPhone. You choose a partner or a group. It can block apps you pick. Optional Session Shield holds those apps until you start Deep Scan, and optional Deep Scan classifies on the phone. Screenshots stay on the device. Covenant Eyes, on its Victory page, lists $19 a month, $209 a year, or $950 once. Monthly and annual plans include a 7-day free trial. Screen Accountability shares screenshots with an ally. On iPhone, the device line says Safari screenshots.',
  },
  {
    q: 'Can I switch from Covenant Eyes to Remain Faithful?',
    a: 'You can set up Remain Faithful on an iPhone running iOS 17 or later and invite your partners. Remain Faithful is for iPhone. Covenant Eyes lists iOS 17+, Mac 12+, Android 11+, and Windows 10+. End the Covenant Eyes plan from their own account.',
  },
  {
    q: 'Does Remain Faithful work on the same devices as Covenant Eyes?',
    a: 'Remain Faithful’s current app is iPhone on iOS 17 or later. The Victory page lists Screen Accountability and blocking on iOS 17+, Mac 12+, Android 11+, and Windows 10+. It says blocking and Screen Accountability are unavailable for Chromebook, Kindle, Smart TV, virtual reality, and Linux devices.',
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
  ['Price', 'Free. No subscription.', '$19/month, $209/year, or $950 once, on the Victory page web checkout'],
  ['Who that covers', 'You, plus the partners you invite. A group holds up to 12.', 'Unlimited devices for up to 10 users in a family. An ally can be invited for free.'],
  ['Devices', 'iPhone (iOS 17+)', 'iOS 17+, Mac 12+, Android 11+, Windows 10+. Unavailable for Chromebook, Kindle, Smart TV, virtual reality, and Linux devices.'],
  ['How it watches', 'Apple Family Controls for apps and categories you choose. Optional Session Shield keeps those apps shielded until you start Deep Scan. Optional Deep Scan classifies on the phone.', 'Screen Accountability shares screenshots with an ally. On iOS, the device line says Safari screenshots, plus explicit-domain reporting and blocking across apps.'],
  ['What a partner receives', 'Time, category, severity, a confidence level when Deep Scan sends one, and a fixed summary. The screenshot stays on the phone. The summary does not name the app.', 'Screenshots shared with an ally. The Victory page does not say how long those images are kept.'],
  ['Blocking', 'Chosen apps and categories, with Apple’s Screen Time shield. You can open Remain Faithful from the shield and tap Tell my partner.', 'Explicit-domain blocking, plus custom allow and block lists. On iOS they say to use Apple Screen Time restrictions for added protection.'],
  ['Source you can read', 'iOS app, backend, and website on GitHub.', 'The Victory page does not publish the source.'],
]

export default function CovenantEyesCompare() {
  return (
    <>
      <JsonLd data={comparisonSchema('Covenant Eyes')} />
      <JsonLd data={pageFaqSchema} />

      <PageHero
        breadcrumbs={[
          { name: 'Compare', url: 'https://www.remainfaithful.com/compare' },
          { name: 'Covenant Eyes', url: 'https://www.remainfaithful.com/compare/covenant-eyes' },
        ]}
        kicker="Compare"
        title="Remain Faithful vs Covenant Eyes"
        lede="Remain Faithful is free on iPhone, and screenshots stay on the device. Victory by Covenant Eyes shares screenshots with an ally."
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
          <div className="surface overflow-x-auto !bg-paper" role="region" aria-label="Remain Faithful and Covenant Eyes" tabIndex={0}>
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="text-ink">
                  <th scope="col" className="px-5 py-4 font-semibold">Feature</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Remain Faithful</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Covenant Eyes</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([feature, rf, ce]) => (
                  <tr key={feature} className="border-t border-hairline align-top">
                    <th scope="row" className="px-5 py-4 font-medium text-ink">{feature}</th>
                    <td className="px-5 py-4 text-ink">{rf}</td>
                    <td className="px-5 py-4 text-ink-soft">{ce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="What the Victory page says" />
          <div className="grid gap-4">
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">Price, trial, and guarantee</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The Victory page lists $19 per month, $209 per year, shown as $17.42 a month, and a $950 one-time lifetime payment. The hero line says 7 days free, $19 a month after, with a card required, and cancel anytime. Monthly and annual buttons say Start free trial. The annual card is marked One month free. The page says a 7-day free trial on monthly and annual plans includes full access, a credit card is required, and you can cancel anytime. The FAQ says to try Victory free for 7 days with an eligible monthly or yearly subscription, that the paid subscription begins when the trial ends unless you cancel, and that the Lifetime plan does not include a free trial. The page structured data also lists a 7-Day Free Trial offer at $0. The annual One month free line has no end date on the page. Bought directly from the website, first-time purchasers get a 30-day money-back guarantee. The 30 days start on day one of the free trial. If you subscribed through Apple or Google Play, their refund policies apply. These are the web checkout amounts.
              </p>
            </article>
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">Two lifetime savings sentences</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The Victory page says the $950 lifetime price saves 50% over 10 years. The lifetime membership page says lifetime saves 21% after 5 years and over 60% after 10 years. Both sentences are theirs.
              </p>
            </article>
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">Screenshots and devices</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The Victory page lists iOS 17+, Mac 12+, Android 11+, and Windows 10+. On iOS it says Safari screenshots, explicit-domain reporting and blocking across apps, and custom allow and block lists, and to use Apple Screen Time restrictions for added protection. On Mac, Android, and Windows it says screenshots shared with allies, explicit-domain blocking, and custom allow and block lists across apps and browsers. A check-ins line says screenshots and activity are shared. The Victory page does not say when those images are deleted. An ally can be invited for free, and the ally receives alerts and can see activity you share. Blocking and Screen Accountability are unavailable for Chromebook, Kindle, Smart TV, virtual reality, and Linux devices.
              </p>
            </article>
            <article className="surface p-6 sm:p-7">
              <h3 className="heading !text-[1.3rem]">Figures they publish</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                The Victory page menu says the mission launched 25 years ago. The same page says Victory has helped for more than 26 years, and it says to join over 1.7 million people who have used Covenant Eyes. Those are their figures.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="heading">Covenant Eyes fits when</h2>
            <CheckList
              className="mt-5"
              items={[
                'You need Mac, Android, or Windows as well as iPhone',
                'You want one paid account for up to 10 users in a family',
                'You want an ally to see screenshots',
                'You want the history and the 1.7 million figure they state',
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
                'You want screenshots to stay on the phone',
                'You want a partner alert that is a summary',
                'You want to read the iOS app, backend, and website source',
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
        { href: 'https://www.covenanteyes.com/victory/', title: 'Victory by Covenant Eyes' },
        { href: 'https://www.covenanteyes.com/victory/lifetime-membership/', title: 'Victory lifetime membership' },
      ]} />

      <section className="section pt-0">
        <div className="shell grid gap-4 sm:grid-cols-2">
          <Link href="/compare/ever-accountable" className="surface surface-link text-wax">Remain Faithful vs Ever Accountable</Link>
          <Link href="/compare/accountable2you" className="surface surface-link text-wax">Remain Faithful vs Accountable2You</Link>
        </div>
      </section>

      <ClosingCta title="Try Remain Faithful free">
        No subscription. Screenshots stay on your phone.
      </ClosingCta>
    </>
  )
}
