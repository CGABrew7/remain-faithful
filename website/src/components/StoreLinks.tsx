'use client'

import AppStoreLink from '@/components/AppStoreLink'
import { PLAY_STORE_URL } from '@/lib/app-links'
import { trackEvent } from '@/lib/track'

export default function StoreLinks() {
  return (
    <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
      <AppStoreLink />
      <a
        href={PLAY_STORE_URL}
        className="btn-ghost"
        onClick={() => trackEvent('play_store_click')}
      >
        Get it on Google Play
      </a>
    </div>
  )
}
