'use client'

import { useId, useState, type ReactNode } from 'react'

export default function FaqAccordion({ faqs }: { faqs: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()
  return (
    <div>
      {faqs.map((faq, i) => (
        <div key={i} className="border-b border-hairline">
          <button
            type="button"
            id={`${baseId}-q-${i}`}
            aria-controls={`${baseId}-a-${i}`}
            className="flex min-h-11 w-full items-center justify-between gap-6 py-6 text-left"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="font-serif text-xl font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[1.35rem]">{faq.q}</span>
            <svg
              width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"
              className={`shrink-0 text-wax transition-transform duration-200 ${open === i ? 'rotate-45' : ''}`}
            >
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
          <div
            id={`${baseId}-a-${i}`}
            role="region"
            aria-labelledby={`${baseId}-q-${i}`}
            className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${open === i ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
          >
            <div className="overflow-hidden">
              <div className="max-w-[62ch] pb-7 leading-relaxed text-ink-soft">{faq.a}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
