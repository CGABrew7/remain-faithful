'use client'

import { useState } from 'react'
import TabPillGlide from '@/components/TabPillGlide'
import { donationsEnabled } from '@/lib/donations'
import {
  type DonateAmount,
  type DonateInterval,
  woodfieldDonateUrl,
} from '@/lib/donate-links'

const AMOUNTS: DonateAmount[] = [5, 10, 25, 50]

export default function DonateButton({ touchUi = false }: { touchUi?: boolean }) {
  const [selected, setSelected] = useState<DonateAmount>(10)
  const [recurring, setRecurring] = useState(false)
  const [opening, setOpening] = useState(false)

  const interval: DonateInterval = recurring ? 'monthly' : 'one-time'
  const donateUrl = woodfieldDonateUrl(selected, interval)
  if (!donationsEnabled()) return null

  function handleDonateClick() {
    setOpening(true)
    window.setTimeout(() => setOpening(false), 640)
  }

  return (
    <div className="flex flex-col items-stretch sm:items-center gap-6">
      {touchUi ? (
        <>
          <TabPillGlide
            ariaLabel="Gift frequency"
            className="inline-flex items-center gap-1 self-center rounded-[calc(var(--radius-control)+4px)] bg-ink/[0.07] p-1"
            itemClassName="min-h-11 rounded-[var(--radius-control)] px-6 py-2 text-base font-semibold"
            items={[
              {
                key: 'one-time',
                label: 'One-time',
                pressed: !recurring,
                onSelect: () => setRecurring(false),
              },
              {
                key: 'monthly',
                label: 'Monthly',
                pressed: recurring,
                onSelect: () => setRecurring(true),
              },
            ]}
          />
          <TabPillGlide
            ariaLabel="Gift amount"
            className="grid w-full grid-cols-4 gap-2.5"
            itemClassName="tab-pill-outlined h-14 min-w-0 rounded-[var(--radius-control)] px-3 font-serif text-xl font-semibold tabular-nums"
            items={AMOUNTS.map((amount) => ({
              key: String(amount),
              label: `$${amount}`,
              pressed: selected === amount,
              onSelect: () => setSelected(amount),
            }))}
          />
        </>
      ) : (
        <>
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
        </>
      )}

      <a
        href={donateUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-busy={opening}
        onClick={handleDonateClick}
        className={`btn-wax btn-progress w-full self-center px-8 sm:w-auto sm:min-w-64 ${
          opening ? 'is-pending' : ''
        }`}
      >
        <span className="btn-progress-fill" aria-hidden="true" />
        <span className="btn-progress-label tabular-nums">
          {opening ? 'Opening gift page' : <>Give ${selected}{recurring ? '/mo' : ''}</>}
        </span>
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
