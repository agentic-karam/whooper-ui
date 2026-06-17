'use client'

import { Badge } from 'frosted-ui'
import type { TaskStatus, PaymentStatus, SubmissionStatus } from '@/lib/shared'
import { cn } from '@/lib/utils'

type StatusValue = TaskStatus | PaymentStatus | SubmissionStatus | string

const statusConfig: Record<
  string,
  { label: string, color: 'gray' | 'blue' | 'cyan' | 'green' | 'amber' | 'orange' | 'red' | 'purple' | 'jade' | 'success' | 'warning' | 'danger' | 'info' }
> = {
  draft: { label: 'Draft', color: 'gray' },
  open: { label: 'Open', color: 'blue' },
  funded: { label: 'Funded', color: 'cyan' },
  accepted: { label: 'Accepted', color: 'orange' },
  submitted: { label: 'Submitted', color: 'amber' },
  reviewed: { label: 'Reviewed', color: 'jade' },
  released: { label: 'Released', color: 'success' },
  disputed: { label: 'Disputed', color: 'danger' },
  cancelled: { label: 'Cancelled', color: 'gray' },
  pending_escrow: { label: 'Pending Escrow', color: 'warning' },
  escrowed: { label: 'Escrowed', color: 'cyan' },
  release_pending: { label: 'Release Pending', color: 'amber' },
  failed: { label: 'Failed', color: 'danger' },
  refunded: { label: 'Refunded', color: 'gray' },
  revision_requested: { label: 'Revision', color: 'orange' },
  approved: { label: 'Approved', color: 'success' },
  rejected: { label: 'Rejected', color: 'danger' },
}

type StatusPillProps = {
  status: StatusValue
  className?: string
  size?: '1' | '2'
}

export const StatusPill = ({ status, className, size = '1' }: StatusPillProps) => {
  const config = statusConfig[status] ?? {
    label: status.replace(/_/g, ' '),
    color: 'gray' as const,
  }

  return (
    <Badge
      size={size}
      variant="soft"
      color={config.color}
      className={cn('capitalize', className)}
    >
      {config.label}
    </Badge>
  )
}
