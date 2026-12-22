'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { ANALYTICS_CONSENT_EVENT, ANALYTICS_CONSENT_KEY, readAnalyticsConsent } from '@/lib/analytics-consent'

export default function AnalyticsConsent({ gaId }: { gaId?: string }) {
  const pathname = usePathname()
  const [choice, setChoice] = useState<'unknown' | 'allow' | 'deny'>('unknown')

  useEffect(() => {
    const saved = readAnalyticsConsent(window.localStorage)
    if (saved) setChoice(saved)
  }, [])

  if (!gaId || pathname === '/admin' || pathname.startsWith('/admin/')) return null

  function choose(next: 'allow' | 'deny') {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, next)
    window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT))
    setChoice(next)
  }

  return (
    <>
      {choice === 'allow' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
          <Script id="google-analytics" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}
      {choice === 'unknown' && (
        <div
          role="dialog"
          aria-label="Website analytics"
          className="night fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-[20px] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_24px_48px_-20px_rgba(4,9,26,0.8)]"
        >
          <p className="text-base leading-relaxed text-ink-soft">
            Allow analytics so we can see which pages people open. It stays off until you say yes. The iPhone app does not include analytics.
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <button type="button" className="btn-wax" onClick={() => choose('allow')}>
              Allow analytics
            </button>
            <button type="button" className="btn-ghost" onClick={() => choose('deny')}>
              No thanks
            </button>
          </div>
        </div>
      )}
    </>
  )
}
