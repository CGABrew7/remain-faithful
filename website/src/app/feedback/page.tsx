import type { Metadata } from 'next'
import Link from 'next/link'
import FeedbackForm from '@/components/FeedbackForm'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Suggest an Idea or Report a Problem',
  description:
    'Send the Remain Faithful team an idea for a future update, a way to improve the app, or a problem you ran into.',
  alternates: { canonical: 'https://www.remainfaithful.com/feedback' },
}

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'Feedback', url: 'https://www.remainfaithful.com/feedback' }]}
        title="Help us make it better"
        lede="Send an idea for a future update, a way to make something clearer, or a problem you ran into. A real person reads every message."
      />
      <section className="section !pt-16">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
          <div className="surface p-6 sm:p-10">
            <FeedbackForm />
          </div>
          <div className="space-y-8 lg:pt-6">
            <div>
              <h2 className="heading">Looking for a button?</h2>
              <p className="mt-3 leading-relaxed">
                The <Link href="/app-guide" className="link">app guide</Link> walks through every screen and what each control does.
              </p>
            </div>
            <div>
              <h2 className="heading">Your email stays with us</h2>
              <p className="mt-3 leading-relaxed">We use it only to reply to you.</p>
            </div>
            <div>
              <h2 className="heading">Prefer to write?</h2>
              <p className="mt-3 leading-relaxed">
                Reach us at <a href="mailto:support@remainfaithful.com" className="link">support@remainfaithful.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
