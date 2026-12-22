import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { ClosingCta } from '@/components/PageParts'
import { JsonLd } from '@/components/JsonLd'
import { COMPETITOR_PRICING_NOTE } from '@/lib/competitor-pricing'

export const metadata: Metadata = {
  title: 'What Is Accountability Software? A Complete Guide (2026)',
  description: 'Accountability software monitors device activity and shares reports with a trusted partner. Learn how it works, who uses it, and how to choose the right tool for your situation.',
  alternates: { canonical: 'https://www.remainfaithful.com/what-is-accountability-software' },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is accountability software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Accountability software monitors device activity and shares a report with a trusted person, called an accountability partner. The goal is to create consistent visibility into device use so that struggling behavior is not hidden. Different tools use different approaches: some capture screenshots, some route traffic through a VPN, some use on-device AI to classify screen content without transmitting it.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does accountability software work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Accountability software works by monitoring device activity and generating reports or alerts for a designated partner. The monitoring approach varies by product: screenshot-based tools capture images of the screen at intervals; DNS-based tools block content at the network level; VPN-based tools route traffic through a local VPN to inspect URLs; on-device AI tools classify screen content using machine learning running entirely on the device. Partners receive reports via email, app notifications, or in-app dashboards depending on the product.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who uses accountability software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The primary users are consenting adults seeking peer accountability around pornography or explicit content use, often within a religious context. Christians seeking purity accountability represent a large portion of the market. Remain Faithful is for adults 18+ only: spouses, mentors, and church small groups. Each adult chooses it for themselves. Recovery programs for sexual addiction integrate accountability software as part of treatment.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is accountability software legal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, when used by consenting adults 18+ on their own devices for peer accountability. Using accountability software on another adult\'s device without their knowledge or consent would raise serious legal and ethical concerns. All reputable accountability software requires the monitored person to install and enable the software themselves. Monitoring should always be consensual for adults.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the best free accountability app?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Remain Faithful is the only fully free accountability app for iPhone with no subscription tier, no premium features, and no advertising. Always-on filtering is the core; Deep Scan is optional; screenshots, OCR text, and raw screen content never leave your device. What a partner can receive is on the privacy page. Other options charge subscriptions. Public August 2026 list prices: Covenant Eyes $18/month or $198/year (account, not per-user), Ever Accountable $129/year, Accountable2You $121/year Personal. Verify on each provider site.',
      },
    },
  ],
}

