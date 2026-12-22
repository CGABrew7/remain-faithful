import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import Link from 'next/link'
import AppStoreLink from '@/components/AppStoreLink'
import AppStoreQr from '@/components/AppStoreQr'
import DonateButton from '@/components/DonateButton'
import DonationSuccessBanner from '@/components/DonationSuccessBanner'
import PhoneFrame from '@/components/PhoneFrame'
import ExplainerFilm from '@/components/home/ExplainerFilm'
import {
  CheckInPanel,
  CovenantTable,
  DeepScanPanel,
  Notice,
  ShieldPanel,
  SupportPanel,
  VoicePanel,
} from '@/components/home/AppPanels'
import { JsonLd } from '@/components/JsonLd'
import { donationsEnabled } from '@/lib/donations'
import { PRIVACY_LINE } from '@/lib/product-copy'
import { homepageFaqSchema, homepageFaqs, softwareApplicationSchema } from '@/lib/structured-data'

const FaqAccordion = dynamic(() => import('@/components/FaqAccordion'))
const WaitlistForm = dynamic(() => import('@/components/WaitlistForm'))

export const metadata: Metadata = {
  title: { absolute: 'Remain Faithful | Free Christian Accountability App for iPhone' },
  description:
    'Choose people you trust, set protection on your own iPhone, and check in every day. Free for everyone. Your images and screen content stay on your phone, never uploaded to the cloud.',
  keywords: ['free accountability app', 'Christian accountability app', 'purity app', 'accountability partner app', 'church accountability', 'iPhone accountability app', 'on-device AI', 'privacy-first accountability', 'open source accountability'],
  openGraph: {
    title: 'Remain Faithful | Free Christian Accountability App',
    description: 'Choose people you trust, set protection on your own iPhone, and check in every day. Free for everyone, and your screen content stays on your phone.',
    url: 'https://www.remainfaithful.com',
    siteName: 'Remain Faithful',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remain Faithful | Free Christian Accountability App',
    description: 'Choose people you trust, set protection on your own iPhone, and check in every day. Free for everyone, and your screen content stays on your phone.',
  },
  alternates: {
    canonical: 'https://www.remainfaithful.com',
  },
}

const hardMoment = [
  {
    title: 'The app you chose stays closed',
    body: 'Pick your own apps to block, or let Session Shield keep them covered until you start a Deep Scan. What opens instead is a reminder that someone is with you.',
    panel: <ShieldPanel />,
  },
  {
    title: 'You hear your own voice',
    body: 'Record why you started on a day when you feel strong. When temptation hits, Future Self plays it back to you. The recording stays on your phone.',
    panel: <VoicePanel />,
  },
  {
    title: 'One tap reaches your people',
    body: 'I Need Support sends a message to every partner and everyone in your group. They know to call, to text, and to pray.',
    panel: <SupportPanel />,
  },
]

const steps = [
  { title: 'Create your account', body: 'Add your name and email. It is free, and you are ready to go.' },
  { title: 'Invite someone you trust', body: 'Send an email invitation to a friend, a spouse, or a mentor. They can join from the invitation.' },
  { title: 'Turn on protection', body: 'Choose the apps that trip you up, then turn on Alerts, Blocking, or both.' },
]

const staysOnPhone = [
  'Your screen, and everything on it',
  'Browsing history and web pages',
  'Messages, photos, and videos',
  'Passwords and financial details',
  'Your Future Self recording',
]

const partnersReceive = [
  'The category, severity, and time of an alert',
  'A confidence level during Deep Scan',
  'A short summary, or the note you wrote',
  'A notice when your protection changes',
  'Your daily check-in, when you tap Send',
]

