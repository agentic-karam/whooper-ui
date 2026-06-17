'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Avatar, Badge, Card, Heading, Text } from 'frosted-ui'
import { Clock, Heart, ShieldCheck, Star } from 'lucide-react'
import type { Task } from '@/lib/shared'
import { StatusPill } from '@/components/ui/status-pill'
import { formatUsd } from '@/lib/utils'
import { cn } from '@/lib/utils'

type TaskCardProps = {
  task: Task
  isWatchlisted?: boolean
  onWatchlistToggle?: (taskId: string) => void
  className?: string
}

export const TaskCard = ({
  task,
  isWatchlisted = false,
  onWatchlistToggle,
  className,
}: TaskCardProps) => {
  const [watchlisted, setWatchlisted] = useState(isWatchlisted)
  const businessName = task.business?.display_name ?? 'Verified Business'
  const trustScore = task.business?.trust_score ?? 50

  const handleWatchlistClick = () => {
    setWatchlisted(!watchlisted)
    onWatchlistToggle?.(task.id)
  }

  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={cn('group relative h-full', className)}
    >
      <Card
        variant="surface"
        size="3"
        className="relative flex h-full flex-col overflow-hidden border border-white/5 bg-white/[0.03] transition-shadow group-hover:border-white/10 group-hover:shadow-xl group-hover:shadow-[var(--whop-orange)]/5"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--whop-orange)]/5 via-transparent to-amber-500/5 opacity-0 transition-opacity group-hover:opacity-100"
        />

        <button
          type="button"
          onClick={handleWatchlistClick}
          className={cn(
            'absolute right-3 top-3 z-10 cursor-pointer rounded-lg p-1.5 transition-colors',
            watchlisted
              ? 'text-rose-400 hover:text-rose-300'
              : 'text-white/30 hover:bg-white/5 hover:text-rose-400',
          )}
          aria-label={watchlisted ? 'Remove from watchlist' : 'Add to watchlist'}
          aria-pressed={watchlisted}
        >
          <Heart
            className={cn('size-4', watchlisted && 'fill-current')}
            aria-hidden
          />
        </button>

        <Link
          href={`/tasks/${task.id}`}
          className="flex h-full flex-1 flex-col cursor-pointer pr-10"
          aria-label={`View task: ${task.title}`}
        >
          <div className="relative flex h-full flex-col gap-4 p-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <Heading size="3" className="truncate text-white">
                  {task.title}
                </Heading>
                <Text size="1" color="gray" className="mt-1 truncate">
                  {task.category}
                </Text>
              </div>
              <div className="flex shrink-0 items-center pr-6">
                <StatusPill status={task.status} />
              </div>
            </div>

            <Text
              size="2"
              color="gray"
              className="line-clamp-2 min-h-[2.75rem]"
            >
              {task.description}
            </Text>

            <div className="flex h-7 flex-wrap gap-1.5 overflow-hidden">
              {task.required_skills.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="soft" color="gray" size="1">
                  {skill}
                </Badge>
              ))}
              {task.required_skills.length > 3 && (
                <Badge variant="soft" color="gray" size="1">
                  +{task.required_skills.length - 3}
                </Badge>
              )}
            </div>

            <div className="mt-auto flex items-end justify-between pt-3">
              <div className="flex items-center gap-2">
                <Avatar
                  size="1"
                  fallback={businessName.slice(0, 1).toUpperCase()}
                  src={task.business?.avatar_url ?? undefined}
                />
                <div>
                  <Text size="1" weight="medium" className="text-white/80">
                    {businessName}
                  </Text>
                  <div className="flex items-center gap-1">
                    <ShieldCheck className="size-3 text-emerald-400" aria-hidden />
                    <Text size="1" color="gray">
                      Trust {Math.round(trustScore)}
                    </Text>
                    <Star className="ml-1 size-3 fill-amber-400 text-amber-400" aria-hidden />
                  </div>
                </div>
              </div>

              <div className="min-h-[2.75rem] text-right">
                <Text size="3" weight="bold" className="text-emerald-400">
                  {formatUsd(task.payout_amount, task.token_symbol)}
                </Text>
                {task.deadline && (
                  <div className="mt-0.5 flex items-center justify-end gap-1">
                    <Clock className="size-3 text-white/40" aria-hidden />
                    <Text size="1" color="gray">
                      {new Date(task.deadline).toLocaleDateString()}
                    </Text>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Link>
      </Card>
    </motion.article>
  )
}
