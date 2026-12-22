import type { Metadata } from 'next'
import Link from 'next/link'
import AppStoreLink from '@/components/AppStoreLink'
import FaqAccordion from '@/components/FaqAccordion'
import FeaturePlate from '@/components/FeaturePlate'
import { JsonLd } from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import { CheckList, ClosingCta, CovenantCard, SectionHead } from '@/components/PageParts'
import { howItWorksFaqs, howItWorksFaqSchema } from '@/lib/structured-data'
import { COVENANT_LINES } from '@/lib/product-copy'

export const metadata: Metadata = {
  title: 'How Remain Faithful Works: Partners, Protection, and Daily Check-Ins',
  description: 'Create an account, invite a trusted partner, and turn on protection. Free on iPhone, and your screen content stays on your phone.',
  alternates: { canonical: 'https://www.remainfaithful.com/how-it-works' },
}

const model = [
  { title: 'Openness', body: 'You invite someone in, and you say out loud what you are working on together.' },
  { title: 'A steady signal', body: 'Notices and check-ins keep the conversation going between the times you meet.' },
  { title: 'People who know you', body: 'Partners accept your invitation before they see anything. The friendship comes first.' },
]

const layers = [
  {
    title: 'Blocking',
    body: 'You choose the apps and categories. Apple Family Controls keeps them shielded all day, through the lock screen and through restarts. Apple\'s adult web filter turns on at the same time. When you open a chosen app, you see a shield, and you can tap Tell my partner.',
  },
  {
    title: 'Alerts',
    body: 'A schedule runs on your phone while Alerts is on, and your partner is told if you turn it off. You decide who your partners are, and you can change them at any time.',
  },
  {
    title: 'Session Shield',
    body: 'Pick the apps that need the most care. They stay shielded until you start a Deep Scan, and the shield returns when the session ends.',
  },
  {
    title: 'Deep Scan',
    body: 'You start a session when you want a closer look: a work trip, a hard week, a season of struggle. Your iPhone asks for permission each time and shows its recording indicator from start to finish. Apple Vision, Apple\'s sensitive content check, and a local text classifier do all of their work on the phone, across browsers, photos, social media, and most other apps. Each frame is checked and then discarded.',
  },
]

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={howItWorksFaqSchema} />
      <PageHero
        breadcrumbs={[{ name: 'How it works', url: 'https://www.remainfaithful.com/how-it-works' }]}
        title="How Remain Faithful works"
        lede="You choose the people, you choose the protection, and you walk it out together. The app keeps the signal steady so your friends can do what friends do best."
        actions={
          <>
            <AppStoreLink />
            <Link href="/app-guide" className="btn-ghost">Read the app guide</Link>
          </>
        }
        aside={
          <FeaturePlate
            kicker="Setup"
            title="Three short steps"
            lines={[
              { label: 'Create an account', detail: 'Free, on your iPhone.' },
              { label: 'Invite a trusted partner', detail: 'A friend, spouse, or mentor you choose.' },
              { label: 'Turn on protection', detail: 'Choose the apps, then turn on Alerts or Blocking.' },
            ]}
          />
        }
      />

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Accountability that keeps showing up</h2>
            <p className="lede mt-6 max-w-[54ch]">
              Lasting change grows from openness, consistency, and people you trust. The hardest part is usually the first sentence, spoken at the worst moment.
            </p>
            <p className="mt-5 max-w-[58ch] leading-relaxed">
              Remain Faithful helps with that first sentence. You decide on a good day what your partners will hear about, and the app carries it from there. Every notice is a conversation starter, and the conversation is where the good work happens.
            </p>
          </div>
          <dl>
            {model.map((item) => (
              <div key={item.title} className="border-t border-hairline py-6 last:border-b">
                <dt className="heading">{item.title}</dt>
                <dd className="mt-2 max-w-[52ch] leading-relaxed">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <SectionHead title="One partner, a whole group, or both">
            Start with whoever comes to mind first. You can always add another chair.
          </SectionHead>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="surface !bg-paper p-7 sm:p-10">
              <h3 className="heading mb-6">One-to-one partnership</h3>
              <CheckList
                items={[
                  'A close, focused relationship built on mutual trust',
                  'A natural fit for good friends, mentors, and spouses',
                  'Walk alongside each other, or have one person support the other',
                ]}
              />
            </div>
            <div className="surface !bg-paper p-7 sm:p-10">
              <h3 className="heading mb-6">Accountability group</h3>
              <CheckList
                items={[
                  'Up to 12 people who share one covenant',
                  'Any member can invite someone, rename the group, or edit the covenant',
                  'Check-ins and calls for support reach everyone at once',
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Four layers of protection, each one your choice">
            Turn on one layer or all of them. You can adjust them as your season changes.
          </SectionHead>
          <dl className="border-b border-hairline">
            {layers.map((layer) => (
              <div key={layer.title} className="grid gap-x-12 gap-y-3 border-t border-hairline py-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]">
                <dt className="heading">{layer.title}</dt>
                <dd className="max-w-[66ch] text-lg leading-relaxed">{layer.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-[66ch] leading-relaxed">
            Your images and screen content stay on your phone through all of it, and they are never uploaded to the cloud. Partners can receive a category, a severity, a time, and a short summary. The{' '}
            <Link href="/privacy" className="link">privacy policy</Link> has every detail.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">It begins with a covenant</h2>
            <p className="lede mt-6 max-w-[52ch]">
              Every group shares a covenant that says what kind of friends you are going to be. The app gives you one to start with, and you can keep it as written or shape it together.
            </p>
            <Link href="/blog/covenant-model" className="btn-ghost mt-8">Read about the covenant model</Link>
          </div>
          <CovenantCard lines={COVENANT_LINES} />
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <h2 className="title max-w-[10ch] !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Questions people ask</h2>
          <FaqAccordion faqs={howItWorksFaqs} />
        </div>
      </section>

      <ClosingCta title="Start with one person you trust">
        Free on iPhone with iOS 17 or later.
      </ClosingCta>
    </>
  )
}
