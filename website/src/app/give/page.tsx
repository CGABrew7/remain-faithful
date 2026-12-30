import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import DonateButton from '@/components/DonateButton'
import PageHero from '@/components/PageHero'
import { donationsEnabled } from '@/lib/donations'

export const metadata: Metadata = {
  title: 'Give | Keep Remain Faithful Free',
  description: 'Give through Woodfield Foundation, Inc., a 501(c)(3) nonprofit, and help keep Remain Faithful free for everyone.',
  alternates: { canonical: 'https://www.remainfaithful.com/give' },
}

const uses = [
  { title: 'Keep the app running', body: 'Servers, the database, and the push notifications that carry a call for support.' },
  { title: 'Make it better', body: 'Development and testing, so every release is ready for the people who count on it.' },
  { title: 'Reach the next person', body: 'Free guides and outreach for churches, small groups, and recovery ministries.' },
]

/** Same Woodfield Payment Links and the same flag as the panel at /#donate. */
export default function GivePage() {
  if (!donationsEnabled()) notFound()

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'Give', url: 'https://www.remainfaithful.com/give' }]}
        title="Help someone take the next step"
        lede="Remain Faithful is free for everyone because people like you decided it should be. A gift of any size helps it reach the next person."
      />
      <section className="section">
        <div className="shell grid items-start gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div className="surface p-6 sm:p-10 lg:order-2" data-clarity-mask="true">
            <h2 className="heading mb-7 text-center">Choose a gift</h2>
            <DonateButton touchUi />
          </div>
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">What your gift does</h2>
            <dl className="mt-8 border-b border-hairline">
              {uses.map((item) => (
                <div key={item.title} className="border-t border-hairline py-6">
                  <dt className="heading !text-[1.4rem]">{item.title}</dt>
                  <dd className="mt-2 max-w-[50ch] leading-relaxed">{item.body}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 max-w-[56ch] leading-relaxed">
              Questions about a gift? Write to{' '}
              <a href="mailto:support@remainfaithful.com" className="link">support@remainfaithful.com</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
