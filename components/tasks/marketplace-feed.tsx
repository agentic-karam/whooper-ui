'use client'

import { EmptyState, Heading, Text } from 'frosted-ui'
import { Inbox, RefreshCw } from 'lucide-react'
import type { Task } from '@/lib/shared'
import { TaskCard } from '@/components/tasks/task-card'
import { SkeletonCard } from '@/components/ui/skeleton-card'
import { GlassPanel } from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

type MarketplaceFeedProps = {
  tasks: Task[]
  isLoading?: boolean
  watchlistedIds?: string[]
  onWatchlistToggle?: (taskId: string) => void
  onRefresh?: () => void
  className?: string
}

export const MarketplaceFeed = ({
  tasks,
  isLoading = false,
  watchlistedIds = [],
  onWatchlistToggle,
  onRefresh,
  className,
}: MarketplaceFeedProps) => {
  if (isLoading) {
    return (
      <div className={cn('grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3', className)}>
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} className="h-full" />
        ))}
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <GlassPanel padding="lg" className={className}>
        <EmptyState.Root>
          <EmptyState.Header>
            <EmptyState.Media variant="soft" color="blue">
              <Inbox className="size-8 text-white/60" aria-hidden />
            </EmptyState.Media>
            <EmptyState.Title>No tasks available</EmptyState.Title>
            <EmptyState.Description>
              Check back soon — new tasks are posted regularly.
            </EmptyState.Description>
          </EmptyState.Header>
          {onRefresh && (
            <EmptyState.Actions>
              <button
                type="button"
                onClick={onRefresh}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm text-white transition-colors hover:bg-white/15"
              >
                <RefreshCw className="size-4" aria-hidden />
                Refresh
              </button>
            </EmptyState.Actions>
          )}
        </EmptyState.Root>
      </GlassPanel>
    )
  }

  return (
    <div className={className}>
      <div className="mb-4 flex items-center justify-between">
        <Heading size="4" className="text-white">
          Recent Tasks
        </Heading>
        <Text size="2" color="gray">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </Text>
      </div>
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            className="h-full"
            isWatchlisted={watchlistedIds.includes(task.id)}
            onWatchlistToggle={onWatchlistToggle}
          />
        ))}
      </div>
    </div>
  )
}
