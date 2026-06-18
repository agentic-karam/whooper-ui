'use client'

import { TaskTimeline } from '@/components/tasks/task-timeline'
import { DisputePanel } from '@/components/tasks/dispute-panel'
import { AcceptReleasePaymentModal } from '@/components/tasks/accept-release-payment-modal'
import { BackButton } from '@/components/ui/back-button'
import { TaskAcceptancePanel } from '@/components/tasks/task-detail/task-acceptance-panel'
import { TaskDescriptionPanel } from '@/components/tasks/task-detail/task-description-panel'
import { TaskDetailHeader } from '@/components/tasks/task-detail/task-detail-header'
import { TaskDetailSidebar } from '@/components/tasks/task-detail/task-detail-sidebar'
import { FundEscrowHighlight } from '@/components/tasks/fund-escrow-highlight'
import { TaskSubmitWorkPanel } from '@/components/tasks/task-detail/task-submit-work-panel'
import type { useTaskDetailPage } from '@/hooks/use-task-detail-page'

type TaskDetailViewProps = ReturnType<typeof useTaskDetailPage>

export const TaskDetailView = ({
  taskId,
  task,
  submissions,
  criteria,
  aiReviewsBySubmissionId,
  latestSubmission,
  isBusiness,
  isWorker,
  canAccept,
  canSubmit,
  canFund,
  showFundEscrowHighlight,
  dismissFundEscrowHighlight,
  scrollToFundPanel,
  showDisputePanel,
  isPending,
  submissionText,
  setSubmissionText,
  submissionUrl,
  setSubmissionUrl,
  fundTxHash,
  setFundTxHash,
  acceptingSubmissionId,
  setAcceptingSubmissionId,
  reviewingSubmissionId,
  acceptingWorkerWallet,
  acceptingWorkerName,
  handleAccept,
  handleSubmit,
  handleFund,
  handleRequestReview,
  handleReleasePayment,
  handleOpenDispute,
  acceptTask,
  submitTask,
  fundTask,
  releasePayment,
}: TaskDetailViewProps) => {
  if (!task) return null

  return (
    <>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <BackButton className="mb-6" />
        <TaskDetailHeader task={task} />

        <TaskTimeline status={task.status} className="mb-8" />

        {showFundEscrowHighlight && (
          <FundEscrowHighlight
            className="mb-6"
            payoutAmount={task.payout_amount}
            tokenSymbol={task.token_symbol}
            onFundClick={scrollToFundPanel}
            onDismiss={dismissFundEscrowHighlight}
          />
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <TaskDescriptionPanel description={task.description} />

            <TaskAcceptancePanel
              task={task}
              criteria={criteria}
              submissions={submissions}
              isBusiness={isBusiness}
              isWorker={isWorker}
              aiReviewsBySubmissionId={aiReviewsBySubmissionId}
              reviewingSubmissionId={reviewingSubmissionId}
              onRequestReview={handleRequestReview}
              onAcceptSubmission={setAcceptingSubmissionId}
            />

            {canSubmit && (
              <TaskSubmitWorkPanel
                hasSubmissions={submissions.length > 0}
                submissionText={submissionText}
                submissionUrl={submissionUrl}
                isSubmitting={isPending(taskId, 'submit') || submitTask.isPending}
                onSubmissionTextChange={setSubmissionText}
                onSubmissionUrlChange={setSubmissionUrl}
                onSubmit={handleSubmit}
              />
            )}

            {showDisputePanel && latestSubmission && (
              <DisputePanel
                taskId={taskId}
                submissionId={latestSubmission.id}
                onSubmit={handleOpenDispute}
              />
            )}
          </div>

          <TaskDetailSidebar
            task={task}
            canFund={canFund}
            canAccept={canAccept}
            fundTxHash={fundTxHash}
            highlightFundPanel={showFundEscrowHighlight}
            isFunding={isPending(taskId, 'fund') || fundTask.isPending}
            isAccepting={isPending(taskId, 'accept') || acceptTask.isPending}
            onFundTxHashChange={setFundTxHash}
            onFund={handleFund}
            onAccept={handleAccept}
          />
        </div>
      </div>

      {acceptingSubmissionId && (
        <AcceptReleasePaymentModal
          open={Boolean(acceptingSubmissionId)}
          onOpenChange={(open) => {
            if (!open) setAcceptingSubmissionId(null)
          }}
          workerName={acceptingWorkerName}
          workerWalletAddress={acceptingWorkerWallet}
          payoutAmount={task.payout_amount}
          tokenSymbol={task.token_symbol}
          chain={task.chain}
          onConfirm={() => handleReleasePayment(acceptingSubmissionId)}
          isPending={isPending(taskId, 'release') || releasePayment.isPending}
        />
      )}
    </>
  )
}
