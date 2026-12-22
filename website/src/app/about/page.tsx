import type { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import PageHero from '@/components/PageHero'
import { ClosingCta } from '@/components/PageParts'
import { ALERT_TRIGGER, FAQ_DEEP_SCAN } from '@/lib/product-copy'
import { donationsEnabled } from '@/lib/donations'

export const metadata: Metadata = {
  title: 'About Remain Faithful | Built by Jeff Brewer',
  description: 'Remain Faithful is a project of Woodfield Foundation, Inc. Jeff Brewer built it to give every adult free, privacy-first accountability with people they trust.',
  alternates: { canonical: 'https://www.remainfaithful.com/about' },
}

const GITHUB_URL = 'https://github.com/CGABrew7/remain-faithful'

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: 'About', url: 'https://www.remainfaithful.com/about' }]}
        title="Built by someone who needed it"
        lede="Remain Faithful began with one man, one friend who would listen, and the freedom that followed. Today it is a project of Woodfield Foundation, Inc., a 501(c)(3) nonprofit, and it is free for every adult."
        aside={
          <figure className="surface p-8 sm:p-10">
            <blockquote className="font-serif text-[1.45rem] font-semibold leading-snug tracking-[-0.015em] text-ink">
              &ldquo;Peer accountability is one of the best ways to encourage purity. Our system does not depend on self-disclosure but instead provides continuous monitoring set up during your good times to prevent the hard times.&rdquo;
            </blockquote>
            <figcaption className="mt-5">Jeff Brewer, Founder</figcaption>
          </figure>
        }
      />

      <section className="section" aria-labelledby="founder-heading">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="founder-heading" className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Why I built Remain Faithful</h2>
            <p className="mt-6 font-semibold text-ink">Jeff Brewer</p>
            <p className="mt-1 max-w-[30ch] leading-relaxed">
              Husband, father of five, foster and adoptive parent, business leader, and follower of Christ
            </p>
          </div>
          <div>
            <div className="max-w-[66ch] space-y-6 text-[1.15rem] leading-[1.7]">
              <p>
                My name is Jeff Brewer. I serve in youth and high school ministry at my local church. While several generations of my family served as pastors, God led me down a different path. Instead of an M.Div., He gave me an MBA and a career building and leading businesses, many of them rooted in technology.
              </p>
              <p>
                Like many who grew up alongside the internet, I learned firsthand that marriage does not automatically solve struggles with purity. For years, I became skilled at appearing accountable while still hiding parts of the truth. Everything changed when I finally told a trusted accountability partner the whole truth. Real freedom began when nothing was hidden.
              </p>
              <p>
                As my sons grew older and my oldest prepared to leave for college, I started thinking seriously about the kind of accountability tool I wanted them to have. I wanted something that encouraged deeper relationships, meaningful conversations, and spiritual growth, while also removing the ability to hide. I also knew that many existing accountability tools suffered from two major problems: they were expensive and they were complicated.
              </p>
              <p>
                Advances in AI and modern software development created an opportunity to build something different. Remain Faithful was designed to be free, simple to use, privacy focused, and effective. I also wanted to eliminate a problem I experienced personally: accountability systems that exposed partners to explicit screenshots or detailed content. In some cases, the accountability process itself became a source of temptation. Remain Faithful alerts accountability partners without exposing them to the content itself.
              </p>
              <p>
                  Today, I personally fund the project and use it myself. The entire codebase is open source because I believe trust is earned through transparency. My hope is simple: that every Christian who desires to walk faithfully with Christ can have access to an accountability tool that strengthens relationships, keeps the conversation open, and helps believers pursue purity together.
              </p>
            </div>
            <blockquote className="mt-12 max-w-[34ch] font-serif text-[clamp(1.5rem,1.2rem+1.3vw,2.2rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-ink">
              &ldquo;I built Remain Faithful for myself, my sons, and my brothers and sisters in Christ. If I would not trust it for my own family, I would not ask you to trust it for yours.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="heading">Our mission</h2>
              <p className="mt-4 font-serif text-[clamp(1.35rem,1.15rem+0.8vw,1.75rem)] leading-snug tracking-[-0.015em] text-ink">
                To give every person committed to purity a free, dignified, and effective accountability tool.
              </p>
            </div>
            <div>
              <h2 className="heading">Our vision</h2>
              <p className="mt-4 font-serif text-[clamp(1.35rem,1.15rem+0.8vw,1.75rem)] leading-snug tracking-[-0.015em] text-ink">
                A world where every believer has company in the struggle, and accountability grows out of genuine community.
              </p>
            </div>
          </div>
          <dl className="mt-16 grid gap-x-16 border-b border-hairline sm:grid-cols-2">
            {[
              {
                title: 'Privacy first',
                desc: 'We designed the privacy model before the first line of code was written. The checking happens on your phone, and your content stays there.',
              },
              {
                title: 'Free for everyone',
                desc: 'Access to accountability belongs to every person, whatever their finances. Every feature is included, always.',
              },
              {
                title: 'People at the center',
                desc: 'Accountability is relational. The app keeps people connected, and the people do the real work.',
              },
              {
                title: 'Grounded in faith',
                desc: 'Remain Faithful is built from a Christian perspective on purity, covenant, and community, and it is open to any adult who finds the model valuable.',
              },
            ].map((v) => (
              <div key={v.title} className="border-t border-hairline py-8">
                <dt className="heading">{v.title}</dt>
                <dd className="mt-3 max-w-[52ch] leading-relaxed">{v.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Open for anyone to inspect</h2>
            <p className="lede mt-6 max-w-[52ch]">
              The iPhone app, the backend, and this website are open source. Security researchers, privacy advocates, and curious developers are welcome to read the code and contribute.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                View on GitHub
              </a>
              <Link href="/privacy-architecture" className="btn-ghost">Privacy architecture</Link>
            </div>
          </div>
          <div className="surface p-7 sm:p-10">
            <h3 className="heading">How it works</h3>
            <p className="mt-4 leading-relaxed">{ALERT_TRIGGER}</p>
            <p className="mt-4 leading-relaxed">
              {FAQ_DEEP_SCAN} The <Link href="/privacy" className="link">privacy policy</Link> has every detail.
            </p>
          </div>
        </div>
      </section>

      {donationsEnabled() && (
        <section className="section bg-white">
          <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Why donations</h2>
              <p className="lede mt-6 max-w-[52ch]">
                Donations keep our goals and yours the same. We depend on people who find real value in the app, and we are free to build whatever helps you most.
              </p>
              <Link href="/give" className="btn-wax mt-8">Support the project</Link>
            </div>
            <div>
              <dl>
                {[
                  { label: 'Servers, per month', amount: 'A few dozen dollars' },
                  { label: 'Stripe fees, per gift', amount: '2.9% + 30¢' },
                  { label: 'Development', amount: 'Volunteered by the founder' },
                ].map((c) => (
                  <div key={c.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-hairline py-5">
                    <dt>{c.label}</dt>
                    <dd className="font-serif text-xl font-semibold tabular-nums text-ink">{c.amount}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-hairline pt-5 text-[0.95rem] leading-relaxed">
                Donations are made through Woodfield Foundation, Inc., a 501(c)(3) nonprofit organization, and are tax-deductible to the extent allowed by law. Processed securely via Stripe.
              </p>
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="section scroll-mt-16">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Get in touch</h2>
            <p className="lede mt-6 max-w-[40ch]">
              Questions, feedback, bug reports, or partnership ideas: we read everything.
            </p>
            <dl className="mt-8">
              <div className="border-t border-hairline py-4">
                <dt>Email</dt>
                <dd><a href="mailto:support@remainfaithful.com" className="link inline-flex min-h-11 items-center font-semibold">support@remainfaithful.com</a></dd>
              </div>
              <div className="border-y border-hairline py-4">
                <dt>Bug reports</dt>
                <dd><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center font-semibold">GitHub Issues</a></dd>
              </div>
            </dl>
          </div>
          <div className="surface p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <ClosingCta title="Walk with someone">Free on iPhone with iOS 17 or later.</ClosingCta>
    </>
  )
}
