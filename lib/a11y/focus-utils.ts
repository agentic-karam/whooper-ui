export type PageLandmark = {
  id: string
  label: string
  role: string
}

export type PageHeading = {
  id: string
  text: string
  level: number
}

const ensureElementId = (element: Element, prefix: string, index: number): string => {
  if (element.id) return element.id

  const generatedId = `${prefix}-${index}`
  element.id = generatedId
  return generatedId
}

export const getPageLandmarks = (): PageLandmark[] => {
  if (typeof document === 'undefined') return []

  const landmarks: PageLandmark[] = []
  const selectors = [
    { selector: 'header, [role="banner"]', role: 'banner', label: 'Header' },
    { selector: 'nav, [role="navigation"]', role: 'navigation', label: 'Navigation' },
    { selector: 'main, [role="main"]', role: 'main', label: 'Main content' },
    { selector: 'footer, [role="contentinfo"]', role: 'contentinfo', label: 'Footer' },
    { selector: '[role="search"]', role: 'search', label: 'Search' },
    { selector: '[role="complementary"]', role: 'complementary', label: 'Complementary' },
  ]

  selectors.forEach(({ selector, role, label }) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      const ariaLabel = element.getAttribute('aria-label')
      const id = ensureElementId(element, `a11y-landmark-${role}`, index)
      landmarks.push({
        id,
        role,
        label: ariaLabel ?? (index > 0 ? `${label} ${index + 1}` : label),
      })
    })
  })

  return landmarks
}

export const getPageHeadings = (): PageHeading[] => {
  if (typeof document === 'undefined') return []

  return Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(
    (element, index) => {
      const level = Number.parseInt(element.tagName.charAt(1), 10)
      const id = ensureElementId(element, 'a11y-heading', index)
      return {
        id,
        level,
        text: element.textContent?.trim() ?? `Heading level ${level}`,
      }
    },
  )
}

export const focusElementById = (id: string): boolean => {
  const element = document.getElementById(id)
  if (!element) return false

  if (!element.hasAttribute('tabindex')) {
    element.setAttribute('tabindex', '-1')
  }

  element.focus({ preventScroll: false })
  element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return true
}

export const getFocusableElements = (container: Document | HTMLElement = document): HTMLElement[] => {
  const root = container instanceof Document ? container.body : container
  if (!root) return []

  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
    '[contenteditable="true"]',
  ].join(', ')

  return Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  )
}

export const focusNextInteractive = (): boolean => {
  const focusable = getFocusableElements()
  if (focusable.length === 0) return false

  const currentIndex = focusable.indexOf(document.activeElement as HTMLElement)
  const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % focusable.length
  focusable[nextIndex]?.focus()
  return true
}

export const focusPreviousInteractive = (): boolean => {
  const focusable = getFocusableElements()
  if (focusable.length === 0) return false

  const currentIndex = focusable.indexOf(document.activeElement as HTMLElement)
  const prevIndex =
    currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1
  focusable[prevIndex]?.focus()
  return true
}
