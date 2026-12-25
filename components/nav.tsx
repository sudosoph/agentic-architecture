'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { SITE_CONFIG } from '@/lib/site-config'

const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Writing' },
  { href: '/courses', label: 'Courses' },
  { href: '/teaching', label: 'Speaking & Teaching' },
]

export function Nav() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (!drawerOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [drawerOpen])

  return (
    <header className="sticky top-0 z-50">
      {/* Keep backdrop-blur on <nav> (not <header>) so fixed mobile drawer spans 100dvh */}
      <nav
        aria-label="Primary navigation"
        className="px-6 sm:px-8 h-15 flex items-center justify-between gap-4 bg-surface/95 backdrop-blur-md border-b border-border"
      >
        <div className="flex items-center shrink-0">
          <Link href="/" className="inline-flex items-center gap-2.5 text-fg group press-scale">
            <svg
              width="24"
              height="24"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="64" height="64" rx="10" fill="#15181E" />
              <rect
                x="3"
                y="3"
                width="58"
                height="58"
                rx="8"
                stroke="#F7F8FA"
                strokeOpacity="0.18"
                strokeWidth="1.5"
              />
              <path
                d="M14 47L25.5 17L37 47"
                stroke="#F7F8FA"
                strokeWidth="4.2"
                strokeLinejoin="miter"
              />
              <path
                d="M27 47L38.5 17L50 47"
                stroke="#106952"
                strokeWidth="4.2"
                strokeLinejoin="miter"
              />
              <line x1="18.5" y1="37" x2="45.5" y2="37" stroke="#F7F8FA" strokeWidth="3.4" />
            </svg>
            <span className="font-display text-[15px] font-semibold tracking-[-0.025em] text-fg">
              {SITE_CONFIG.siteName}
            </span>
          </Link>
        </div>

        {/* Desktop & Tablet Swiss Centered Navigation (Flex layout avoids tablet 12-col collision) */}
        <div className="hidden lg:flex items-center justify-center gap-6">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href || pathname?.startsWith(`${href}/`)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`text-[13px] transition-colors whitespace-nowrap ${
                  active ? 'text-fg font-semibold' : 'text-muted hover:text-fg font-medium'
                }`}
              >
                {label}
              </Link>
            )
          })}
        </div>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center justify-end shrink-0">
          <Button variant="primary" size="sm" href="/work-with-me">
            Advisory &amp; Labs
          </Button>
        </div>

        {/* Mobile & Small-Tablet Hamburger (44x44px hit target) */}
        <div className="flex justify-end lg:hidden">
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted hover:text-fg rounded-md hover:bg-surface-elevated press-scale cursor-pointer"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
          >
            <svg width="20" height="14" viewBox="0 0 20 14" fill="currentColor" aria-hidden="true">
              <rect width="20" height="1.75" rx="0.875" />
              <rect y="6" width="20" height="1.75" rx="0.875" />
              <rect y="12" width="20" height="1.75" rx="0.875" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Full-Viewport Opaque Mobile Drawer */}
      {drawerOpen && (
        <div id="mobile-nav-drawer" className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-surface border-l border-border p-6 shadow-xl flex flex-col">
            <button
              type="button"
              className="self-end inline-flex min-h-11 items-center justify-center px-2 text-muted hover:text-fg mb-4 text-sm font-medium cursor-pointer"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
            >
              Close
            </button>
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map(({ href, label }) => {
                const active = pathname === href || pathname?.startsWith(`${href}/`)
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-md px-3 py-2.5 text-base transition-colors ${
                      active
                        ? 'bg-bg text-accent font-semibold border-l-2 border-accent'
                        : 'font-medium text-fg hover:bg-bg hover:text-accent'
                    }`}
                    onClick={() => setDrawerOpen(false)}
                  >
                    {label}
                  </Link>
                )
              })}
              <div className="pt-4 mt-2 border-t border-border">
                <Button
                  variant="primary"
                  size="md"
                  href="/work-with-me"
                  className="w-full"
                  onClick={() => setDrawerOpen(false)}
                >
                  Advisory &amp; Labs
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
