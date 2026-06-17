'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useAnnouncer } from '@/components/a11y/live-announcer'

const getPageTitle = (): string => {
  if (typeof document === 'undefined') return ''
  return document.title.replace(/\s*[|–-]\s*TaskForge.*$/i, '').trim()
}

export const RouteAnnouncer = () => {
  const pathname = usePathname()
  const { announce } = useAnnouncer()

  useEffect(() => {
    const title = getPageTitle()
    const message = title ? `Navigated to ${title}` : 'Page loaded'
    const timeout = setTimeout(() => announce(message), 100)
    return () => clearTimeout(timeout)
  }, [pathname, announce])

  return null
}
