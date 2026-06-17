'use client'

import { createContext, useCallback, useContext, useRef, useState } from 'react'

type LiveAnnouncerContextValue = {
  announce: (message: string, priority?: 'polite' | 'assertive') => void
}

const LiveAnnouncerContext = createContext<LiveAnnouncerContextValue | null>(null)

export const LiveAnnouncerProvider = ({ children }: { children: React.ReactNode }) => {
  const [politeMessage, setPoliteMessage] = useState('')
  const [assertiveMessage, setAssertiveMessage] = useState('')
  const politeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const assertiveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const announce = useCallback((message: string, priority: 'polite' | 'assertive' = 'polite') => {
    if (!message) return

    if (priority === 'assertive') {
      setAssertiveMessage('')
      if (assertiveTimeoutRef.current) clearTimeout(assertiveTimeoutRef.current)
      requestAnimationFrame(() => {
        setAssertiveMessage(message)
        assertiveTimeoutRef.current = setTimeout(() => setAssertiveMessage(''), 3000)
      })
      return
    }

    setPoliteMessage('')
    if (politeTimeoutRef.current) clearTimeout(politeTimeoutRef.current)
    requestAnimationFrame(() => {
      setPoliteMessage(message)
      politeTimeoutRef.current = setTimeout(() => setPoliteMessage(''), 3000)
    })
  }, [])

  return (
    <LiveAnnouncerContext.Provider value={{ announce }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {politeMessage}
      </div>
      <div
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      >
        {assertiveMessage}
      </div>
    </LiveAnnouncerContext.Provider>
  )
}

export const useAnnouncer = () => {
  const context = useContext(LiveAnnouncerContext)
  if (!context) {
    return { announce: () => {} }
  }
  return context
}
