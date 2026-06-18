'use client'

import { Card, Skeleton } from 'frosted-ui'
import { cn } from '@/lib/utils'

type SkeletonCardProps = {
  className?: string
  lines?: number
}

export const SkeletonCard = ({ className, lines = 3 }: SkeletonCardProps) => {
  return (
    <Card
      variant="surface"
      size="2"
      className={cn(
        'h-full rounded-lg border border-[rgba(250,70,22,0.14)] bg-[#130e0d] p-0 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.72),0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_0_0_rgba(255,255,255,0.05)]',
        className,
      )}
    >
      <div className="relative flex h-full flex-col gap-3 p-4 sm:p-5">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,rgba(250,70,22,0.08),transparent_68%)]"
        />
        <div className="relative flex items-start justify-between gap-3">
          <div className="flex-1 space-y-2">
            <Skeleton.Rect className="h-4 w-2/3 rounded-md" />
            <Skeleton.Rect className="h-2.5 w-1/3 rounded-md" />
          </div>
          <Skeleton.Rect className="h-5 w-14 shrink-0 rounded-full" />
        </div>
        <Skeleton.Rect className="relative h-3.5 w-full rounded-md" />
        <Skeleton.Rect className="relative h-3.5 w-4/5 rounded-md" />
        {Array.from({ length: Math.max(0, lines - 2) }).map((_, i) => (
          <Skeleton.Rect key={i} className="relative h-3.5 w-3/4 rounded-md" />
        ))}
        <div className="relative flex min-h-7 gap-1.5 pt-1">
          <Skeleton.Rect className="h-5 w-12 rounded-full" />
          <Skeleton.Rect className="h-5 w-12 rounded-full" />
        </div>
        <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-[rgba(250,70,22,0.1)] pt-3.5">
          <div className="flex items-center gap-2.5">
            <Skeleton.Rect className="size-6 rounded-full" />
            <div className="space-y-1.5">
              <Skeleton.Rect className="h-2.5 w-16 rounded-md" />
              <Skeleton.Rect className="h-2.5 w-12 rounded-md" />
            </div>
          </div>
          <Skeleton.Rect className="h-8 w-16 rounded-md" />
        </div>
      </div>
    </Card>
  )
}
