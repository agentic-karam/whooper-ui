'use client'

import { motion } from 'framer-motion'
import { Heading, Text } from 'frosted-ui'
import {
  Banknote,
  Bot,
  CheckCircle2,
  Circle,
  FileCheck,
  Handshake,
  Sparkles,
} from 'lucide-react'
import type { TaskStatus } from '@/lib/shared'
import { GlassPanel } from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

export type TimelineStep = {
  key: string
  label: string
  shortLabel: string
  icon: React.ReactNode
  statuses: TaskStatus[]
}

const timelineSteps: TimelineStep[] = [
  {
    key: 'created',
    label: 'Created',
    shortLabel: 'Created',
    icon: <Sparkles className="size-4" aria-hidden />,
    statuses: ['draft', 'open'],
  },
  {
    key: 'funded',
    label: 'Funded',
    shortLabel: 'Funded',
    icon: <Banknote className="size-4" aria-hidden />,
    statuses: ['funded'],
  },
  {
    key: 'accepted',
    label: 'Accepted',
    shortLabel: 'Accepted',
    icon: <Handshake className="size-4" aria-hidden />,
    statuses: ['accepted'],
  },
  {
    key: 'submitted',
    label: 'Submitted',
    shortLabel: 'Submitted',
    icon: <FileCheck className="size-4" aria-hidden />,
    statuses: ['submitted'],
  },
  {
    key: 'reviewed',
    label: 'AI Reviewed',
    shortLabel: 'Reviewed',
    icon: <Bot className="size-4" aria-hidden />,
    statuses: ['reviewed'],
  },
  {
    key: 'released',
    label: 'Payment Released',
    shortLabel: 'Released',
    icon: <CheckCircle2 className="size-4" aria-hidden />,
    statuses: ['released'],
  },
]

const statusOrder: TaskStatus[] = [
  'draft',
  'open',
  'funded',
  'accepted',
  'submitted',
  'reviewed',
  'released',
]

type TaskTimelineProps = {
  status: TaskStatus
  className?: string
}

const getStepState = (currentStatus: TaskStatus, step: TimelineStep) => {
  const currentIndex = statusOrder.indexOf(currentStatus)
  const stepIndex = Math.max(
    ...step.statuses.map((s) => statusOrder.indexOf(s)),
  )
  if (currentStatus === 'disputed' || currentStatus === 'cancelled') {
    return stepIndex <= currentIndex ? 'completed' : 'upcoming'
  }
  if (stepIndex < currentIndex) return 'completed'
  if (step.statuses.includes(currentStatus)) return 'active'
  return 'upcoming'
}

const getActiveStepIndex = (status: TaskStatus) => {
  if (status === 'draft' || status === 'open') return 0
  if (status === 'funded') return 1
  if (status === 'accepted') return 2
  if (status === 'submitted') return 3
  if (status === 'reviewed') return 4
  if (status === 'released') return 5
  if (status === 'disputed' || status === 'cancelled') {
    return timelineSteps.findIndex((step) => getStepState(status, step) === 'active')
  }
  return 0
}

export const TaskTimeline = ({ status, className }: TaskTimelineProps) => {
  const activeStepIndex = Math.max(0, getActiveStepIndex(status))
  const progressPercent =
    timelineSteps.length > 1
      ? (activeStepIndex / (timelineSteps.length - 1)) * 100
      : 0

  return (
    <GlassPanel className={cn('p-6 sm:p-8', className)} padding="none">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Heading size="4" className="text-white">
            Task Progress
          </Heading>
          <Text size="2" className="mt-1 text-[var(--text-muted)]">
            Track each milestone from posting to payment release
          </Text>
        </div>
        <Text size="2" className="text-[var(--text-secondary)]">
          Step {activeStepIndex + 1} of {timelineSteps.length}
        </Text>
      </div>

      <div
        className="relative"
        role="list"
        aria-label="Task progress"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute left-[8%] right-[8%] top-4 hidden h-0.5 bg-white/10 md:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-[8%] top-4 hidden h-0.5 bg-emerald-500/50 transition-all duration-500 md:block"
          style={{ width: `calc(84% * ${progressPercent / 100})` }}
        />

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-6 md:gap-x-2 md:gap-y-0">
          {timelineSteps.map((step, index) => {
            const state = getStepState(status, step)

            return (
              <div
                key={step.key}
                role="listitem"
                className="flex flex-col items-center gap-2 text-center"
              >
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.06 }}
                  className={cn(
                    'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                    state === 'completed' &&
                      'border-emerald-500 bg-emerald-500/20 text-emerald-400',
                    state === 'active' &&
                      'border-[var(--whop-orange)] bg-[var(--whop-orange)]/15 text-[var(--whop-orange)] shadow-[0_0_20px_rgba(250,70,22,0.35)]',
                    state === 'upcoming' &&
                      'border-white/12 bg-white/[0.04] text-white/30',
                  )}
                >
                  {state === 'completed' ? (
                    <CheckCircle2 className="size-4" aria-hidden />
                  ) : state === 'active' ? (
                    step.icon
                  ) : (
                    <Circle className="size-3" aria-hidden />
                  )}
                </motion.div>

                <div className="flex min-h-[2.75rem] flex-col items-center justify-start gap-1 px-1">
                  <Text
                    size="1"
                    weight={state === 'active' ? 'medium' : 'regular'}
                    className={cn(
                      'leading-snug',
                      state === 'upcoming'
                        ? 'text-[var(--text-muted)]'
                        : 'text-[var(--text-primary)]',
                    )}
                  >
                    <span className="md:hidden">{step.shortLabel}</span>
                    <span className="hidden md:inline">{step.label}</span>
                  </Text>
                  {state === 'active' && (
                    <span className="rounded-full border border-[var(--whop-orange)]/30 bg-[var(--whop-orange)]/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[var(--whop-orange)]">
                      In progress
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </GlassPanel>
  )
}
