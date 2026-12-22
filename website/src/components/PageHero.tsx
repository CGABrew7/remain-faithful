import type { ReactNode } from 'react'
import { Breadcrumbs } from './Breadcrumbs'

type Props = {
  breadcrumbs?: { name: string; url: string }[]
  kicker?: ReactNode
  title: ReactNode
  lede?: ReactNode
  actions?: ReactNode
  /** Sits beside the copy on wide screens. */
  aside?: ReactNode
}

/** The night band that opens every marketing page before it turns to daylight. */
export default function PageHero({ breadcrumbs, kicker, title, lede, actions, aside }: Props) {
  return (
    <header className="night sky-page">
      <div
        className={`shell pb-16 pt-28 sm:pb-20 sm:pt-32 ${
          aside ? 'grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16' : ''
        }`}
      >
        <div>
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          {kicker && <p className="kicker mb-4">{kicker}</p>}
          <h1 className="title max-w-[19ch]">{title}</h1>
          {lede && <p className="lede mt-6 max-w-[56ch]">{lede}</p>}
          {actions && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
        </div>
        {aside && <div>{aside}</div>}
      </div>
    </header>
  )
}
