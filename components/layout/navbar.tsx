'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Badge } from 'frosted-ui'
import { Command, Menu, X } from 'lucide-react'
import type { UserRole } from '@/lib/shared'
import { AppLogo } from '@/components/brand/app-logo'
import { WalletConnectButton } from '@/components/wallet/wallet-connect-button'
import { AccessibilityTrigger } from '@/components/a11y'
import { APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'

type NavbarProps = {
  role?: UserRole | null
  onOpenCommandPalette?: () => void
}

const navLinks = [
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/dashboard', label: 'Dashboard' },
]

export const Navbar = ({ role, onOpenCommandPalette }: NavbarProps) => {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const mobileToggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        mobileToggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const handleMobileToggle = () => {
    setMobileOpen((open) => !open)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#08080c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 md:gap-8">
          <Link href="/" className="group flex items-center" aria-label={`${APP_NAME} home`}>
            <AppLogo wordmarkClassName="text-base font-semibold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent" />
          </Link>

          <nav
            id="site-navigation"
            className="hidden items-center gap-1 md:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive = pathname?.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-white/60 hover:bg-white/5 hover:text-white',
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {role && (
            <Badge
              variant="soft"
              color={role === 'business' ? 'orange' : 'cyan'}
              size="2"
              className="hidden sm:inline-flex capitalize"
            >
              {role}
            </Badge>
          )}

          <AccessibilityTrigger variant="inline" className="hidden sm:inline-flex" />

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/50 transition-colors hover:bg-white/10 hover:text-white/80 sm:flex"
            aria-label="Open command palette"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <Command className="size-3.5" aria-hidden />
            <span>Search</span>
            <kbd className="rounded border border-white/10 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-white/40">
              ⌘K
            </kbd>
          </button>

          <WalletConnectButton />

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={handleMobileToggle}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation-menu"
          className="border-t border-white/5 bg-[#08080c]/95 px-4 py-3 md:hidden"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname?.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-white/60 hover:bg-white/5 hover:text-white',
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-white/5 pt-3">
            <AccessibilityTrigger variant="inline" className="w-full justify-center" />
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenCommandPalette?.()
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Open command palette"
            >
              <Command className="size-4" aria-hidden />
              Search
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
