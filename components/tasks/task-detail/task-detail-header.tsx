'use client'

import { Heading, Text } from 'frosted-ui'
import { TrustScoreBadge } from '@/components/profile/trust-score-badge'
import { StatusPill } from '@/components/ui/status-pill'
import type { Task } from '@/lib/shared'

type TaskDetailHeaderProps = {
  task: Task
}

export const TaskDetailHeader = ({ task }: TaskDetailHeaderProps) => {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <StatusPill status={task.status} />
          <Text size="2" className="text-[var(--text-muted)]">
            {task.category}
          </Text>
        </div>
        <Heading size="8" className="gradient-text mb-2">
          {task.title}
        </Heading>
        {task.business && (
          <div className="flex flex-wrap items-center gap-2">
            <Text size="2" className="text-[var(--text-secondary)]">
              Posted by {task.business.display_name}
            </Text>
            <TrustScoreBadge
              score={Number(task.business.trust_score)}
              size="1"
            />
          </div>
        )}
      </div>
      <div className="text-right">
        <Text size="6" weight="bold" className="text-emerald-400">
          {task.payout_amount} {task.token_symbol}
        </Text>
        <Text size="1" className="text-[var(--text-muted)]">
          on {task.chain}
        </Text>
      </div>
    </div>
  )
}
