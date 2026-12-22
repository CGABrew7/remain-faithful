import Link from 'next/link'
import AppStoreLink from './AppStoreLink'
import ShieldMark from './ShieldMark'
import FooterDonateLink from './FooterDonateLink'
import { donationsEnabled } from '@/lib/donations'

const columns = [
  {
    title: 'The app',
    links: [
      { label: 'How it works', href: '/how-it-works' },
      { label: 'App guide', href: '/app-guide' },
      { label: 'Privacy architecture', href: '/privacy-architecture' },
      { label: 'Android updates', href: '/#android-updates' },
    ],
  },
  {
    title: 'For ministries',
    links: [
      { label: 'Partners', href: '/partners' },
      { label: 'Group setup', href: '/partners#group-setup' },
      { label: 'Group setup guide', href: '/group-setup-guide' },
    ],
  },
  {
    title: 'Remain Faithful',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/about#contact' },
      { label: 'Suggest an idea', href: '/feedback' },
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of service', href: '/terms' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="night !bg-[#0A1638]">
      <div className="shell pb-10 pt-16 sm:pt-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center gap-3">
              <ShieldMark size={26} />
              <span className="font-serif text-2xl font-semibold tracking-[-0.02em] text-white">Remain Faithful</span>
            </Link>
            <p className="mt-4 max-w-[34ch] leading-relaxed">
              Free accountability with people you choose. Your screen content stays on your phone.
            </p>
            <AppStoreLink className="btn-wax mt-7" />
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="mb-2 font-sans text-base font-semibold tracking-normal text-white">{col.title}</h2>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {col.title === 'The app' && donationsEnabled() && (
                    <li>
                      <FooterDonateLink />
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[0.95rem] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Woodfield Foundation, Inc., a 501(c)(3) nonprofit organization.</p>
          <a
            href="https://github.com/CGABrew7/remain-faithful"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-white"
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            Source code on GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
