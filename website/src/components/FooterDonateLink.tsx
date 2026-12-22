'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { donationsEnabled } from '@/lib/donations'

export default function FooterDonateLink() {
  const path = usePathname() || ''
  if (!donationsEnabled()) return null
  if (path.startsWith('/join') || path.startsWith('/app-guide')) return null
  return (
    <Link
      href="/give"
      className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-white"
    >
      Donate
    </Link>
  )
}
