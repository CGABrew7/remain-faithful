import type { Metadata } from 'next'
import Link from 'next/link'
import FeaturePlate from '@/components/FeaturePlate'
import PhoneFrame from '@/components/PhoneFrame'
import PageHero from '@/components/PageHero'
import { ClosingCta } from '@/components/PageParts'
import AppStoreLink from '@/components/AppStoreLink'
import { guideParts, type GuideScreen } from './guide-content'

export const metadata: Metadata = {
  title: 'App Guide: Every Screen and Button Explained',
  description:
    'A plain walkthrough of the Remain Faithful iPhone app. What each screen shows, what each button does, and why it is there.',
  alternates: { canonical: 'https://www.remainfaithful.com/app-guide' },
}

export default function AppGuidePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'App guide', url: 'https://www.remainfaithful.com/app-guide' }]}
        title="Every screen and button, explained"
        lede="Walk through the Remain Faithful iPhone app one screen at a time. Keep this open next to your phone the first time you set things up."
        actions={<AppStoreLink />}
        aside={
          <dl className="surface p-7 sm:p-9">
            <dt className="heading !text-[1.4rem]">What stays on your phone</dt>
            <dd className="mt-2 leading-relaxed">
              Screenshots and screen content stay on the device. The{' '}
              <Link href="/privacy" className="link">privacy page</Link> lists what a partner can receive.
            </dd>
            <dt className="heading mt-7 !text-[1.4rem]">Who it is for</dt>
            <dd className="mt-2 leading-relaxed">
              Adults 18 and older who choose accountability on their own iPhone, with people they trust. You will need iOS 17 or later.
            </dd>
          </dl>
        }
      />

      <div className="shell py-16 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-20">
        {/* Table of contents */}
        <nav aria-label="On this page" className="mb-12 lg:mb-0">
          <div className="lg:sticky lg:top-24">
            <h2 className="mb-3 font-sans text-base font-semibold tracking-normal text-ink">On this page</h2>
            <ol className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
              {guideParts.map((part) => (
                <li key={part.id} className="lg:mb-3">
                  <a
                    href={`#${part.id}`}
                    className="inline-flex min-h-11 items-center rounded-sm border border-hairline px-3 text-base text-ink-soft transition-colors duration-200 hover:border-wax/40 hover:text-ink lg:min-h-0 lg:border-0 lg:px-0 lg:text-[0.98rem] lg:font-medium lg:text-ink"
                  >
                    {part.label}
                  </a>
                  <ul className="mt-1.5 hidden space-y-1 border-l border-hairline pl-3 lg:block">
                    {part.screens.map((screen) => (
                      <li key={screen.id}>
                        <a
                          href={`#${screen.id}`}
                          className="text-base text-ink-faint transition-colors duration-200 hover:text-wax"
                        >
                          {screen.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              <li className="lg:mt-3">
                <Link
                  href="/feedback"
                  className="inline-flex min-h-11 items-center rounded-sm border border-wax/30 px-3 text-base text-wax transition-colors duration-200 hover:text-ink lg:min-h-0 lg:border-0 lg:px-0"
                >
                  Suggest an idea
                </Link>
              </li>
            </ol>
          </div>
        </nav>

        <div>
          {guideParts.map((part, i) => (
            <section
              key={part.id}
              id={part.id}
              className={`scroll-mt-24 ${i > 0 ? 'mt-20 border-t border-hairline pt-16' : ''}`}
            >
                            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">{part.title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{part.summary}</p>

              <div className="mt-10 space-y-16">
                {part.screens.map((screen) => (
                  <ScreenBlock key={screen.id} screen={screen} />
                ))}
              </div>
            </section>
          ))}

          {/* Feedback CTA */}
          <section className="mt-20 surface p-8 sm:p-10">
            <h2 className="font-serif text-2xl font-semibold text-ink">Something missing or confusing?</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-ink-soft">
              Tell us. Ideas for new features, ways to make a screen clearer, or something that is not
              working. We read every message.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/feedback" className="btn-wax">
                Suggest an idea or report a problem
              </Link>
              <Link href="/how-it-works" className="btn-ghost">
                How the protection works
              </Link>
            </div>
          </section>
        </div>
      </div>

      <ClosingCta title="Ready to set it up?">Download the app, and keep this page open beside you.</ClosingCta>
    </>
  )
}

function ScreenBlock({ screen }: { screen: GuideScreen }) {
  const hasShots = !!screen.shots && screen.shots.length > 0
  const hasPlate = !!screen.plate
  return (
    <article id={screen.id} className="scroll-mt-24">
      <div
        className={
          hasShots || hasPlate
            ? 'grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_20rem]'
            : ''
        }
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">{screen.where}</p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">{screen.title}</h3>
          <p className="mt-3 leading-relaxed text-ink-soft">{screen.intro}</p>

          <dl className="mt-6 divide-y divide-hairline rounded-sm border border-hairline bg-paper-deep">
            {screen.buttons.map((b) => (
              <div key={b.name} className="px-5 py-4">
                <dt className="font-semibold text-ink">{b.name}</dt>
                <dd className="mt-1 leading-relaxed text-ink-soft">
                  {b.does}
                  {b.why && <span className="mt-1.5 block text-ink-faint">{b.why}</span>}
                </dd>
              </div>
            ))}
          </dl>

          {screen.note && (
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-soft">
              {screen.note}
            </p>
          )}
        </div>

        {hasPlate && screen.plate && (
          <FeaturePlate
            kicker={screen.plate.kicker}
            title={screen.plate.title}
            lines={screen.plate.lines}
            caption={screen.plate.caption}
          />
        )}

        {hasShots && (
          <div
            className={`mx-auto grid w-full gap-8 [&_.phone]:!w-full ${
              screen.shots!.length > 1
                ? 'max-w-[440px] grid-cols-2 gap-5 md:max-w-[260px] md:grid-cols-1 md:gap-8'
                : 'max-w-[240px] md:max-w-[260px]'
            }`}
          >
            {screen.shots!.map((shot) => (
              <div key={shot.src}>
                <PhoneFrame src={shot.src} alt={shot.alt} />
                <p className="mt-3 text-center text-base text-ink-faint">{shot.caption}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
