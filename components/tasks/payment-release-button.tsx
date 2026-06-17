'use client'

import { useState } from 'react'
import { Button } from 'frosted-ui'
import { Banknote, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type PaymentReleaseButtonProps = {
  onRelease: () => Promise<void>
  disabled?: boolean
  className?: string
}

export const PaymentReleaseButton = ({
  onRelease,
  disabled = false,
  className,
}: PaymentReleaseButtonProps) => {
  const [isPending, setIsPending] = useState(false)
  const [isReleased, setIsReleased] = useState(false)

  const handleRelease = async () => {
    if (isPending || isReleased) return
    setIsPending(true)
    try {
      await onRelease()
      setIsReleased(true)
    } catch {
      setIsPending(false)
    }
  }

  if (isReleased) {
    return (
      <Button
        variant="soft"
        color="success"
        size="3"
        disabled
        className={cn('gap-2', className)}
      >
        <CheckCircle2 className="size-4" aria-hidden />
        Payment Released
      </Button>
    )
  }

  return (
    <Button
      variant="solid"
      color="green"
      size="3"
      loading={isPending}
      disabled={disabled || isPending}
      onClick={handleRelease}
      className={cn('gap-2', className)}
      aria-label="Release payment to worker"
    >
      <Banknote className="size-4" aria-hidden />
      {isPending ? 'Releasing…' : 'Release Payment'}
    </Button>
  )
}
