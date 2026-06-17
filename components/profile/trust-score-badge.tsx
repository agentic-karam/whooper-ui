'use client'

import { Badge } from 'frosted-ui'
import { Shield } from 'lucide-react'
import { getTrustScoreColor } from '@/lib/utils'
import { cn } from '@/lib/utils'

type TrustScoreBadgeProps = {
  score: number
  showLabel?: boolean
  size?: '1' | '2'
  className?: string
}

export const TrustScoreBadge = ({
  score,
  showLabel = true,
  size = '2',
  className,
}: TrustScoreBadgeProps) => {
  const color = getTrustScoreColor(score)
  const rounded = Math.round(score)

  const label =
    rounded >= 80 ? 'Excellent' :
    rounded >= 60 ? 'Good' :
    rounded >= 40 ? 'Fair' :
    'Low'

  return (
    <Badge
      variant="soft"
      color={color}
      size={size}
      className={cn('gap-1.5 tabular-nums', className)}
      aria-label={`Trust score ${rounded} out of 100, ${label}`}
    >
      <Shield className="size-3.5" aria-hidden />
      {showLabel && <span className="font-medium">{label}</span>}
      <span className="font-bold">{rounded}</span>
    </Badge>
  )
}
