import AppStoreLink from '@/components/AppStoreLink'
import { playStoreUrl } from '@/lib/app-links'

export default function StoreLinks() {
  const play = playStoreUrl()
  return (
    <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
      <AppStoreLink />
      {play ? (
        <a href={play} className="btn-ghost">
          Get it on Google Play
        </a>
      ) : null}
    </div>
  )
}
