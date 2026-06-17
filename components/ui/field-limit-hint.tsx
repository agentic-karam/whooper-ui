'use client'

import { Text } from 'frosted-ui'
import { cn } from '@/lib/utils'

type FieldLimitHintProps = {
  current: number
  max: number
  unit?: 'words' | 'characters'
  className?: string
}

export const FieldLimitHint = ({
  current,
  max,
  unit = 'characters',
  className,
}: FieldLimitHintProps) => {
  const isOver = current > max

  return (
    <Text
      size="1"
      className={cn(
        'text-right',
        isOver ? 'text-red-400' : 'text-[var(--text-muted)]',
        className
      )}
      aria-live="polite"
    >
      {current.toLocaleString()} / {max.toLocaleString()} {unit}
    </Text>
  )
}
