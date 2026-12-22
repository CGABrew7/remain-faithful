import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { ClosingCta, SectionHead, StepRows } from '@/components/PageParts'

export const metadata: Metadata = {
  title: 'Church Accountability Software | Free for Every Ministry',
  description: 'Bring structured accountability to your church, men\'s ministry, or small group. Remain Faithful is free for every church. Group mode, setup guides, and pastoral resources included.',
  alternates: { canonical: 'https://www.remainfaithful.com/church-accountability' },
}

const needs = [
  {
    need: 'The first sentence is the hardest',
    why: 'Shame makes silence feel easier, right when a friend would help the most.',
    answer: 'Each person decides on a good day what their partners will hear about. When a hard moment comes, the conversation already has a way to start.',
  },
  {
    need: 'Life happens between meetings',
    why: 'Most groups meet once a week, and most struggles arrive on the other six days.',
    answer: 'Daily check-ins, protection that stays on, and one-tap support keep the group close all week long.',
  },
  {
    need: 'Friends want to know what to say',
    why: 'People who care can still freeze when someone tells them the truth.',
    answer: 'The covenant sets the tone ahead of time, so everyone knows a hard message will be answered with grace. The app offers questions to help the talk begin.',
  },
]

const steps = [
  { title: 'Start with leadership', body: 'The pastor or ministry leader uses Remain Faithful personally first. Leaders who speak from experience introduce it with warmth and credibility.' },
  { title: 'Read the covenant together', body: 'Talk about what answering with grace looks like in your community. This conversation shapes how every notice will be received.' },
  { title: 'Begin with one group', body: 'Choose an existing small group or discipleship cohort for the first 60 days. They can speak from experience when you grow.' },
  { title: 'Use the Group Setup Guide', body: 'The free guide has covenant text, setup steps, group norms, and answers for the first month, all ready for an in-person launch.' },
  { title: 'Grow one ministry at a time', body: 'College students, young adults, men\'s ministry: give each one its own launch conversation.' },
]

const resources = [
  { title: 'Group Setup Guide', body: 'A printable guide for ministry leaders, from covenant text to first-month questions.', href: '/group-setup-guide' },
  { title: 'Partners', body: 'Register your church, and get help and updates for leaders.', href: '/partners' },
  { title: 'How it works', body: 'A clear walk through the protection, the partners, and the privacy.', href: '/how-it-works' },
  { title: 'Ministry accountability article', body: 'How churches are building structured accountability, and what works.', href: '/blog/mens-ministry-accountability' },
]

export default function ChurchAccountability() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'Church accountability', url: 'https://www.remainfaithful.com/church-accountability' }]}
        kicker="For pastors and ministry leaders"
        title="Church accountability software, free for every ministry"
        lede="Give your groups a steady way to care for each other all week long. Remain Faithful is free for every church of every size, and each member's screen content stays on their own phone."
        actions={
          <>
            <Link href="/partners#pilot" className="btn-wax">Register your church</Link>
            <Link href="/group-setup-guide" className="btn-ghost">Open the Group Setup Guide</Link>
          </>
        }
      />

      <section className="section">
        <div className="shell">
          <SectionHead title="What groups need to keep going">
            Most groups begin with real enthusiasm. These three things help them last.
          </SectionHead>
          <div className="border-b border-hairline">
            {needs.map((item) => (
              <div key={item.need} className="grid gap-x-16 gap-y-4 border-t border-hairline py-9 lg:grid-cols-2">
                <div>
                  <h3 className="heading">{item.need}</h3>
                  <p className="mt-3 max-w-[48ch] leading-relaxed">{item.why}</p>
                </div>
                <p className="max-w-[54ch] text-lg leading-relaxed text-ink">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">A covenant fits the way churches already disciple</h2>
          <div>
            <p className="lede">
              A covenant puts into words the kind of community you are trying to build. It belongs naturally beside discipleship, small groups, and pastoral care.
            </p>
            <Link href="/blog/covenant-model" className="btn-ghost mt-8">Read about the covenant model</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="How to begin in your ministry" />
          <StepRows steps={steps} />
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <SectionHead title="Resources for leaders" />
          <div className="grid gap-5 sm:grid-cols-2">
            {resources.map((item) => (
              <Link key={item.title} href={item.href} className="surface surface-link !bg-paper !p-7 sm:!p-9">
                <h3 className="heading">{item.title}</h3>
                <p className="mt-3 leading-relaxed">{item.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Bring Remain Faithful to your church"
        action={<Link href="/partners#pilot" className="btn-ghost">Register your ministry</Link>}
      >
        Free for your whole congregation.
      </ClosingCta>
    </>
  )
}
