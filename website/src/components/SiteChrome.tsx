'use client'

import { usePathname } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

/** Account and invitation screens share the app's navy. Everything a visitor reads is set in daylight. */
const NIGHT_ROUTES = ['/invite', '/accept-invite', '/join', '/verify-email', '/reset-password']

function isNight(pathname: string) {
  return pathname === '/' || NIGHT_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`))
}

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/'
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return (
      <main id="main" className="night min-h-screen">
        {children}
      </main>
    )
  }
  return (
    <>
      <Nav />
      <main id="main" className={`min-h-screen ${isNight(pathname) ? 'night' : 'day'}`}>
        {children}
      </main>
      <Footer />
    </>
  )
}
