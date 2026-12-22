'use client'

import { useState } from 'react'
import { donationsEnabled } from '@/lib/donations'
import {
  type DonateAmount,
  type DonateInterval,
  woodfieldDonateUrl,
} from '@/lib/donate-links'

const AMOUNTS: DonateAmount[] = [5, 10, 25, 50]

export default function DonateButton() {
  const [selected, setSelected] = useState<DonateAmount>(10)
  const [recurring, setRecurring] = useState(false)

  const interval: DonateInterval = recurring ? 'monthly' : 'one-time'
  const donateUrl = woodfieldDonateUrl(selected, interval)
  if (!donationsEnabled()) return null

  return (
    <div className="flex flex-col items-stretch sm:items-center gap-6">
      <div className="inline-flex items-center gap-1 self-center rounded-[calc(var(--radius-control)+4px)] bg-ink/[0.07] p-1">
        <button
          type="button"
          aria-pressed={!recurring}
          onClick={() => setRecurring(false)}
          className={`min-h-11 rounded-[var(--radius-control)] px-6 py-2 text-base font-semibold transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.96] ${
            !recurring ? 'bg-wax text-paper' : 'text-ink-soft hover:text-ink'
          }`}
        >
          One-time
        </button>
        <button
          type="button"
          aria-pressed={recurring}
          onClick={() => setRecurring(true)}
          className={`min-h-11 rounded-[var(--radius-control)] px-6 py-2 text-base font-semibold transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.96] ${
            recurring ? 'bg-wax text-paper' : 'text-ink-soft hover:text-ink'
          }`}
        >
          Monthly
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {AMOUNTS.map((amount) => (
          <button
            key={amount}
            type="button"
            aria-pressed={selected === amount}
            onClick={() => setSelected(amount)}
            className={`h-14 min-w-0 sm:min-w-20 rounded-[var(--radius-control)] px-3 font-serif text-xl font-semibold tabular-nums transition-[color,background-color,box-shadow,transform] duration-150 ease-out active:scale-[0.96] ${
              selected === amount
                ? 'bg-wax text-paper'
                : 'text-ink shadow-[inset_0_0_0_1.5px_var(--field-line)] hover:shadow-[inset_0_0_0_1.5px_rgb(var(--c-accent-line))]'
            }`}
          >
            ${amount}
          </button>
        ))}
      </div>

      <a
        href={donateUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-wax w-full self-center px-8 sm:w-auto sm:min-w-64"
      >
        <span className="tabular-nums">Give ${selected}{recurring ? '/mo' : ''}</span>
        <span className="sr-only"> (opens Stripe in a new tab)</span>
      </a>

      <div className="text-center text-[0.95rem] text-ink-soft max-w-md leading-relaxed">
        <p>Donations are voluntary and non-refundable.</p>
        <p className="mt-2">
          Donations are made through Woodfield Foundation, Inc., a 501(c)(3) nonprofit organization, and are tax-deductible to the extent allowed by law. Processed securely via Stripe.
        </p>
      </div>
    </div>
  )
}
