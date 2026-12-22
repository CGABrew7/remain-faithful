import type { Metadata } from 'next'
import Link from 'next/link'
import AppStoreLink from '@/components/AppStoreLink'
import FeaturePlate from '@/components/FeaturePlate'
import PageHero from '@/components/PageHero'
import { CheckList, SectionHead, StepRows } from '@/components/PageParts'
import PhoneFrame from '@/components/PhoneFrame'
import PilotForm from '@/components/PilotForm'
import { donationsEnabled } from '@/lib/donations'

export const metadata: Metadata = {
  title: 'Church & Ministry Accountability Program | Partners',
  description: "Bring structured accountability to your church, small group, or men's ministry. Free tools, group setup guides, and pastoral resources for ministry leaders.",
  alternates: { canonical: 'https://www.remainfaithful.com/partners' },
}

const benefits = [
  {
    title: 'Consistent between meetings',
    body: 'Daily check-ins and automatic notices keep the conversation going through the week, so the group meeting starts where life actually is.',
  },
  {
    title: 'Simple to start',
    body: 'Name a group, invite people by email or with a link, and write your covenant together. Each person sets up protection on their own iPhone.',
  },
  {
    title: 'Shared by everyone',
    body: 'Any member can invite someone, rename the group, or edit the covenant. Leaders take part as members, right alongside everyone else.',
  },
  {
    title: 'Dignity built in',
    body: 'Images and screen content stay on each member\'s phone, and they are never uploaded to the cloud. Partners hear enough to start a caring conversation.',
  },
]

const phases = [
  {
    title: 'Prepare the leaders',
    items: [
      'Use Remain Faithful yourself before you invite anyone else.',
      'Read the Group Setup Guide and a draft covenant with your co-leaders.',
      'Talk with your pastor. His support helps normalize the conversation.',
    ],
  },
  {
    title: 'Launch with the group',
    items: [
      'Introduce it at a regular meeting, as a covenant between friends.',
      'Read the covenant out loud, and talk about what answering with grace looks like.',
      'Welcome every question. This is where trust gets built.',
      'Try it together for 30 days, and then decide what is next.',
    ],
  },
  {
    title: 'Sustain the culture',
    items: [
      'Open each meeting with one question: did anything come up this week?',
      'When a notice arrives, answer within a day. "How are you doing?" is enough.',
      'After 90 days, revisit the covenant and update it together.',
    ],
  },
  {
    title: 'Keep the right spirit',
    items: [
      'Invite people, and let each one choose freely.',
      'Treat every notice as the start of a conversation.',
      'Lead with grace, every time.',
      'Put the friendship first, and let the app support it.',
    ],
  },
]

const checklist = [
  {
    phase: 'Before launch',
    items: [
      'The leader has Remain Faithful set up on their own iPhone',
      'The leader has read the Group Setup Guide',
      'A draft covenant is ready to discuss',
      'The pastor or ministry supervisor knows the plan',
      'A meeting date is set for the launch conversation',
    ],
  },
  {
    phase: 'Launch week',
    items: [
      'Everyone has talked through the covenant and agreed to it',
      'Every member has installed the app and created an account',
      'Invitations are sent, and everyone has joined the group',
      'Each member has turned on the protection they chose',
      'The group has agreed on how it answers a notice',
    ],
  },
  {
    phase: 'First 30 days',
    items: [
      'Daily check-ins have become a habit',
      'At least one notice has been answered with grace',
      'The group has had one good conversation because of the app',
      'The 30-day meeting has happened',
    ],
  },
]

const rollout = [
  { title: 'Start with one group', body: 'Choose an existing small group or discipleship cohort for the first 60 days. They become the people who can speak from experience.' },
  { title: 'Listen and write it down', body: 'After 60 days, ask what worked, what felt awkward, and which conversations happened that would have been missed. Let their answers shape the wider launch.' },
  { title: 'Train group leaders', body: 'Host a 30-minute session, in person or on video. Walk through the app, the covenant, and how to answer a notice with care.' },
  { title: 'Grow one ministry at a time', body: 'Move from college students to young adults to small groups, and give each one its own launch conversation and its own covenant.' },
  { title: 'Name a point person', body: 'Ask one staff member or elder to help leaders with questions, and to connect people with professional care when a conversation calls for it.' },
]

const setup = [
  { title: 'Create your account', body: 'Download Remain Faithful on an iPhone with iOS 17 or later, and sign up with your name and email.' },
  { title: 'Create a group', body: 'Open the Group tab and give your group a name, such as Tuesday Men\'s Group. You can write the covenant right away or add it when everyone is together.' },
  { title: 'Invite your people', body: 'Send invitations by email, or share an invite link in your group chat. Invitations work for people who are new to Remain Faithful. A group holds up to 12.' },
  { title: 'Turn on protection', body: 'Each member chooses Alerts, Blocking, Session Shield, or all three on their own iPhone.' },
  { title: 'Check in every day', body: 'Pick a time that works, turn on the daily reminder, and start sending check-ins. The rhythm is what makes it stick.' },
]

const GuideLink = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <a href="/group-setup-guide" target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
)