export default function HomePage() {
  const giving = donationsEnabled()

  return (
    <>
      <JsonLd data={softwareApplicationSchema} />
      <JsonLd data={homepageFaqSchema} />

      {giving && (
        <Suspense fallback={null}>
          <DonationSuccessBanner />
        </Suspense>
      )}

      {/* Night: the promise */}
      <section className="sky-night relative overflow-hidden">
        <div className="shell grid gap-14 pt-32 sm:pt-36 lg:min-h-[47rem] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10 lg:pt-24">
          <div className="lg:self-center lg:pb-10">
            <h1 className="display max-w-[9ch]">Remain faithful, together.</h1>
            <p className="lede mt-7 max-w-[46ch]">
              Choose people you trust, set the protection you want on your own iPhone, and check in with each other every day. It is free for everyone.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AppStoreLink />
              <a href="#film" className="btn-ghost">See it in action</a>
            </div>
            <p className="mt-8 flex max-w-[46ch] items-start gap-3 font-semibold leading-snug text-ink">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-px flex-shrink-0 text-wax" aria-hidden="true">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              {PRIVACY_LINE}
            </p>
            <p className="mt-4 text-ink-faint">For iPhone with iOS 17 or later.</p>
          </div>

          <div className="relative mx-auto h-[27rem] w-full max-w-[25rem] sm:h-[33rem] lg:h-auto lg:min-h-[38rem] lg:self-stretch">
            <div className="rise absolute inset-x-0 top-0 lg:top-16 [&_.phone]:w-[min(340px,80vw)]">
              <PhoneFrame
                src="/screens/group.webp"
                alt="A Remain Faithful group called Tuesday Men's Group, with five members, their day counts, and the shared group covenant."
                priority
              />
            </div>
            <div className="rise rise-4 absolute inset-x-0 bottom-8 z-10 mx-auto w-[min(21rem,94%)] lg:bottom-9 lg:left-auto lg:right-[22%] lg:mx-0">
              <Notice title="Urgent Prayer Request" body="Josh K. needs support right now" />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#0C1D4C]">
        <ExplainerFilm />
      </div>

      {/* Night: the hard moment */}
      <section className="bg-[#0C1D4C] pb-20 sm:pb-28" aria-labelledby="hard-heading">
        <div className="shell">
          <div className="max-w-[44rem]">
            <h2 id="hard-heading" className="title">When the hard moment comes, you are not alone in it</h2>
            <p className="lede mt-6">
              You set this up for yourself on a good day. It is there for you on a hard one.
            </p>
          </div>

          <ol className="mt-14 grid gap-14 lg:mt-16 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-0">
            {hardMoment.map((moment) => (
              <li key={moment.title} className="grid content-start md:max-lg:grid-cols-2 md:max-lg:gap-x-10 lg:row-span-3 lg:grid-rows-subgrid">
                <h3 className="heading md:max-lg:self-end">{moment.title}</h3>
                <p className="mb-7 mt-3 max-w-[42ch] leading-relaxed md:max-lg:mb-0">{moment.body}</p>
                <div className="lift md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1 lg:h-full">{moment.panel}</div>
              </li>
            ))}
          </ol>

          <div className="mt-20 grid items-center gap-10 border-t border-white/10 pt-16 lg:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <h3 className="title !text-[clamp(1.85rem,1.4rem+1.9vw,2.75rem)]">Your partners know when protection changes</h3>
              <p className="lede mt-5 max-w-[46ch]">
                Pause monitoring or turn something off, and the people you chose hear about it right away. A quick text from a friend can turn a night around.
              </p>
            </div>
            <div
              className="lift grid gap-3"
              role="img"
              aria-label="Three notifications a partner can receive: Josh turned off app blocking, Josh stopped Deep Scan, and Ryan sent you encouragement."
            >
              <Notice title="Protection Update" body="Josh turned off app blocking" when="9:41 PM" />
              <Notice title="Protection Update" body="Josh stopped Deep Scan" when="9:42 PM" />
              <Notice title="Encouragement" body="Ryan sent you encouragement." when="9:44 PM" />
            </div>
          </div>
        </div>
      </section>

      {/* Dawn */}
      <section className="sky-dawn" aria-label="Scripture">
        <figure className="shell flex min-h-[40rem] flex-col items-center pt-24 text-center sm:min-h-[46rem] sm:pt-32">
          <blockquote className="max-w-[21ch] font-serif text-[clamp(2.1rem,1.3rem+3.4vw,4.1rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-white">
            &ldquo;But you must remain faithful to the things you have been taught.&rdquo;
          </blockquote>
          <figcaption className="mt-7 text-lg text-white">2 Timothy 3:14</figcaption>
        </figure>
      </section>

      {/* Morning: ordinary days */}
      <div className="day">
        <section className="pb-[clamp(4.5rem,3rem+6vw,8rem)] pt-6" aria-labelledby="ordinary-heading">
          <div className="shell">
            <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
              <div>
                <h2 id="ordinary-heading" className="title">And on every ordinary day, there is a table</h2>
                <p className="lede mt-6 max-w-[48ch]">
                  Start with one partner, or gather a group of up to 12. You write a covenant together, and everyone at the table has a hand in it.
                </p>
                <ul className="mt-8 grid gap-4 text-ink">
                  <Point>Any member can invite someone, rename the group, or edit the covenant.</Point>
                  <Point>Invitations go to any email address, even for someone brand new.</Point>
                  <Point>Encourage a friend with a tap when they have a good week or a hard one.</Point>
                </ul>
                <Link href="/partners" className="btn-ghost mt-9">Bring it to your church or group</Link>
              </div>
              <CovenantTable />
            </div>

            <div className="mt-20 grid gap-6 lg:mt-28 lg:grid-cols-2 xl:grid-rows-[auto_1fr]">
              <article className="surface grid content-start gap-x-8 gap-y-0 p-6 sm:p-9 lg:row-span-3 lg:grid-rows-subgrid xl:row-span-2 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <h3 className="heading">A short check-in, every day</h3>
                <p className="mb-8 mt-4 leading-relaxed xl:mb-0">
                  Say how today is going, add a short note, and send it. Your partners and your group send theirs, and the rhythm does the rest. A daily reminder is there if you want one.
                </p>
                <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">
                  <CheckInPanel />
                </div>
              </article>
              <article className="surface grid content-start gap-x-8 gap-y-0 p-6 sm:p-9 lg:row-span-3 lg:grid-rows-subgrid xl:row-span-2 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <h3 className="heading">Deep Scan, when you ask for it</h3>
                <p className="mb-8 mt-4 leading-relaxed xl:mb-0">
                  Start a session when you want an extra layer of care. You read what will be shared, you agree to it, and you begin it yourself. Your iPhone does all of the checking on the phone.
                </p>
                <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">
                  <DeepScanPanel />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section scroll-mt-16 bg-white" aria-labelledby="steps-heading">
          <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:gap-20">
            <div>
              <h2 id="steps-heading" className="title max-w-[14ch]">Set up in three short steps</h2>
              <ol className="mt-10">
                {steps.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[3.25rem_minmax(0,1fr)] border-t border-hairline py-7 sm:grid-cols-[5rem_minmax(0,1fr)]">
                    <span className="font-serif text-[2.4rem] font-semibold leading-none tracking-[-0.03em] text-wax" aria-hidden="true">{i + 1}</span>
                    <div>
                      <h3 className="heading">{step.title}</h3>
                      <p className="mt-2 max-w-[46ch] leading-relaxed">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <AppStoreLink />
                <Link href="/app-guide" className="btn-ghost">Read the app guide</Link>
              </div>
            </div>
            <PhoneFrame
              src="/screens/create.webp"
              alt="The Remain Faithful create-account screen, with fields for name, email, and password."
            />
          </div>
        </section>

        <section id="privacy" className="section scroll-mt-16" aria-labelledby="privacy-heading">
          <div className="shell">
            <div className="max-w-[44rem]">
              <h2 id="privacy-heading" className="title">Your screen and images stay on your phone</h2>
              <p className="lede mt-6">
                They are never uploaded to the cloud. Every check runs on the phone itself. Here is the whole picture, and the code behind it is public for anyone to read.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className="surface p-7 sm:p-10">
                <h3 className="heading">Stays on your phone</h3>
                <ul className="mt-5">
                  {staysOnPhone.map((item) => (
                    <li key={item} className="border-t border-hairline py-3.5 text-ink">{item}</li>
                  ))}
                </ul>
              </div>
              <div className="surface p-7 sm:p-10">
                <h3 className="heading">Your partners can receive</h3>
                <ul className="mt-5">
                  {partnersReceive.map((item) => (
                    <li key={item} className="border-t border-hairline py-3.5 text-ink">{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-8 max-w-[70ch]">
              Our server also receives a heartbeat while protection is on, and your time zone offset when a streak loads so the days match your phone. Read the{' '}
              <Link href="/privacy" className="link">privacy policy</Link>, see the{' '}
              <Link href="/privacy-architecture" className="link">privacy architecture</Link>, or{' '}
              <a href="https://github.com/CGABrew7/remain-faithful" target="_blank" rel="noopener noreferrer" className="link">browse the source on GitHub</a>.
            </p>
          </div>
        </section>

        <section className="section bg-white" aria-labelledby="free-heading">
          <div className={`shell grid items-start gap-12 ${giving ? 'lg:grid-cols-2 lg:gap-20' : ''}`}>
            <div>
              <h2 id="free-heading" className="title">Free for everyone. Always.</h2>
              <p className="lede mt-6 max-w-[50ch]">
                Remain Faithful is a nonprofit project. Every feature is included, and nobody has to choose between help and a monthly bill.
              </p>
              {giving && (
                <p className="mt-5 max-w-[54ch]">
                  Gifts cover servers, development, and ministry outreach. If Remain Faithful has helped you or someone you love, you can help it reach the next person.
                </p>
              )}
            </div>
            {giving && (
              <div id="donate" className="surface scroll-mt-28 !bg-paper p-6 sm:p-10" data-clarity-mask="true">
                <h3 className="heading mb-7 text-center">Keep Remain Faithful free</h3>
                <DonateButton />
              </div>
            )}
          </div>
        </section>

        <section className="section" aria-labelledby="faq-heading">
          <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <h2 id="faq-heading" className="title max-w-[10ch] lg:sticky lg:top-28 lg:self-start">Questions people ask</h2>
            <FaqAccordion faqs={homepageFaqs} />
          </div>
        </section>

        <section id="android-updates" className="scroll-mt-16 pb-[clamp(4.5rem,3rem+6vw,8rem)]" aria-labelledby="android-heading">
          <div id="waitlist" className="shell scroll-mt-16">
            <div className="surface grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 id="android-heading" className="heading !text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)]">On Android? Stay in touch.</h2>
                <p className="mt-4 max-w-[44ch] text-lg leading-relaxed">
                  Remain Faithful is on iPhone today, and an Android version is planned. Leave your email, and we will write when there is news.
                </p>
              </div>
              <WaitlistForm variant="default" buttonText="Get Android updates" />
            </div>
          </div>
        </section>
      </div>

      {/* Night again, with company */}
      <section id="download" className="sky-close scroll-mt-10" aria-labelledby="download-heading">
        <div className="shell flex flex-col items-center py-[clamp(5.5rem,4rem+7vw,9.5rem)] text-center">
          <h2 id="download-heading" className="display !text-[clamp(2.6rem,1.6rem+4.4vw,5rem)] max-w-[13ch]">
            Start with one person you trust
          </h2>
          <p className="lede mt-7 max-w-[44ch]">
            Download Remain Faithful, send one invitation, and take the next step together.
          </p>
          <AppStoreLink className="btn-wax mt-9 !px-8 !text-lg" />
          <div className="mt-12 hidden items-center gap-5 rounded-[24px] bg-white/[0.07] p-4 pr-8 text-left lg:flex">
            <AppStoreQr className="h-28 w-28 rounded-[12px]" />
            <p className="max-w-[20ch] text-lg leading-snug text-white">Point your iPhone camera here to open the App Store.</p>
          </div>
        </div>
      </section>
    </>
  )
}

function Point({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3.5 leading-relaxed">
      <svg className="mt-1 shrink-0 text-wax" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      <span>{children}</span>
    </li>
  )
}
