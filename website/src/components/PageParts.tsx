import type { ReactNode } from 'react'
import AppStoreLink from './AppStoreLink'

export function SectionHead({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-10 max-w-[46rem] sm:mb-12">
      <h2 className="title !text-[clamp(1.9rem,1.4rem+2vw,2.9rem)]">{title}</h2>
      {children && <p className="lede mt-5 max-w-[56ch]">{children}</p>}
    </div>
  )
}

export function CheckList({ items, className = '' }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`grid gap-3.5 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-ink">
          <svg className="mt-[0.28em] shrink-0 text-wax" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** A real sequence: numbered rows separated by hairlines. */
export function StepRows({ steps }: { steps: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="border-b border-hairline">
      {steps.map((step, i) => (
        <li key={step.title} className="grid gap-x-8 gap-y-2 border-t border-hairline py-7 sm:grid-cols-[3.5rem_minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <span className="font-serif text-[2.1rem] font-semibold leading-none tracking-[-0.03em] text-wax" aria-hidden="true">{i + 1}</span>
          <h3 className="heading !text-[1.4rem]">{step.title}</h3>
          <p className="max-w-[60ch] leading-relaxed">{step.body}</p>
        </li>
      ))}
    </ol>
  )
}

export function CovenantCard({ title = 'From the group covenant', lines }: { title?: string; lines: string[] }) {
  return (
    <div className="surface p-7 sm:p-10">
      <h3 className="heading">{title}</h3>
      <ul className="mt-5">
        {lines.map((line) => (
          <li key={line} className="border-t border-hairline py-4 font-serif text-[1.15rem] leading-snug text-ink">{line}</li>
        ))}
      </ul>
    </div>
  )
}

export function ClosingCta({ title, children, action }: { title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return (
    <section className="night sky-close">
      <div className="shell flex flex-col items-center py-24 text-center sm:py-32">
        <h2 className="title max-w-[18ch]">{title}</h2>
        {children && <p className="lede mt-5 max-w-[46ch]">{children}</p>}
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <AppStoreLink />
          {action}
        </div>
      </div>
    </section>
  )
}