export default function WhatIsAccountabilitySoftware() {
  return (
    <>
      <JsonLd data={faqSchema} />

      <PageHero
        breadcrumbs={[{ name: 'What is accountability software?', url: 'https://www.remainfaithful.com/what-is-accountability-software' }]}
        title="What is accountability software?"
        lede="Accountability software shares device activity with a trusted person, called an accountability partner. This 2026 guide explains how it works, who uses it, and how to choose the right tool for you."
      />
      <div className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          {/* Table of contents */}
          <nav className="mb-14 p-6 rounded-sm border border-hairline bg-paper-deep">
            <h2 className="font-semibold text-ink mb-3 text-base">Contents</h2>
            <ol className="space-y-1.5 text-base text-wax">
              {[
                ['#definition', 'Definition: what accountability software does'],
                ['#how-it-works', 'How accountability software works technically'],
                ['#approaches', 'The main monitoring approaches'],
                ['#use-cases', 'Who uses it and why'],
                ['#choosing', 'How to choose the right tool'],
                ['#major-tools', 'Major tools in the market'],
                ['#faq', 'Frequently asked questions'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-10 items-center text-ink hover:underline hover:decoration-wax hover:underline-offset-4">{label}</a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Definition */}
          <section className="mb-14" id="definition">
            <h2 className="heading mb-5 scroll-mt-24">Definition: What Accountability Software Does</h2>
            <p className="text-ink-soft leading-relaxed mb-4">
              Accountability software is any application designed to monitor a person&apos;s device activity and share that information with a designated partner. The core function is visibility: the monitored person consents to sharing behavioral data with someone they trust, creating a structure where continued use of problematic content or apps cannot be easily hidden.
            </p>
            <p className="text-ink-soft leading-relaxed mb-4">
              The category covers a range of products with different technical approaches, different levels of privacy, and different use cases. The common thread is the accountability relationship: one person consents to be monitored, and another person receives information about their activity.
            </p>
            <p className="text-ink-soft leading-relaxed">
              Accountability software should be distinguished from parental controls, which are typically non-consensual and applied by a parent to a child&apos;s device. Adult accountability software requires the monitored person to install and enable it voluntarily.
            </p>
          </section>

          {/* How it works technically */}
          <section className="mb-14" id="how-it-works">
            <h2 className="heading mb-5 scroll-mt-24">How Accountability Software Works Technically</h2>
            <p className="text-ink-soft leading-relaxed mb-4">
              The technical implementation varies significantly by product. The core workflow is similar across all of them:
            </p>
            <div className="space-y-3 mb-6">
              {[
                { step: '1', label: 'Installation and setup', desc: 'The user installs the app and grants required permissions. Approaches vary by product: some ask for screen recording, some configure a VPN, some use Screen Time or Family Controls. Remain Faithful\'s always-on path uses Family Controls; Deep Scan is optional and, if used later, asks for screen broadcast separately.' },
                { step: '2', label: 'Partner invitation', desc: 'The user invites one or more accountability partners. Partners create accounts or receive email reports. In most products, partners must accept some form of agreement before gaining access.' },
                { step: '3', label: 'Monitoring runs continuously', desc: 'The app monitors device activity in the background. The monitoring approach (see below) determines what data is collected and where the analysis happens.' },
                { step: '4', label: 'Reports or alerts delivered', desc: 'When something is flagged, the partner receives a notification. Depending on the product, this may be an immediate alert, a daily email report, or a weekly summary.' },
                { step: '5', label: 'Accountability conversation', desc: 'The partner and monitored person discuss the alert. The quality of this conversation is what determines whether accountability actually works.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 p-4 rounded-sm border border-hairline bg-paper-deep">
                  <div className="w-7 h-7 rounded-sm bg-wax text-paper font-bold text-[0.95rem] flex items-center justify-center flex-shrink-0">{item.step}</div>
                  <div>
                    <p className="font-semibold text-ink text-base mb-0.5">{item.label}</p>
                    <p className="text-base text-ink-soft leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Main approaches */}
          <section className="mb-14" id="approaches">
            <h2 className="heading mb-5 scroll-mt-24">The Main Monitoring Approaches</h2>
            <p className="text-ink-soft leading-relaxed mb-6">
              There are four primary technical approaches used by accountability software today. Each has different privacy implications, battery impacts, and coverage capabilities.
            </p>
            <div className="space-y-5">
              {[
                {
                  title: '1. Screenshot-based monitoring',
                  pros: 'Easy for partners to understand what was seen. Works across most content types.',
                  cons: 'Screenshots of private or harmful content are transmitted to partner devices and potentially company servers. Partners are exposed to the same harmful content the monitored person was viewing. Large amounts of sensitive data leave the device.',
                  examples: 'Covenant Eyes',
                },
                {
                  title: '2. DNS/network-based monitoring',
                  pros: 'Blocks content at the network level before it loads. Works across all apps.',
                  cons: 'Cannot see inside apps or encrypted HTTPS traffic. Usually focused on blocking rather than reporting. Does not monitor app activity within apps.',
                  examples: 'Various parental control and filtering products',
                },
                {
                  title: '3. VPN-based monitoring',
                  pros: 'Can inspect URLs and domain traffic. Works across multiple platforms. Provides detailed URL and page title logs.',
                  cons: 'Increases battery drain. Can conflict with corporate or school VPNs. Cannot see inside end-to-end encrypted apps. VPN must remain active continuously.',
                  examples: 'Accountable2You',
                },
                {
                  title: '4. On-device AI classification',
                  pros: 'Screenshots, OCR text, and raw screen content never leave the device. Classification happens entirely on-device using local AI models. What a partner can receive is on the privacy page. It is light on the battery, too.',
                  cons: 'Runs when you start it. Uses some of the phone\'s processing power. Protected streaming video stays inside its own player. Newer approach with less real-world track record than VPN or screenshot methods.',
                  examples: 'Remain Faithful (optional Deep Scan), Ever Accountable',
                },
              ].map((item) => (
                <div key={item.title} className="p-6 rounded-sm border border-hairline bg-paper-deep">
                  <h3 className="font-semibold text-ink mb-3">{item.title}</h3>
                  <div className="grid sm:grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-[0.95rem] text-wax font-semibold mb-1">Advantages</p>
                      <p className="text-base text-ink-soft leading-relaxed">{item.pros}</p>
                    </div>
                    <div>
                      <p className="text-[0.95rem] text-ink-faint font-semibold mb-1">Limitations</p>
                      <p className="text-base text-ink-soft leading-relaxed">{item.cons}</p>
                    </div>
                  </div>
                  <p className="text-[0.95rem] text-ink-faint">Examples: {item.examples}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Use cases */}
          <section className="mb-14" id="use-cases">
            <h2 className="heading mb-5 scroll-mt-24">Who Uses Accountability Software</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: 'Individuals seeking purity', body: 'The largest segment of users are adults seeking to address pornography use, typically within a religious context. Christians seeking purity accountability represent a substantial portion of the accountability software market.' },
                { title: 'Church small groups', body: 'Churches and men\'s ministries use accountability software as infrastructure for existing accountability relationships. Groups that already meet use the software to create accountability between meetings.' },
                { title: 'Married couples', body: 'Spouses who want mutual transparency use accountability software as one partner, providing consistent visibility without requiring self-disclosure.' },
                { title: 'Recovery programs', body: 'Programs addressing sexual addiction or pornography use, including Celebrate Recovery and similar ministry-based approaches, integrate accountability software as part of their structured support framework.' },
                { title: 'Adult peer partnerships', body: 'Two consenting adults 18+, friends, mentors, or spouses, hold each other accountable as peers. Each person authorizes Family Controls on their own device. Remain Faithful was built for this kind of voluntary, adult accountability.' },
                { title: 'Mentorship relationships', body: 'Pastors, discipleship leaders, and mentors use accountability software as a structured layer for one-on-one accountability relationships.' },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-sm border border-hairline bg-paper-deep">
                  <h3 className="font-semibold text-ink mb-2">{item.title}</h3>
                  <p className="text-base text-ink-soft leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How to choose */}
          <section className="mb-14" id="choosing">
            <h2 className="heading mb-5 scroll-mt-24">How to Choose the Right Accountability Software</h2>
            <p className="text-ink-soft leading-relaxed mb-6">Five questions determine which tool fits your situation best.</p>
            <div className="space-y-4">
              {[
                { q: '1. Which platforms do you and your partner use?', a: 'If you need cross-platform coverage (Windows, Mac, Android), your options are Covenant Eyes, Ever Accountable, and Accountable2You. Remain Faithful is available for iPhone (iOS 17+); Android is planned.' },
                { q: '2. What should your partner actually receive?', a: 'Screenshot tools send actual screenshots of flagged content, exposing partners to harmful material. What a Remain Faithful partner can receive is on the privacy page. Screenshots, OCR text, and raw content stay on the phone.' },
                { q: '3. What does privacy mean to you?', a: 'Screenshot tools transmit screen content to cloud servers and partner devices. VPN tools route traffic externally. On-device AI tools (Remain Faithful, Ever Accountable) keep screen content on your device. If privacy is important, on-device AI is the strongest option.' },
                { q: '4. What is your budget?', a: 'Remain Faithful is $0. Paid tools charge subscriptions. Public August 2026 list prices we verified: Covenant Eyes $18/month or $198/year (account, not per-user; not multiplied by household size), Ever Accountable $129/year, Accountable2You $121/year Personal. Verify current amounts on each provider\'s site.' },
                { q: '5. What kind of relationship framework do you want?', a: 'Most tools are monitoring tools. Remain Faithful adds a shared covenant, so the people in your group agree on how they will answer each other. If the relational framework matters to you, look for this.' },
              ].map((item) => (
                <div key={item.q} className="p-5 rounded-sm border border-hairline bg-paper-deep">
                  <h3 className="font-semibold text-ink mb-2">{item.q}</h3>
                  <p className="text-base text-ink-soft leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Major tools */}
          <section className="mb-14" id="major-tools">
            <h2 className="heading mb-5 scroll-mt-24">Major Tools in the Market (2026)</h2>
            <div className="overflow-x-auto rounded-sm border border-hairline" role="region" aria-label="Major tools in the market" tabIndex={0}>
              <table className="w-full text-base">
                <thead>
                  <tr className="border-b border-hairline bg-paper-deep">
                    <th className="text-left p-4 text-ink-soft font-semibold">Tool</th>
                    <th className="text-left p-4 text-ink-soft font-semibold">Price</th>
                    <th className="text-left p-4 text-ink-soft font-semibold">Approach</th>
                    <th className="text-left p-4 text-ink-soft font-semibold">Platforms</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Remain Faithful', 'Free', 'On-device AI', 'iOS 17+'],
                    ['Covenant Eyes', '$18/mo or $198/yr', 'Screenshots + cloud AI', 'iOS, Android, Windows, Mac, Chromebook'],
                    ['Ever Accountable', '$129/yr', 'On-device AI', 'iOS, Android, Windows, Mac'],
                    ['Accountable2You', '$121/yr Personal', 'VPN-based', 'iOS, Android, Windows, Mac, Kindle'],
                  ].map(([tool, price, approach, platforms], i) => (
                    <tr key={i} className={`border-b border-hairline ${i % 2 === 0 ? 'bg-paper-deep' : 'bg-paper'}`}>
                      <td className="p-4 text-ink font-medium">{tool}</td>
                      <td className="p-4 text-ink-soft">{price}</td>
                      <td className="p-4 text-ink-soft">{approach}</td>
                      <td className="p-4 text-ink-soft">{platforms}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[0.95rem] text-ink-faint mt-2">{COMPETITOR_PRICING_NOTE}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-base">
              <Link href="/compare/covenant-eyes" className="link">Remain Faithful vs Covenant Eyes</Link>
              <Link href="/compare/ever-accountable" className="link">Remain Faithful vs Ever Accountable</Link>
              <Link href="/compare/accountable2you" className="link">Remain Faithful vs Accountable2You</Link>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-14" id="faq">
            <h2 className="heading mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                { q: 'What is accountability software?', a: 'Accountability software monitors device activity and shares a report with a trusted person, called an accountability partner. The goal is to create consistent visibility into device use so that struggling behavior is not hidden. Different tools use different approaches: some capture screenshots, some route traffic through a VPN, some use on-device AI to classify screen content without transmitting it.' },
                { q: 'How does accountability software work?', a: 'Accountability software works by monitoring device activity and generating reports or alerts for a designated partner. The monitoring approach varies by product: screenshot-based tools capture images of the screen at intervals; DNS-based tools block content at the network level; VPN-based tools route traffic through a local VPN to inspect URLs; on-device AI tools classify screen content using machine learning running entirely on the device. Partners receive reports via email, app notifications, or in-app dashboards depending on the product.' },
                { q: 'Who uses accountability software?', a: 'The primary users are consenting adults seeking peer accountability around pornography or explicit content use, often within a religious context. Christians seeking purity accountability represent a large portion of the market. Remain Faithful is for adults 18+ only: spouses, mentors, and church small groups. Each adult chooses it for themselves. Recovery programs for sexual addiction integrate accountability software as part of treatment.' },
                { q: 'Is accountability software legal?', a: 'Yes, when used by consenting adults 18+ on their own devices for peer accountability. Using accountability software on another adult\'s device without their knowledge or consent would raise serious legal and ethical concerns. All reputable accountability software requires the monitored person to install and enable the software themselves. Monitoring should always be consensual for adults.' },
                { q: 'What is the best free accountability app?', a: 'Remain Faithful is the only fully free accountability app for iPhone with no subscription tier, no premium features, and no advertising. Always-on filtering is the core; Deep Scan is optional; screenshots, OCR text, and raw screen content never leave your device. What a partner can receive is on the privacy page. Other options charge subscriptions. Public August 2026 list prices: Covenant Eyes $18/month or $198/year (account, not per-user), Ever Accountable $129/year, Accountable2You $121/year Personal. Verify on each provider site.' },
              ].map((faq) => (
                <div key={faq.q} className="rounded-sm border border-hairline bg-paper-deep p-6">
                  <h3 className="font-semibold text-ink mb-3">{faq.q}</h3>
                  <p className="text-base text-ink-soft leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <ClosingCta
        title="See what walking together feels like"
        action={<Link href="/how-it-works" className="btn-ghost">How it works</Link>}
      >
        Remain Faithful is free on iPhone, with every feature included.
      </ClosingCta>
    </>
  )
}
