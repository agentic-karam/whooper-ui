'use client'

import { usePrivy } from '@privy-io/react-auth'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import {
  aiReviewKeys,
  useAcceptTask,
  useFundTask,
  useOpenDispute,
  useReleasePayment,
  useRequestAIReview,
  useSubmitTask,
  useTask,
  useTaskSubmissions,
} from '@/hooks/use-tasks'
import { createBrowserClient } from '@/lib/supabase/client'
import type { AIReview } from '@/lib/shared'
import { useFundEscrowHighlight } from '@/hooks/use-fund-escrow-highlight'
import { useOptimisticStore } from '@/stores/optimistic-store'
import { useProfileStore } from '@/stores/profile-store'

export const useTaskDetailPage = (taskId: string) => {
  const { authenticated, login } = usePrivy()
  const { activeProfile } = useProfileStore()
  const { isPending } = useOptimisticStore()
  const { data: task, isLoading } = useTask(taskId)
  const { data: submissions = [] } = useTaskSubmissions(taskId, task?.status)

  const acceptTask = useAcceptTask()
  const submitTask = useSubmitTask()
  const fundTask = useFundTask()
  const releasePayment = useReleasePayment()
  const requestAIReview = useRequestAIReview()
  const openDispute = useOpenDispute()

  const [submissionText, setSubmissionText] = useState('')
  const [submissionUrl, setSubmissionUrl] = useState('')
  const [fundTxHash, setFundTxHash] = useState('')
  const [acceptingSubmissionId, setAcceptingSubmissionId] = useState<
    string | null
  >(null)
  const [reviewingSubmissionId, setReviewingSubmissionId] = useState<
    string | null
  >(null)

  const supabase = createBrowserClient()

  const { data: aiReviews = [] } = useQuery({
    queryKey: aiReviewKeys.task(taskId),
    queryFn: async (): Promise<AIReview[]> => {
      const { data, error } = await supabase
        .from('ai_reviews')
        .select('*')
        .eq('task_id', taskId)
        .order('created_at', { ascending: true })

      if (error) throw error
      return (data ?? []) as unknown as AIReview[]
    },
    enabled: Boolean(taskId) && submissions.length > 0,
  })

  const aiReviewsBySubmissionId = Object.fromEntries(
    aiReviews.map((review) => [review.submission_id, review])
  )

  const latestSubmission = submissions.at(-1)

  const isBusiness = Boolean(
    task && activeProfile?.id === task.business_id
  )
  const isWorker = Boolean(
    task && activeProfile?.id === task.assigned_worker_id
  )
  const canAccept = Boolean(
    task &&
      task.status === 'funded' &&
      activeProfile?.role === 'worker' &&
      !task.assigned_worker_id
  )
  const canSubmit = Boolean(
    isWorker &&
      task &&
      (task.status === 'accepted' || task.status === 'submitted')
  )
  const canFund = Boolean(isBusiness && task?.status === 'open')
  const {
    showFundEscrowHighlight,
    dismissFundEscrowHighlight,
    acknowledgeFundEscrowHighlight,
    scrollToFundPanel,
  } = useFundEscrowHighlight({ taskId, isBusiness, canFund })
  const showDisputePanel = Boolean(
    (isBusiness || isWorker) &&
      task?.status === 'disputed' &&
      latestSubmission
  )

  const acceptingSubmission = acceptingSubmissionId
    ? submissions.find((submission) => submission.id === acceptingSubmissionId)
    : null

  const acceptingWorkerWallet =
    acceptingSubmission?.worker?.wallet_address ??
    task?.assigned_worker?.wallet_address ??
    ''

  const acceptingWorkerName =
    acceptingSubmission?.worker?.display_name ??
    task?.assigned_worker?.display_name ??
    'Worker'

  const criteria = Array.isArray(task?.acceptance_criteria)
    ? task.acceptance_criteria
    : []

  const handleAccept = () => {
    if (!authenticated) {
      login()
      return
    }
    acceptTask.mutate(taskId)
  }

  const handleSubmit = () => {
    if (!submissionText && !submissionUrl) {
      toast.error('Provide submission text or URL')
      return
    }

    submitTask.mutate(
      {
        taskId,
        input: {
          submission_text: submissionText,
          submission_url: submissionUrl || undefined,
          attachments: [],
        },
      },
      {
        onSuccess: () => {
          setSubmissionText('')
          setSubmissionUrl('')
        },
      }
    )
  }

  const handleFund = () => {
    if (!fundTxHash) {
      toast.error('Enter escrow transaction hash')
      return
    }
    fundTask.mutate(
      { taskId, input: { escrow_tx_hash: fundTxHash } },
      { onSuccess: () => acknowledgeFundEscrowHighlight() }
    )
  }

  const handleRequestReview = async (submissionId: string) => {
    setReviewingSubmissionId(submissionId)
    try {
      await requestAIReview.mutateAsync({
        taskId,
        input: { submission_id: submissionId },
      })
    } finally {
      setReviewingSubmissionId(null)
    }
  }

  const handleReleasePayment = async (submissionId: string) => {
    await releasePayment.mutateAsync({
      taskId,
      input: { submission_id: submissionId },
    })

    setAcceptingSubmissionId(null)
  }

  const handleOpenDispute = async (input: Parameters<
    typeof openDispute.mutateAsync
  >[0]['input']) => {
    await openDispute.mutateAsync({ taskId, input })
  }

  return {
    taskId,
    task,
    isLoading,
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
  }
}
