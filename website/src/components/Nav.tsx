'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import AppStoreLink from './AppStoreLink'
import ShieldMark from './ShieldMark'

const navLinks = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/app-guide', label: 'App guide' },
  { href: '/partners', label: 'Partners' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/about#contact', label: 'Contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) {
      if (restoreFocus.current) {
        restoreFocus.current = false
        menuButtonRef.current?.focus()
      }
      return
    }
    const timer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>('a')?.focus()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        restoreFocus.current = true
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menuOpen])

  const isCurrent = (href: string) => !href.includes('#') && pathname === href

  function toggleMenu() {
    setMenuOpen((open) => {
      if (open) restoreFocus.current = true
      return !open
    })
  }

  function closeMenu() {
    restoreFocus.current = true
    setMenuOpen(false)
  }

  return (
    <header className="site-nav fixed inset-x-0 top-0 z-50 bg-[#0A1638]/[0.97] text-ink-soft shadow-[0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md">
      <div className="shell flex h-[4.25rem] items-center justify-between gap-3">
        <Link href="/" className="flex min-h-11 items-center gap-2.5">
          <ShieldMark />
          <span className="whitespace-nowrap font-serif text-[1.2rem] font-semibold tracking-[-0.02em] text-white">
            Remain Faithful
          </span>
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center px-3.5 text-base transition-colors duration-200 ${
                isCurrent(link.href) ? 'text-wax' : 'hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <AppStoreLink className="btn-wax !min-h-11 whitespace-nowrap !px-4 !py-2 !text-base">
            Get the app
          </AppStoreLink>
          <button
            ref={menuButtonRef}
            type="button"
            className="relative -mr-2.5 flex h-11 w-11 flex-col items-center justify-center gap-1.5 text-white lg:hidden"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                menuOpen ? 'translate-y-[4px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                menuOpen ? '-translate-y-[4px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu grid lg:hidden ${menuOpen ? 'is-open visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <nav ref={menuRef} className="shell flex flex-col pb-8 pt-2" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={isCurrent(link.href) ? 'page' : undefined}
                className={`flex min-h-[3.5rem] items-center border-b border-white/10 font-serif text-[1.4rem] ${
                  isCurrent(link.href) ? 'text-wax' : 'text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <AppStoreLink className="btn-wax mt-6 w-full" />
          </nav>
        </div>
      </div>
    </header>
  )
}
