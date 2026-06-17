'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type AnimatedCounterProps = {
  value: number
  duration?: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
  size?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
}

const sizeClass: Record<string, string> = {
  '1': 'text-xs',
  '2': 'text-sm',
  '3': 'text-base',
  '4': 'text-lg',
  '5': 'text-xl',
  '6': 'text-2xl',
  '7': 'text-3xl',
  '8': 'text-4xl',
  '9': 'text-5xl',
}

const formatValue = (amount: number, decimals: number) =>
  decimals > 0 ? amount.toFixed(decimals) : String(Math.round(amount))

export const AnimatedCounter = ({
  value,
  duration = 2,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
  size = '5',
}: AnimatedCounterProps) => {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (value === 0) {
      setDisplayValue(0)
      return
    }

    let frameId = 0
    const start = performance.now()
    const durationMs = duration * 1000

    setDisplayValue(0)

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1)
      const next =
        decimals > 0
          ? progress * value
          : Math.floor(progress * value)

      setDisplayValue(progress >= 1 ? value : next)

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [value, duration, decimals])

  return (
    <span
      className={cn('font-bold tabular-nums text-white', sizeClass[size], className)}
      aria-live="polite"
    >
      {prefix}
      {formatValue(displayValue, decimals)}
      {suffix}
    </span>
  )
}
