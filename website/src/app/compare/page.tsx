import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import { ClosingCta } from '@/components/PageParts'
import { UpdatedStamp } from '@/components/UpdatedStamp'
import { COMPARE_UPDATED_ON } from '@/lib/competitor-pricing'

export const metadata: Metadata = {
  title: 'Compare Remain Faithful with Other Accountability Apps',
  description: `Side-by-side comparisons of Remain Faithful with Covenant Eyes, Ever Accountable, and Accountable2You. Prices and features rechecked on ${COMPARE_UPDATED_ON}.`,
  alternates: { canonical: 'https://www.remainfaithful.com/compare' },
}

const indexSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Compare Remain Faithful',
  description: 'Comparisons of Remain Faithful with Covenant Eyes, Ever Accountable, and Accountable2You.',
  url: 'https://www.remainfaithful.com/compare',
  dateModified: COMPARE_UPDATED_ON,
}

const pages = [
  {
    href: '/compare/covenant-eyes',
    title: 'Remain Faithful vs Covenant Eyes',
    body: 'Free on-device accountability on iPhone, compared with Victory by Covenant Eyes. Their Victory page lists $19 a month, $209 a year, or $950 once, a 7-day free trial on monthly and annual plans, and Screen Accountability that shares screenshots with an ally.',
  },
  {
    href: '/compare/ever-accountable',
    title: 'Remain Faithful vs Ever Accountable',
    body: 'During the holiday sale, their plans page shows $14.99 a month for the first 12 months, then $18 a month, and $129 for the first year, renewing at $179. Partners are described as receiving browsing history, and the device table includes Screenshot Accountability.',
  },
  {
    href: '/compare/accountable2you',
    title: 'Remain Faithful vs Accountable2You',
    body: 'Personal is $11 a month or $121 a year. Family is $16 a month or $176 a year. They report browsing history and page titles, and say they do not capture screenshots.',
  },
]

export default function CompareIndexPage() {
  return (
    <>
      <JsonLd data={indexSchema} />
      <PageHero
        breadcrumbs={[{ name: 'Compare', url: 'https://www.remainfaithful.com/compare' }]}
        kicker="Compare"
        title="Compare Remain Faithful"
        lede="Remain Faithful is free on iPhone. The current app is version 1.0.5 (build 149), a project of Woodfield Foundation, Inc. Optional Session Shield holds chosen apps until you start Deep Scan. Optional Deep Scan classifies on the phone, and screenshots stay on the device. Check-ins run on the phone, and a voice recording you make stays on the phone."
        actions={<UpdatedStamp />}
      />

      <section className="section">
        <div className="shell">
          <p className="lede mb-10 max-w-[56ch]">
            The pages below compare that with three paid accountability products. Prices and features were rechecked on their public sites on {COMPARE_UPDATED_ON}.
          </p>
          <div className="grid gap-4">
            {pages.map((page) => (
              <Link key={page.href} href={page.href} className="surface surface-link">
                <h2 className="heading !text-[1.45rem]">{page.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">{page.body}</p>
                <span className="mt-4 font-medium text-wax">Read the comparison</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title="Try Remain Faithful free">
        No subscription. Screenshots stay on your phone.
      </ClosingCta>
    </>
  )
}
