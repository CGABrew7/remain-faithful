import type { Metadata } from 'next'
import Link from 'next/link'
import PrintButton from '@/components/PrintButton'
import PageHero from '@/components/PageHero'
import AppStoreLink from '@/components/AppStoreLink'
import { CovenantCard } from '@/components/PageParts'
import { ALERT_TRIGGER, COVENANT_LINES, FAQ_ANDROID, FAQ_CHURCH, FAQ_DEEP_SCAN, FAQ_PARTNERS_SEE } from '@/lib/product-copy'
import { donationsEnabled } from '@/lib/donations'

export const metadata: Metadata = {
  title: 'Group Setup Guide',
  description: 'A complete guide for pastors and ministry leaders on setting up a Remain Faithful accountability group.',
  robots: { index: false },
  alternates: { canonical: 'https://www.remainfaithful.com/group-setup-guide' },
}

const SETUP_STEPS = [
  {
    title: 'Download the app',
    desc: 'Get Remain Faithful from the App Store on an iPhone with iOS 17 or later, and create your account with your name and email.',
  },
  {
    title: 'Create your group',
    desc: 'Open the Group tab and tap Create a Group. Pick a name your people will recognize, such as Tuesday Men or Iron Sharpens Iron.',
  },
  {
    title: 'Shape the covenant',
    desc: 'The app gives you a covenant to start from. Keep it as written, or edit it in your own words. Any member can update it later, and the group is notified when it changes.',
  },
  {
    title: 'Invite your people',
    desc: 'Enter the email addresses of the people you want beside you, or share an invite link in your group chat. Email invites work for people who are new to the app, and any member can invite.',
  },
  {
    title: 'Everyone turns on protection',
    desc: 'Each member approves Screen Time access on their own iPhone, and chooses the apps, websites, and categories to block. Then the group is ready.',
  },
]

const TALKING_POINTS = [
  { label: 'What it does', text: ALERT_TRIGGER },
  { label: 'What partners see', text: FAQ_PARTNERS_SEE },
  { label: 'The covenant', text: 'Everyone in the group, including you, shares the same promise. It shapes how the group responds when someone has a hard day.' },
  { label: 'It is a choice', text: 'Every adult decides to join, chooses what to block, and can pause or leave at any time.' },
]

const TIPS = [
  {
    title: 'Your first meeting',
    text: 'Meet within two weeks of starting. Read the covenant out loud together, and agree on what a response looks like: a text, a call, a prayer, or a cup of coffee. New things feel a little awkward at first, and saying so out loud helps everyone relax.',
  },
  {
    title: 'When a notice arrives',
    text: 'Reach out quickly, and lead with grace. A good first message is simple: "Thinking of you tonight. Want to talk?" A notice is the start of a conversation between friends.',
  },
  {
    title: 'The daily rhythm',
    text: 'Encourage everyone to keep up the daily check-in. It takes a moment, and it gives the group something to celebrate and something to pray about.',
  },
  {
    title: 'When someone asks for support',
    text: 'I Need Support reaches the whole group with one tap. Decide ahead of time who can usually answer late at night, so a friend always hears back.',
  },
  {
    title: 'When Deep Scan gets it wrong',
    text: 'Deep Scan will sometimes flag something innocent. Talk about it in the first meeting, so everyone knows a quick explanation is all it takes.',
  },
]

function questions() {
  return [
    {
      q: 'What does it cost?',
      a: donationsEnabled()
        ? 'Remain Faithful is free for everyone, with every feature included. Voluntary gifts from people who find it valuable keep it running.'
        : 'Remain Faithful is free for everyone, with every feature included.',
    },
    { q: 'Which phones does it work on?', a: FAQ_ANDROID },
    { q: 'What is Deep Scan?', a: FAQ_DEEP_SCAN },
    { q: 'How big can a group be?', a: FAQ_CHURCH },
    {
      q: 'What happens when someone leaves?',
      a: 'Members can leave from Settings at any time, and the rest of the group is notified. Their alert history stays with their account, and it is deleted when the account is deleted.',
    },
    {
      q: 'Is the app open source?',
      a: 'Yes. The iPhone app, the backend, and this website are public on GitHub.',
    },
  ]
}

export default function GroupSetupGuidePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'Group setup guide', url: 'https://www.remainfaithful.com/group-setup-guide' }]}
        kicker="For ministry leaders"
        title="Start your first group"
        lede="Everything you need to begin an accountability group in your men's ministry, discipleship cohort, or small group. Read it here, or print it and bring it along."
        actions={
          <>
            <AppStoreLink />
            <PrintButton />
          </>
        }
      />

      <div className="shell space-y-20 py-16 sm:py-24 print:space-y-10 print:py-6">
        <GuideSection title="How a group works">
          <p className="max-w-[66ch] text-[1.1rem] leading-relaxed">
            Remain Faithful connects up to 12 adults who have chosen to walk together. {ALERT_TRIGGER}
          </p>
          <p className="mt-5 max-w-[66ch] text-[1.1rem] leading-relaxed">
            Your screen content stays on your phone. The{' '}
            <Link href="/privacy" className="link">privacy page</Link> lists what a partner can receive.
          </p>
        </GuideSection>

        <GuideSection title="Setting up, step by step">
          <ol className="border-b border-hairline">
            {SETUP_STEPS.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_minmax(0,1fr)] border-t border-hairline py-6 print:break-inside-avoid">
                <span className="font-serif text-[1.9rem] font-semibold leading-none text-wax" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="heading !text-[1.35rem]">{step.title}</h3>
                  <p className="mt-2 max-w-[60ch] leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </GuideSection>

        <GuideSection title="Before you send an invite">
          <p className="max-w-[60ch] text-[1.1rem] leading-relaxed">
            Start with a conversation. A few minutes of context turns an invite into a welcome.
          </p>
          <dl className="mt-8 border-b border-hairline">
            {TALKING_POINTS.map((item) => (
              <div key={item.label} className="grid gap-2 border-t border-hairline py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 print:break-inside-avoid">
                <dt className="font-semibold text-ink">{item.label}</dt>
                <dd className="max-w-[60ch] leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 print:break-inside-avoid">
            <CovenantCard lines={COVENANT_LINES} />
          </div>
        </GuideSection>

        <GuideSection title="Leading it well">
          <dl className="border-b border-hairline">
            {TIPS.map((tip) => (
              <div key={tip.title} className="border-t border-hairline py-6 print:break-inside-avoid">
                <dt className="heading !text-[1.35rem]">{tip.title}</dt>
                <dd className="mt-2 max-w-[62ch] leading-relaxed">{tip.text}</dd>
              </div>
            ))}
          </dl>
        </GuideSection>

        <GuideSection title="Common questions">
          <dl className="border-b border-hairline">
            {questions().map((item) => (
              <div key={item.q} className="border-t border-hairline py-6 print:break-inside-avoid">
                <dt className="font-semibold text-ink">{item.q}</dt>
                <dd className="mt-2 max-w-[62ch] leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8">
            Need a hand? Write to{' '}
            <a href="mailto:support@remainfaithful.com" className="link">support@remainfaithful.com</a>.
          </p>
        </GuideSection>
      </div>
    </>
  )
}

function GuideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20 print:block">
      <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)] lg:sticky lg:top-28 lg:self-start print:mb-4">{title}</h2>
      <div>{children}</div>
    </section>
  )
}
