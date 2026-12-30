'use client'

import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  pending: boolean
  pendingLabel: string
  children: ReactNode
}

/** The submit control becomes a progress bar while the real request is in flight. */
export default function ProgressSubmit({
  pending,
  pendingLabel,
  children,
  className = '',
  disabled,
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      type={rest.type ?? 'submit'}
      disabled={disabled || pending}
      aria-busy={pending}
      className={`btn-wax btn-progress ${pending ? 'is-pending' : ''} ${className}`}
    >
      <span className="btn-progress-fill" aria-hidden="true" />
      <span className="btn-progress-label">{pending ? pendingLabel : children}</span>
    </button>
  )
}