export default function PartnersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'Partners', url: 'https://www.remainfaithful.com/partners' }]}
        kicker="For pastors and ministry leaders"
        title="Equip your church to walk together"
        lede="Remain Faithful gives small groups, discipleship cohorts, and recovery ministries a steady rhythm of accountability, at no cost to your church."
        actions={
          <>
            <AppStoreLink />
            <GuideLink className="btn-ghost">Open the Group Setup Guide</GuideLink>
          </>
        }
        aside={
          <PhoneFrame
            src="/screens/group.webp"
            alt="A Remain Faithful group with five members, their status and day counts, and an Invite Member button."
            priority
          />
        }
      />

      <section className="section">
        <div className="shell">
          <SectionHead title="Why ministries choose Remain Faithful">
            It fits the way your groups already meet, from three friends over coffee to a church-wide program.
          </SectionHead>
          <div className="grid items-stretch gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
            <dl className="grid content-start gap-x-10 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="border-t border-hairline py-7">
                  <dt className="heading !text-[1.4rem]">{benefit.title}</dt>
                  <dd className="mt-3 leading-relaxed">{benefit.body}</dd>
                </div>
              ))}
            </dl>
            <FeaturePlate
              stretch
              kicker="Alerts"
              title="What a partner receives"
              lines={[
                { label: 'Category', detail: 'The kind of alert' },
                { label: 'Severity', detail: 'How serious it is' },
                { label: 'Timestamp', detail: 'When it happened' },
                { label: 'Summary', detail: 'A short line the app wrote' },
              ]}
              footer="Images and screen content stay on the phone, never in the cloud."
            />
          </div>

          <div className="surface mt-14 flex flex-col gap-7 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="heading">Free Group Setup Guide</h3>
              <p className="mt-3 max-w-[58ch] leading-relaxed">
                A printable guide for leaders with covenant text, setup steps, group norms, and answers to common questions.
              </p>
            </div>
            <GuideLink className="btn-wax shrink-0">Open the guide</GuideLink>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <SectionHead title="Bringing it to your men's ministry">
            From the first conversation to a culture that lasts.
          </SectionHead>
          <div className="grid gap-6 md:grid-cols-2">
            {phases.map((phase) => (
              <div key={phase.title} className="surface !bg-paper p-7 sm:p-9">
                <h3 className="heading mb-5">{phase.title}</h3>
                <CheckList items={phase.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">At home in recovery ministry</h2>
            <p className="lede mt-6 max-w-[54ch]">
              Remain Faithful pairs naturally with Celebrate Recovery and similar programs. Sponsors and small groups already know how to walk with someone, and the app keeps them connected between meetings.
            </p>
            <p className="mt-5 max-w-[58ch] leading-relaxed">
              It works alongside counseling, therapy, and treatment programs, and it gives the people in someone&apos;s corner a steady way to stay in touch.
            </p>
          </div>
          <div className="surface p-7 sm:p-10">
            <h3 className="heading mb-6">A suggested way in</h3>
            <CheckList
              items={[
                'Introduce it in Step 5 or Step 8 groups, where accountability is already part of the work.',
                'Connect each person with the sponsor or partner they already have.',
                'Use a group for Celebrate Recovery small groups of up to 12.',
                'Let check-ins and notices give the weekly meeting a place to begin.',
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <SectionHead title="A checklist for small group leaders">
            Everything to confirm before, during, and after launch.
          </SectionHead>
          <div className="grid gap-x-12 gap-y-12 lg:grid-cols-3">
            {checklist.map((column) => (
              <div key={column.phase}>
                <h3 className="heading">{column.phase}</h3>
                <ul className="mt-5">
                  {column.items.map((item) => (
                    <li key={item} className="flex gap-3.5 border-t border-hairline py-3.5 leading-snug text-ink">
                      <span className="mt-0.5 h-[1.15rem] w-[1.15rem] shrink-0 rounded-[5px] border-[1.5px] border-wax" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Growing across the whole church">
            How to bring Remain Faithful to several groups and ministries, one step at a time.
          </SectionHead>
          <StepRows steps={rollout} />
          <p className="mt-8 max-w-[66ch] text-lg leading-relaxed">
            Remain Faithful is free for 2 groups or for 200.
            {donationsEnabled() && (
              <>
                {' '}Gifts make that possible. If your church has found it valuable, consider{' '}
                <Link href="/give" className="link">making a donation</Link> so another church can start.
              </>
            )}
          </p>
        </div>
      </section>

      <section id="group-setup" className="section scroll-mt-16 bg-white">
        <div className="shell">
          <SectionHead title="Set up your first group">
            Five steps from download to your first check-in.
          </SectionHead>
          <StepRows steps={setup} />
          <GuideLink className="btn-ghost mt-9">Open the printable guide</GuideLink>
        </div>
      </section>

      <section id="pilot" className="section scroll-mt-16">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Register your church</h2>
            <p className="lede mt-6 max-w-[40ch]">
              Tell us about your ministry, and we will send group setup help and updates for leaders.
            </p>
          </div>
          <div className="surface p-6 sm:p-10">
            <PilotForm />
          </div>
        </div>
      </section>
    </>
  )
}
