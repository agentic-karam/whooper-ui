'use client'

import { Heading } from 'frosted-ui'
import { SubmissionThread } from '@/components/tasks/submission-thread'
import { GlassPanel } from '@/components/ui/glass-panel'
import type { AIReview, Task, TaskSubmission } from '@/lib/shared'

type TaskAcceptancePanelProps = {
  task: Task
  criteria: unknown[]
  submissions: TaskSubmission[]
  isBusiness: boolean
  isWorker: boolean
  aiReviewsBySubmissionId: Record<string, AIReview>
  reviewingSubmissionId: string | null
  onRequestReview: (submissionId: string) => void
  onAcceptSubmission: (submissionId: string) => void
}

export const TaskAcceptancePanel = ({
  task,
  criteria,
  submissions,
  isBusiness,
  isWorker,
  aiReviewsBySubmissionId,
  reviewingSubmissionId,
  onRequestReview,
  onAcceptSubmission,
}: TaskAcceptancePanelProps) => {
  return (
    <GlassPanel className="p-6" padding="none">
      <Heading size="4" className="mb-5 pb-3 text-white">
        Acceptance Criteria
      </Heading>

      <section>
        <ul className="flex flex-col gap-2">
          {criteria.map((criterion, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
            >
              <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--whop-orange)]" />
              {typeof criterion === 'string' ? criterion : JSON.stringify(criterion)}
            </li>
          ))}
        </ul>
      </section>

      {submissions.length > 0 && (
        <section className="mt-6 border-t border-white/10 pt-8">
          <Heading size="4" className="pb-3 text-white">
            Submissions
          </Heading>
          <SubmissionThread
            submissions={submissions}
            embedded
            taskStatus={task.status}
            isBusiness={isBusiness}
            isWorker={isWorker}
            aiReviewsBySubmissionId={aiReviewsBySubmissionId}
            reviewingSubmissionId={reviewingSubmissionId}
            onRequestReview={onRequestReview}
            onAcceptSubmission={onAcceptSubmission}
          />
        </section>
      )}
    </GlassPanel>
  )
}
