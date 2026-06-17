'use client'

import { motion } from 'framer-motion'
import { Text } from 'frosted-ui'
import { cn } from '@/lib/utils'

type ScoreRingProps = {
  score: number
  size?: number
  strokeWidth?: number
  label?: string
  className?: string
  invertColors?: boolean
  color?: string
}

const getScoreColor = (score: number, invertColors: boolean) => {
  const value = invertColors ? 100 - score : score
  if (value >= 80) return '#30a46c'
  if (value >= 60) return '#f5a623'
  if (value >= 40) return '#e5484d'
  return '#8b8d98'
}

export const ScoreRing = ({
  score,
  size = 120,
  strokeWidth = 8,
  label,
  className,
  invertColors = false,
  color: colorOverride,
}: ScoreRingProps) => {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const clampedScore = Math.min(100, Math.max(0, score))
  const offset = circumference - (clampedScore / 100) * circumference
  const color = colorOverride ?? getScoreColor(clampedScore, invertColors)

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ? `${label}: ${Math.round(clampedScore)}` : `Score: ${Math.round(clampedScore)}`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Text size="5" weight="bold" className="tabular-nums text-white">
          {Math.round(clampedScore)}
        </Text>
        {label && (
          <Text size="1" color="gray" className="mt-0.5">
            {label}
          </Text>
        )}
      </div>
    </div>
  )
}
