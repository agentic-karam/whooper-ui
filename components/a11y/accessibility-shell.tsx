'use client'

import {
  AccessibilityToolkit,
  AccessibilityTrigger,
} from '@/components/a11y'

type AccessibilityShellProps = {
  onOpenCommandPalette?: () => void
  showFloatingTrigger?: boolean
}

export const AccessibilityShell = ({
  onOpenCommandPalette,
  showFloatingTrigger = true,
}: AccessibilityShellProps) => (
  <>
    {showFloatingTrigger && <AccessibilityTrigger variant="floating" />}
    <AccessibilityToolkit onOpenCommandPalette={onOpenCommandPalette} />
  </>
)
