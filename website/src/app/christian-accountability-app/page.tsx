import type { Metadata } from 'next'
import Link from 'next/link'
import AppStoreLink from '@/components/AppStoreLink'
import { JsonLd } from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import { CheckList, ClosingCta, CovenantCard, SectionHead } from '@/components/PageParts'
import { softwareApplicationSchema } from '@/lib/structured-data'
import { COVENANT_LINES } from '@/lib/product-copy'
import { donationsEnabled } from '@/lib/donations'

export const metadata: Metadata = {
  title: 'Christian Accountability App | Built on Covenant',
  description: 'Remain Faithful is an accountability app built for Christians. Covenant-based partnerships, groups of up to 12, daily check-ins, and resources for churches. Free forever.',
  alternates: { canonical: 'https://www.remainfaithful.com/christian-accountability-app' },
}

const scripture = [
  {
    verse: 'Proverbs 27:17',
    text: 'As iron sharpens iron, so one person sharpens another.',
    body: 'Growth takes someone close enough to ask the hard question and kind enough to stay for the answer. Remain Faithful gives that friendship a daily rhythm.',
  },
  {
    verse: 'James 5:16',
    text: 'Therefore confess your sins to each other and pray for each other so that you may be healed.',
    body: 'Confession is a spiritual practice, and it leads to healing. You decide ahead of time what your partners will hear about, so the conversation can begin sooner and prayer can follow.',
  },
  {
    verse: 'Ecclesiastes 4:9-12',
    text: 'Two are better than one... If either of them falls down, one can help the other up.',
    body: 'This is the heart of it. Two people who are committed to each other can go further than either one alone.',
  },
]

export default function ChristianAccountabilityApp() {
  const differences = [
    ['The relationship', 'A covenant you write together'],
    ['The goal', 'Pursuing holiness together'],
    ['When a notice arrives', 'A promise to answer with grace'],
    ['Who is involved', 'People you invited, who said yes'],
    ['When someone slips', 'A conversation, prayer, and a next step'],
    ['What it costs', donationsEnabled() ? 'Free, and carried by donations' : 'Free for everyone'],
  ]

  return (
    <>
      <JsonLd data={softwareApplicationSchema} />
      <PageHero
        breadcrumbs={[{ name: 'Christian accountability app', url: 'https://www.remainfaithful.com/christian-accountability-app' }]}
        kicker="Built for the church"
        title="A Christian accountability app built on covenant"
        lede="Purity grows in friendship. Remain Faithful helps believers make a promise to each other, and then keep it on ordinary days and hard ones. Your screen content stays on your phone, never in the cloud."
        actions={
          <>
            <AppStoreLink />
            <Link href="/how-it-works" className="btn-ghost">See how it works</Link>
          </>
        }
      />

      <section className="section">
        <div className="shell">
          <SectionHead title="Scripture has always said, do this together" />
          <div className="border-b border-hairline">
            {scripture.map((item) => (
              <figure key={item.verse} className="grid gap-x-16 gap-y-5 border-t border-hairline py-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                <blockquote className="font-serif text-[clamp(1.5rem,1.2rem+1.2vw,2.15rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-ink">
                  &ldquo;{item.text}&rdquo;
                </blockquote>
                <figcaption>
                  <cite className="font-semibold not-italic text-wax">{item.verse}</cite>
                  <p className="mt-2 leading-relaxed">{item.body}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">The covenant comes first</h2>
            <p className="lede mt-6 max-w-[52ch]">
              A covenant is a statement about the kind of relationship you intend to have. The app gives your group one to start with, and any member can help shape it.
            </p>
            <Link href="/blog/covenant-model" className="btn-ghost mt-8">Read about the covenant model</Link>
          </div>
          <CovenantCard lines={COVENANT_LINES} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="What makes it different">
            The app exists to serve the friendship. That shows up everywhere.
          </SectionHead>
          <dl className="grid gap-x-16 border-b border-hairline sm:grid-cols-2">
            {differences.map(([term, detail]) => (
              <div key={term} className="border-t border-hairline py-6">
                <dt>{term}</dt>
                <dd className="mt-1 font-serif text-[1.35rem] font-semibold leading-snug tracking-[-0.015em] text-ink">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">For churches and small groups</h2>
            <p className="lede mt-6 max-w-[52ch]">
              A group holds up to 12 people, which fits men&apos;s ministry triads, discipleship cohorts, and accountability circles.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/partners" className="btn-ghost">Resources for churches</Link>
              <Link href="/group-setup-guide" className="btn-ghost">Group Setup Guide</Link>
            </div>
          </div>
          <CheckList
            className="content-center text-lg"
            items={[
              'Create a group, and invite people by email or with a link',
              'Write one covenant that any member can help shape',
              'Check in with each other every day between meetings',
              'Use it with as many groups as you have, at no cost to your church',
            ]}
          />
        </div>
      </section>

      <ClosingCta title="Invite one friend, and begin">
        Free for individuals, couples, friends, and churches. Always.
      </ClosingCta>
    </>
  )
}
