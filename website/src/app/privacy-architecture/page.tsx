import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Privacy Architecture',
  description:
    'How Remain Faithful protects privacy: on-device classification, no screenshots or screen text off the phone, and a short summary partners may receive with category, severity, and timestamp.',
  alternates: { canonical: 'https://www.remainfaithful.com/privacy-architecture' },
}

const GITHUB_URL = 'https://github.com/CGABrew7/remain-faithful'

export default function PrivacyArchitecturePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'How Your Privacy is Protected. Remain Faithful Privacy Architecture',
    description:
      'A detailed look at how Remain Faithful processes content without compromising your privacy.',
    author: { '@type': 'Person', name: 'Jeff Brewer' },
    publisher: {
      '@type': 'Organization',
      name: 'Woodfield Foundation, Inc.',
      legalName: 'Woodfield Foundation, Inc.',
      url: 'https://www.remainfaithful.com',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        breadcrumbs={[{ name: 'Privacy architecture', url: 'https://www.remainfaithful.com/privacy-architecture' }]}
        title="How your privacy is protected"
        lede="Your images and everything on your screen stay on your phone, and they are never uploaded to the cloud. Follow a notice from your phone to your partner, and see what is shared, what stays put, and how anyone can check the code."
      />

      {/* Section 1: Always-on vs opt-in */}
      <section className="section">
        <div className="shell">
          <div className="mb-12 max-w-[46rem]">
            <h2 className="title mb-4 !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">
              What stays on, and what you start
            </h2>
            <p className="lede">
              Blocking and Alerts stay on once you choose them. Deep Scan runs when you start it. Screenshots, OCR text, and raw screen content never leave the device. Partners may receive a short system-generated summary string in addition to category, severity, and timestamp.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            {[
              {
                label: 'Always-on',
                title: 'Family Controls filtering',
                body: 'You choose the apps and categories to block. They stay blocked all day, through the lock screen, reboot, and app restarts.',
              },
              {
                label: 'Always-on',
                title: 'Usage as category events',
                body: 'DeviceActivity reports usage as category-level events. The app names, the pages, and the screen content stay with iOS.',
              },
              {
                label: 'Always-on',
                title: 'Blocked all day',
                body: 'Chosen apps and categories stay blocked for the whole day. The block holds through the lock screen, reboot, and app restarts, and it is enforced by iOS itself.',
              },
              {
                label: 'Opt-in',
                title: 'Deep Scan',
                body: 'When you start Deep Scan, on-device AI classifies frames from browsers, photos, social media, and most other apps. Streaming video and banking apps keep their frames protected in their own players.',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-sm p-6 border border-hairline bg-paper-deep">
                <p className="text-[0.95rem] font-bold text-wax mb-3">{card.label}</p>
                <h3 className="font-semibold text-ink mb-2">{card.title}</h3>
                <p className="text-base text-ink-soft leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="mb-12 max-w-[46rem]">
            <h3 className="font-serif text-2xl font-semibold text-ink mb-4">
              Deep Scan, step by step
            </h3>
            <p className="lede">
              When you start a Deep Scan session, frames are classified entirely on your device. You choose when it starts, and you choose when it ends.
            </p>
          </div>

          {/* Pipeline diagram */}
          <div className="relative">
            {/* Vertical connector line (desktop) */}
            <div className="space-y-6">
              {/* Device */}
              <PipelineStep
                badge="Start"
                badgeColor="#B4BCD4"
                title="You start Deep Scan, and it reads a frame"
                desc="If you start a Deep Scan session, Apple's ReplayKit creates a sandboxed broadcast extension process. All classification happens on-device. When a frame is flagged, alert metadata is uploaded: category, severity, timestamp, and a short system-generated summary string. Screenshots, OCR text, and raw screen content are never transmitted. Protected video stays in its own player."
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-wax" strokeWidth="2" strokeLinecap="round">
                    <rect x="5" y="2" width="14" height="20" rx="2"/>
                    <line x1="12" y1="18" x2="12.01" y2="18"/>
                  </svg>
                }
              />

              {/* Tier 1 */}
              <PipelineStep
                badge="Tier 1 · On-Device Rules"
                badgeColor="#F0D030"
                title="Rules: URL Blocklist + Keyword Matching"
                desc="Matching happens on the phone. The phone keeps a built-in blocklist and can refresh that list from the server. Visible text is matched on the phone."
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-wax" strokeWidth="2" strokeLinecap="round">
                    <polyline points="9 11 12 14 22 4"/>
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
                  </svg>
                }
              />

              {/* Tier 2 */}
              <PipelineStep
                badge="Tier 2 · On-Device AI"
                badgeColor="#F0D030"
                title="On-Device AI: Apple SensitiveContentAnalysis + Vision OCR + Text Classifier"
                desc="Apple Vision OCR extracts text; SensitiveContentAnalysis detects explicit imagery; a local keyword classifier scores the result. All three run on the device's Neural Engine, the dedicated AI chip in modern iPhones. No server involved at any stage."
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-wax" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
                  </svg>
                }
              />

              {/* Alert */}
              <PipelineStep
                badge="Result"
                badgeColor="#B4BCD4"
                title="Discreet Alert Delivered to Partners"
                desc="Partners may receive a short system-generated summary string in addition to category, severity, and timestamp. Never which app. Never a screenshot. Never your browsing history. Never raw OCR text or screen content. The open-source code lets anyone verify exactly what is uploaded."
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-wax" strokeWidth="2" strokeLinecap="round">
                    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
                  </svg>
                }
              />
            </div>
          </div>

          <div
            className="mt-10 max-w-[74ch] leading-relaxed"
            
          >
            Classification is fully on-device. What leaves your device is alert metadata: category, severity, timestamp, and a short system-generated summary. When the app loads a streak, it sends the current UTC offset in minutes so the days match the phone. That number is used for the response and is not saved. Screenshots, OCR text, and raw screen content never leave your device.
          </div>
        </div>
      </section>

      {/* Section 2: What We Can/Cannot See */}
      <section className="section bg-white">
        <div className="shell">
          <div className="mb-12 max-w-[46rem]">
            <h2 className="title mb-4 !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">
              Who can see what
            </h2>
            <p className="lede">
              The design of the app enforces every line of this table.
            </p>
          </div>

          <div className="overflow-x-auto" role="region" aria-label="Who can see what" tabIndex={0}>
            <table className="w-full text-base">
              <thead>
                <tr>
                  <th className="text-left pb-4 text-[0.95rem] text-wax font-semibold w-1/3">Data type</th>
                  <th className="text-center pb-4 text-[0.95rem] text-wax font-semibold w-1/3">Remain Faithful server</th>
                  <th className="text-center pb-4 text-[0.95rem] text-wax font-semibold w-1/3">Your partners</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {[
                  ['Screenshots / screen frames', 'Never', 'Never'],
                  ['Raw screen content or text', 'Never', 'Never'],
                  ['Browsing history or URLs', 'Never', 'Never'],
                  ['Usage category events', 'Encrypted metadata', 'Category + timestamp + severity + short summary'],
                  ['Which specific app (bundle ID)', 'Never', 'Never'],
                  ['Passwords or financial data', 'Never', 'Never'],
                  ['Message content', 'Never', 'Never'],
                  ['Photos and videos', 'Never', 'Never'],
                  ['Alert category (e.g. "Adult Content")', 'Encrypted metadata', 'Yes'],
                  ['Severity, and a confidence level of low, medium, or high during Deep Scan', 'Encrypted metadata', 'Yes'],
                  ['Timestamp', 'Encrypted metadata', 'Yes'],
                  ['Short system-generated summary', 'Encrypted metadata', 'Yes'],
                  ['Your name and email (account info)', 'Encrypted at rest', 'No'],
                ].map(([item, server, partners]) => (
                  <tr key={item} className="hover:bg-paper-deep/50 transition-colors">
                    <td className="py-3.5 text-ink">{item}</td>
                    <td className={`py-3.5 text-center font-medium ${server.startsWith('N') ? 'text-ink-faint' : 'text-wax'}`}>{server}</td>
                    <td className={`py-3.5 text-center font-medium ${partners.startsWith('N') ? 'text-ink-faint' : 'text-wax'}`}>{partners}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Data Flow */}
      <section className="section">
        <div className="shell">
          <div className="mb-12 max-w-[46rem]">
            <h2 className="title mb-4 !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">How a notice travels</h2>
            <p className="lede">
              How a flagged event travels from your device to your partner&apos;s notification, with encryption at every step.
            </p>
          </div>

          <ol className="grid gap-3 md:grid-cols-5 md:gap-y-0">
            {[
              { label: 'Your phone', sub: 'Checks happen here, and screen content stays here' },
              { label: 'Alert metadata', sub: 'Category, severity, time, and a short summary' },
              { label: 'Our server', sub: 'Receives the metadata and a heartbeat' },
              { label: 'Apple push', sub: 'Carries the notice over HTTPS' },
              { label: "Your partner's phone", sub: 'The notice arrives, and a friend reaches out' },
            ].map((node, i) => (
              <li key={node.label} className="surface p-6 md:row-span-3 md:grid md:grid-rows-subgrid">
                <span className="font-serif text-[1.7rem] font-semibold leading-none text-wax" aria-hidden="true">{i + 1}</span>
                <h3 className="heading mt-4 !text-[1.25rem]">{node.label}</h3>
                <p className="mt-2 leading-snug">{node.sub}</p>
              </li>
            ))}
          </ol>

          <p className="mt-8 max-w-[74ch] leading-relaxed">
            The app and server talk over HTTPS. What leaves the phone is event metadata and a heartbeat: category, severity, timestamp, a short summary, and a check-in while monitoring is on. When the app loads a streak, it sends the current UTC offset in minutes so the days match the phone. That number is used for the response and is not saved. Screenshots and screen text stay on the phone.
          </p>
        </div>
      </section>

      {/* Section 4: Planning for the worst case */}
      <section className="section bg-white">
        <div className="shell">
          <div className="mb-12 max-w-[46rem]">
            <h2 className="title mb-4 !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Planning for the worst case</h2>
            <p className="lede">
              Good privacy plans for bad days. Here is how ours holds up.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                threat: 'What if your servers are hacked?',
                answer: 'We do not store screenshots or browsing content. The database contains encrypted alert metadata (category, severity, timestamp, and a short system-generated summary) and account information (name, email, bcrypt-hashed password). A breach would expose that metadata, not your screen content.',
              },
              {
                threat: 'What if data is intercepted in transit?',
                answer: 'The app, the server, and Apple push talk over HTTPS. What can leave the phone is event metadata, a heartbeat, and the current UTC offset in minutes when a streak loads. That offset is used for the response and is not saved. Screenshots and screen text stay on the phone.',
              },
              {
                threat: 'What if a partner is malicious?',
                answer: 'Partners may see category, severity, timestamp, and a short system-generated summary. They do not see raw content, screenshots, OCR text, or browsing history. A malicious partner cannot share your screen. You can remove a partner instantly at any time.',
              },
              {
                threat: 'What if the app itself is compromised?',
                answer: 'The entire codebase is open source and auditable by anyone. We run pre-commit secret scanning on every contribution. Anyone can read the source and confirm that classification is fully on-device and that what is transmitted is alert metadata (category, severity, timestamp, and a short system-generated summary). Screenshots, OCR text, and raw screen content are not transmitted.',
              },
            ].map((t) => (
              <div key={t.threat} className="rounded-sm p-7 border border-hairline bg-paper-deep">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-6 h-6 rounded-sm bg-wax/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-wax" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <h3 className="font-semibold text-ink leading-snug">{t.threat}</h3>
                </div>
                <p className="text-base text-ink-soft leading-relaxed">{t.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Open source, on purpose */}
      <section className="section">
        <div className="shell">
          <div className="grid items-start gap-12 md:grid-cols-2">
            <div>
              <h2 className="title mb-5 !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Open source, on purpose</h2>
              <p className="text-ink-soft leading-relaxed mb-4">
                The entire Remain Faithful codebase, the iOS app, the Go backend, and this website, is publicly available on GitHub. An app that handles something this personal should be open to inspection.
              </p>
              <p className="text-ink-soft leading-relaxed mb-4">
                Our privacy architecture is written in the code, where anyone can verify it. Anyone can confirm that classification happens entirely on-device and that what is transmitted is alert metadata (including a short system-generated summary). Screenshots, OCR text, and raw screen content are not transmitted.
              </p>
              <p className="text-ink-soft leading-relaxed mb-6">
                Security researchers and privacy advocates are invited to review, test, and report findings. We take responsible disclosure seriously.
              </p>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                View Source on GitHub
              </a>
            </div>
            <div
              className="surface p-7 sm:p-9"
              
            >
              <h3 className="font-semibold text-ink mb-4">Why open source matters for trust</h3>
              <ul className="space-y-3">
                {[
                  'Anyone can verify our privacy claims by reading the code',
                  'Security researchers can find and report vulnerabilities',
                  'The community can audit every update before it ships',
                  'Trust rests on code you can read',
                  'Pre-commit secret scanning prevents credential leaks',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-base text-ink-soft">
                    <svg className="mt-1 flex-shrink-0 text-wax" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Competitor Comparison */}
      <section className="section bg-white">
        <div className="shell">
          <div className="mb-12 max-w-[46rem]">
            <h2 className="title mb-4 !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">
              How we compare
            </h2>
            <p className="lede">
              Privacy dimensions compared across the most common accountability apps.
            </p>
          </div>

          <div className="overflow-x-auto" role="region" aria-label="How we compare" tabIndex={0}>
            <table className="w-full text-base">
              <thead>
                <tr>
                  <th className="text-left pb-4 text-[0.95rem] text-wax font-semibold">Privacy Dimension</th>
                  <th className="text-center pb-4 text-[0.95rem] text-wax font-semibold">Remain Faithful</th>
                  <th className="text-center pb-4 text-[0.95rem] text-ink-soft font-semibold">Provider A</th>
                  <th className="text-center pb-4 text-[0.95rem] text-ink-soft font-semibold">Provider B</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {[
                  ['On-device AI processing', 'Yes', 'No (cloud)', 'No (cloud)'],
                  ['Open source codebase', 'Yes', 'No', 'No'],
                  ['Screenshots stored on server', 'Never', 'Yes', 'Yes'],
                  ['Partners see raw content', 'Never', 'Yes', 'Yes'],
                  ['Cloud dependency for classification', 'Zero, fully on-device', 'Always', 'Always'],
                  ['Cost', '100% Free', 'Paid subscription', 'Paid subscription'],
                  ['Auditable by security researchers', 'Yes', 'No', 'No'],
                ].map(([dim, rf, ce, ea]) => (
                  <tr key={dim} className="hover:bg-paper-deep/50 transition-colors">
                    <td className="py-3.5 text-ink">{dim}</td>
                    <td className="py-3.5 text-center font-medium text-wax">{rf}</td>
                    <td className="py-3.5 text-center font-medium text-ink-soft">{ce}</td>
                    <td className="py-3.5 text-center font-medium text-ink-soft">{ea}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[0.95rem] text-ink-faint mt-6">
            Competitor information based on publicly available documentation. All claims are verifiable via our open-source codebase.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="title mb-4 !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">Questions about privacy?</h2>
          <p className="text-ink-soft mb-8">
            Read the source code, open a GitHub issue, or contact us directly. We are glad to walk you through it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              View on GitHub
            </a>
            <Link
              href="/about#contact"
              className="btn-wax text-base"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function PipelineStep({
  badge,
  badgeColor,
  title,
  desc,
  icon,
}: {
  badge: string
  badgeColor: string
  title: string
  desc: string
  icon: React.ReactNode
}) {
  return (
    <div>
      <div className="w-full rounded-sm border border-hairline bg-paper-deep p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-sm bg-wax/10 border border-wax/25 flex items-center justify-center flex-shrink-0">
            {icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span
                className="text-[0.95rem] font-semibold px-3 py-1 rounded-sm"
                style={{
                  background: badgeColor === '#F0D030' ? 'rgba(240, 208, 48, 0.24)' : 'rgba(18, 33, 76, 0.07)',
                  color: '#12214C',
                }}
              >
                {badge}
              </span>
            </div>
            <h3 className="font-semibold text-ink mb-2">{title}</h3>
            <p className="text-base text-ink-soft leading-relaxed">{desc}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
