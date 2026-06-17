'use client'

import { Card, Skeleton } from 'frosted-ui'
import { cn } from '@/lib/utils'

type SkeletonCardProps = {
  className?: string
  lines?: number
}

export const SkeletonCard = ({ className, lines = 3 }: SkeletonCardProps) => {
  return (
    <Card variant="surface" size="3" className={cn('h-full border border-white/5 bg-white/[0.03]', className)}>
      <div className="flex flex-col gap-4 p-1">
        <div className="flex items-start justify-between gap-3">
          <Skeleton.Rect className="h-5 w-2/3 rounded-md" />
          <Skeleton.Rect className="h-6 w-16 rounded-full" />
        </div>
        <Skeleton.Rect className="h-4 w-full rounded-md" />
        {Array.from({ length: lines - 1 }).map((_, i) => (
          <Skeleton.Rect key={i} className="h-4 w-4/5 rounded-md" />
        ))}
        <div className="flex gap-2 pt-2">
          <Skeleton.Rect className="h-6 w-14 rounded-full" />
          <Skeleton.Rect className="h-6 w-14 rounded-full" />
          <Skeleton.Rect className="h-6 w-14 rounded-full" />
        </div>
      </div>
    </Card>
  )
}
