import Link from 'next/link'
import { COMPARE_UPDATED_ON } from '@/lib/competitor-pricing'
import { ALERT_TRIGGER, FAQ_STREAMING, PRIVACY_LINE } from '@/lib/product-copy'
import { SectionHead } from '@/components/PageParts'

const GITHUB_URL = 'https://github.com/CGABrew7/remain-faithful'

export function WhatRemainFaithfulDoes() {
  return (
    <section className="section">
      <div className="shell">
        <SectionHead title="What Remain Faithful does">
          Remain Faithful is free peer accountability for adults on iPhone. The current app is version 1.0.5 (build 149), a project of Woodfield Foundation, Inc. You invite a person you trust, or a group, and turn on protection. Filtering runs on the phone. {PRIVACY_LINE}
        </SectionHead>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="surface p-6 sm:p-7">
            <h3 className="heading !text-[1.35rem]">Free on iPhone</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              There is no subscription. The current app is for iPhone on iOS 17 or later. You create an account, invite someone you choose, and turn protection on.
            </p>
          </article>
          <article className="surface p-6 sm:p-7">
            <h3 className="heading !text-[1.35rem]">Alerts, Blocking, Session Shield, and optional Deep Scan</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              {ALERT_TRIGGER} Session Shield is optional. When it is on, the apps you chose stay shielded until you start Deep Scan from the system broadcast picker. iOS shows the recording indicator while that broadcast runs. Stopping Deep Scan shields those apps again. Turning Session Shield off sends a notice. {FAQ_STREAMING}
            </p>
          </article>
          <article className="surface p-6 sm:p-7">
            <h3 className="heading !text-[1.35rem]">Check-ins, and a recording in your own voice</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Check-ins run on this phone. If a hard stretch is starting, you can ask your partner to reach out. Your partner receives the time and one sentence: &quot;Your partner would welcome a word from you today.&quot; A writing helper can warm the check-in words on the phone. You can record why you started. In a weak moment, Remain Faithful can play that back to you. The recording stays on this phone.
            </p>
          </article>
          <article className="surface p-6 sm:p-7">
            <h3 className="heading !text-[1.35rem]">What a partner can receive</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              A partner can see the name and email on your account, your streak, and alert metadata: time, category, severity, a confidence level when Deep Scan sends one, and a fixed summary or a check-in note you write. The fixed summaries do not name the app. A blocked-app notice uses the words &quot;A blocked app was opened&quot; and the time. Screenshots, browsing history, and page titles stay off that report. The{' '}
              <Link href="/privacy" className="link">privacy page</Link>
              {' '}has the full list.
            </p>
          </article>
          <article className="surface p-6 sm:p-7 md:col-span-2">
            <h3 className="heading !text-[1.35rem]">A group, and code you can read</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              You can invite up to 10 partners. A group is separate and holds up to 12 people. A group needs a name. A written covenant can be added later. The default wording asks members to respond promptly, with grace, when an alert arrives. The iOS app, backend, and website source are public on{' '}
              <a href={GITHUB_URL} className="link" rel="noreferrer">GitHub</a>.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export function CheckedSources({ links }: { links: { href: string; title: string }[] }) {
  return (
    <section className="section pt-0">
      <div className="shell">
        <h2 className="heading">Pages checked on {COMPARE_UPDATED_ON}</h2>
        <ul className="mt-5 space-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link" rel="noreferrer">
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
