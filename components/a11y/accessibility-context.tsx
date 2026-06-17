'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

export type AccessibilityPreferences = {
  reduceMotion: boolean
  highContrast: boolean
  largeText: boolean
  enhancedFocus: boolean
}

type AccessibilityContextValue = {
  preferences: AccessibilityPreferences
  setPreference: <K extends keyof AccessibilityPreferences>(
    key: K,
    value: AccessibilityPreferences[K],
  ) => void
  togglePreference: (key: keyof AccessibilityPreferences) => void
  toolkitOpen: boolean
  openToolkit: () => void
  closeToolkit: () => void
  toggleToolkit: () => void
}

const STORAGE_KEY = 'taskforge-a11y-preferences'

const defaultPreferences: AccessibilityPreferences = {
  reduceMotion: false,
  highContrast: false,
  largeText: false,
  enhancedFocus: false,
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null)

const loadPreferences = (): AccessibilityPreferences => {
  if (typeof window === 'undefined') return defaultPreferences

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return { ...defaultPreferences, reduceMotion: prefersReducedMotion }
    }
    return { ...defaultPreferences, ...JSON.parse(stored) }
  } catch {
    return defaultPreferences
  }
}

const applyPreferencesToDocument = (preferences: AccessibilityPreferences) => {
  const root = document.documentElement
  root.dataset.a11yReduceMotion = preferences.reduceMotion ? 'true' : 'false'
  root.dataset.a11yHighContrast = preferences.highContrast ? 'true' : 'false'
  root.dataset.a11yLargeText = preferences.largeText ? 'true' : 'false'
  root.dataset.a11yEnhancedFocus = preferences.enhancedFocus ? 'true' : 'false'
}

export const AccessibilityProvider = ({ children }: { children: React.ReactNode }) => {
  const [preferences, setPreferences] = useState<AccessibilityPreferences>(defaultPreferences)
  const [toolkitOpen, setToolkitOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const loaded = loadPreferences()
    setPreferences(loaded)
    applyPreferencesToDocument(loaded)
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    applyPreferencesToDocument(preferences)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
  }, [preferences, hydrated])

  const setPreference = useCallback(
    <K extends keyof AccessibilityPreferences>(key: K, value: AccessibilityPreferences[K]) => {
      setPreferences((prev) => ({ ...prev, [key]: value }))
    },
    [],
  )

  const togglePreference = useCallback((key: keyof AccessibilityPreferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const openToolkit = useCallback(() => setToolkitOpen(true), [])
  const closeToolkit = useCallback(() => setToolkitOpen(false), [])
  const toggleToolkit = useCallback(() => setToolkitOpen((open) => !open), [])

  const value = useMemo(
    () => ({
      preferences,
      setPreference,
      togglePreference,
      toolkitOpen,
      openToolkit,
      closeToolkit,
      toggleToolkit,
    }),
    [
      preferences,
      setPreference,
      togglePreference,
      toolkitOpen,
      openToolkit,
      closeToolkit,
      toggleToolkit,
    ],
  )

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider')
  }
  return context
}

export const useAccessibilityToolkit = () => {
  const { toolkitOpen, openToolkit, closeToolkit, toggleToolkit } = useAccessibility()
  return { open: toolkitOpen, openToolkit, closeToolkit, toggleToolkit }
}
