'use client'

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import type {
  AIReview,
  CreateTaskInput,
  DisputeInput,
  FundTaskInput,
  MarketplaceFilters,
  ReleasePaymentInput,
  RequestAIReviewInput,
  SubmitTaskInput,
  Task,
  TaskStatus,
  TaskSubmission,
} from '@/lib/shared'
import { MARKETPLACE_PAGE_SIZE } from '@/lib/constants'
import { useAuthFetch } from '@/hooks/use-auth-fetch'
import { createBrowserClient } from '@/lib/supabase/client'
import { useOptimisticStore } from '@/stores/optimistic-store'
import { useProfileStore } from '@/stores/profile-store'

export const taskKeys = {
  all: ['tasks'] as const,
  lists: () => [...taskKeys.all, 'list'] as const,
  list: (filters: MarketplaceFilters) => [...taskKeys.lists(), filters] as const,
  infinite: (filters: MarketplaceFilters) =>
    [...taskKeys.list(filters), 'infinite'] as const,
  details: () => [...taskKeys.all, 'detail'] as const,
  detail: (id: string) => [...taskKeys.details(), id] as const,
}

export const submissionKeys = {
  all: ['submissions'] as const,
  detail: (taskId: string) => [...submissionKeys.all, taskId] as const,
}

export const aiReviewKeys = {
  all: ['ai-reviews'] as const,
  task: (taskId: string) => [...aiReviewKeys.all, taskId] as const,
}

const SUBMISSION_VISIBLE_STATUSES: TaskStatus[] = [
  'submitted',
  'reviewed',
  'released',
  'disputed',
]

const MARKETPLACE_STATUSES: TaskStatus[] = [
  'open',
  'funded',
  'accepted',
  'submitted',
  'reviewed',
  'released',
  'disputed',
]

const TASK_SELECT =
  '*, business:profiles!tasks_business_id_fkey(*), assigned_worker:profiles!tasks_assigned_worker_id_fkey(*)'

const TASK_SELECT_WITH_VERIFIED_BUSINESS =
  '*, business:profiles!tasks_business_id_fkey!inner(*), assigned_worker:profiles!tasks_assigned_worker_id_fkey(*)'

const needsVerificationJoin = (
  level: MarketplaceFilters['verificationLevel']
) => level === 'verified' || level === 'top'

const getTaskSelect = (filters: MarketplaceFilters) =>
  needsVerificationJoin(filters.verificationLevel)
    ? TASK_SELECT_WITH_VERIFIED_BUSINESS
    : TASK_SELECT

const buildMarketplaceTasksQuery = (
  filters: MarketplaceFilters,
  options?: { from?: number; to?: number }
) => {
  const supabase = createBrowserClient()
  const select = getTaskSelect(filters)

  let query = supabase
    .from('tasks')
    .select(select)
    .in('status', MARKETPLACE_STATUSES)

  if (filters.category) {
    query = query.eq('category', filters.category)
  }
  if (filters.minPayout !== undefined) {
    query = query.gte('payout_amount', filters.minPayout)
  }
  if (filters.maxPayout !== undefined) {
    query = query.lte('payout_amount', filters.maxPayout)
  }
  if (filters.skill) {
    query = query.contains('required_skills', [filters.skill])
  }

  if (filters.verificationLevel === 'verified') {
    query = query.gte('business.trust_score', 60)
  } else if (filters.verificationLevel === 'top') {
    query = query.gte('business.trust_score', 80)
  }

  switch (filters.sortBy) {
    case 'payout':
      query = query.order('payout_amount', { ascending: false })
      break
    case 'deadline':
      query = query.order('deadline', { ascending: true, nullsFirst: false })
      break
    default:
      query = query.order('created_at', { ascending: false })
  }

  if (options?.from !== undefined && options?.to !== undefined) {
    query = query.range(options.from, options.to)
  }

  return query
}

const fetchTasks = async (filters: MarketplaceFilters): Promise<Task[]> => {
  const { data, error } = await buildMarketplaceTasksQuery(filters)
  if (error) throw error
  return (data ?? []) as unknown as Task[]
}

type TasksPage = {
  tasks: Task[]
  nextPage: number | undefined
}

const fetchTasksPage = async (
  filters: MarketplaceFilters,
  pageParam: number
): Promise<TasksPage> => {
  const from = pageParam * MARKETPLACE_PAGE_SIZE
  const to = from + MARKETPLACE_PAGE_SIZE - 1

  const { data, error } = await buildMarketplaceTasksQuery(filters, { from, to })
  if (error) throw error

  const tasks = (data ?? []) as unknown as Task[]

  return {
    tasks,
    nextPage:
      tasks.length === MARKETPLACE_PAGE_SIZE ? pageParam + 1 : undefined,
  }
}

const fetchTask = async (id: string): Promise<Task> => {
  const supabase = createBrowserClient()
  const { data, error } = await supabase
    .from('tasks')
    .select(
      '*, business:profiles!tasks_business_id_fkey(*), assigned_worker:profiles!tasks_assigned_worker_id_fkey(*)'
    )
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Task
}

export const useTasks = (filters: MarketplaceFilters = {}) => {
  return useQuery({
    queryKey: taskKeys.list(filters),
    queryFn: () => fetchTasks(filters),
  })
}

export const useInfiniteTasks = (filters: MarketplaceFilters = {}) => {
  return useInfiniteQuery({
    queryKey: taskKeys.infinite(filters),
    queryFn: ({ pageParam }) => fetchTasksPage(filters, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    placeholderData: keepPreviousData,
  })
}

export const useTask = (id: string | undefined) => {
  return useQuery({
    queryKey: taskKeys.detail(id ?? ''),
    enabled: Boolean(id),
    queryFn: () => fetchTask(id!),
  })
}

const fetchTaskSubmissions = async (
  taskId: string
): Promise<TaskSubmission[]> => {
  const response = await fetch(`/api/tasks/${taskId}/submissions`)

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error ?? 'Failed to load submissions')
  }

  const json = (await response.json()) as { submissions: TaskSubmission[] }
  return json.submissions ?? []
}

export const useTaskSubmissions = (
  taskId: string | undefined,
  taskStatus: TaskStatus | undefined
) => {
  const shouldFetch = Boolean(
    taskId &&
      taskStatus &&
      SUBMISSION_VISIBLE_STATUSES.includes(taskStatus)
  )

  return useQuery({
    queryKey: submissionKeys.detail(taskId ?? ''),
    enabled: shouldFetch,
    queryFn: () => fetchTaskSubmissions(taskId!),
  })
}

/** @deprecated Use useTaskSubmissions */
export const useTaskSubmission = useTaskSubmissions

export const useCreateTask = () => {
  const authFetch = useAuthFetch()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: CreateTaskInput) => {
      const response = await authFetch('/api/tasks', {
        method: 'POST',
        body: JSON.stringify(input),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error ?? 'Failed to create task')
      }

      const json = (await response.json()) as { task: Task }
      return json.task
    },
    onSuccess: (task) => {
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      toast.success('Task created')
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })
}

export const useAcceptTask = () => {
  const authFetch = useAuthFetch()
  const queryClient = useQueryClient()
  const activeProfile = useProfileStore((state) => state.activeProfile)
  const addPending = useOptimisticStore((state) => state.addPending)
  const removePending = useOptimisticStore((state) => state.removePending)

  return useMutation({
    mutationFn: async (taskId: string) => {
      const response = await authFetch(`/api/tasks/${taskId}/accept`, {
        method: 'POST',
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error ?? 'Failed to accept task')
      }

      const json = (await response.json()) as { task: Task }
      return json.task
    },
    onMutate: async (taskId) => {
      addPending(taskId, 'accept')
      await queryClient.cancelQueries({ queryKey: taskKeys.detail(taskId) })

      const previous = queryClient.getQueryData<Task>(taskKeys.detail(taskId))

      if (previous && activeProfile) {
        queryClient.setQueryData<Task>(taskKeys.detail(taskId), {
          ...previous,
          status: 'accepted',
          assigned_worker_id: activeProfile.id,
          assigned_worker: activeProfile,
        })
      }

      return { previous, taskId }
    },
    onError: (error: Error, taskId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(taskKeys.detail(taskId), context.previous)
      }
      toast.error(error.message)
    },
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toast.success('Task accepted')
    },
    onSettled: (_data, _error, taskId) => {
      removePending(taskId, 'accept')
    },
  })
}

export const useFundTask = () => {
  const authFetch = useAuthFetch()
  const queryClient = useQueryClient()
  const addPending = useOptimisticStore((state) => state.addPending)
  const removePending = useOptimisticStore((state) => state.removePending)

  return useMutation({
    mutationFn: async ({
      taskId,
      input,
    }: {
      taskId: string
      input: FundTaskInput
    }) => {
      const response = await authFetch(`/api/tasks/${taskId}/fund`, {
        method: 'POST',
        body: JSON.stringify(input),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error ?? 'Failed to fund task')
      }

      const json = (await response.json()) as { task: Task }
      return json.task
    },
    onMutate: async ({ taskId, input }) => {
      addPending(taskId, 'fund')
      await queryClient.cancelQueries({ queryKey: taskKeys.detail(taskId) })

      const previous = queryClient.getQueryData<Task>(taskKeys.detail(taskId))

      if (previous) {
        queryClient.setQueryData<Task>(taskKeys.detail(taskId), {
          ...previous,
          status: 'funded',
          escrow_tx_hash: input.escrow_tx_hash,
        })
      }

      return { previous, taskId }
    },
    onError: (error: Error, { taskId }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(taskKeys.detail(taskId), context.previous)
      }
      toast.error(error.message)
    },
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      toast.success('Task funded')
    },
    onSettled: (_data, _error, { taskId }) => {
      removePending(taskId, 'fund')
    },
  })
}

export const useSubmitTask = () => {
  const authFetch = useAuthFetch()
  const queryClient = useQueryClient()
  const addPending = useOptimisticStore((state) => state.addPending)
  const removePending = useOptimisticStore((state) => state.removePending)

  return useMutation({
    mutationFn: async ({
      taskId,
      input,
    }: {
      taskId: string
      input: SubmitTaskInput
    }) => {
      const response = await authFetch(`/api/tasks/${taskId}/submit`, {
        method: 'POST',
        body: JSON.stringify(input),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error ?? 'Failed to submit work')
      }

      const json = (await response.json()) as { task: Task }
      return json.task
    },
    onMutate: async ({ taskId }) => {
      addPending(taskId, 'submit')
      await queryClient.cancelQueries({ queryKey: taskKeys.detail(taskId) })

      const previous = queryClient.getQueryData<Task>(taskKeys.detail(taskId))

      if (previous) {
        queryClient.setQueryData<Task>(taskKeys.detail(taskId), {
          ...previous,
          status: 'submitted',
        })
      }

      return { previous, taskId }
    },
    onError: (error: Error, { taskId }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(taskKeys.detail(taskId), context.previous)
      }
      toast.error(error.message)
    },
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      queryClient.invalidateQueries({ queryKey: submissionKeys.detail(task.id) })
      toast.success('Work submitted')
    },
    onSettled: (_data, _error, { taskId }) => {
      removePending(taskId, 'submit')
    },
  })
}

export const useReleasePayment = () => {
  const authFetch = useAuthFetch()
  const queryClient = useQueryClient()
  const addPending = useOptimisticStore((state) => state.addPending)
  const removePending = useOptimisticStore((state) => state.removePending)

  return useMutation({
    mutationFn: async ({
      taskId,
      input,
    }: {
      taskId: string
      input: ReleasePaymentInput
    }) => {
      const response = await authFetch(`/api/tasks/${taskId}/release-payment`, {
        method: 'POST',
        body: JSON.stringify(input),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error ?? 'Failed to release payment')
      }

      const json = (await response.json()) as { task: Task }
      return json.task
    },
    onMutate: async ({ taskId }) => {
      addPending(taskId, 'release')
      await queryClient.cancelQueries({ queryKey: taskKeys.detail(taskId) })

      const previous = queryClient.getQueryData<Task>(taskKeys.detail(taskId))

      if (previous) {
        queryClient.setQueryData<Task>(taskKeys.detail(taskId), {
          ...previous,
          status: 'released',
        })
      }

      return { previous, taskId }
    },
    onError: (error: Error, { taskId }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(taskKeys.detail(taskId), context.previous)
      }
      toast.error(error.message)
    },
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() })
      queryClient.invalidateQueries({ queryKey: submissionKeys.detail(task.id) })
      queryClient.invalidateQueries({ queryKey: aiReviewKeys.task(task.id) })
      toast.success('Payment marked as paid')
    },
    onSettled: (_data, _error, { taskId }) => {
      removePending(taskId, 'release')
    },
  })
}

export const useRequestAIReview = () => {
  const authFetch = useAuthFetch()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      taskId,
      input,
    }: {
      taskId: string
      input: RequestAIReviewInput
    }) => {
      const response = await authFetch(`/api/tasks/${taskId}/request-ai-review`, {
        method: 'POST',
        body: JSON.stringify(input),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error ?? 'Failed to request AI review')
      }

      return (await response.json()) as {
        task: Task
        review: AIReview
      }
    },
    onSuccess: ({ task }) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      queryClient.invalidateQueries({ queryKey: submissionKeys.detail(task.id) })
      queryClient.invalidateQueries({ queryKey: aiReviewKeys.task(task.id) })
      toast.success('AI review completed')
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })
}

export const useOpenDispute = () => {
  const authFetch = useAuthFetch()
  const queryClient = useQueryClient()
  const addPending = useOptimisticStore((state) => state.addPending)
  const removePending = useOptimisticStore((state) => state.removePending)

  return useMutation({
    mutationFn: async ({
      taskId,
      input,
    }: {
      taskId: string
      input: DisputeInput
    }) => {
      const response = await authFetch(`/api/tasks/${taskId}/dispute`, {
        method: 'POST',
        body: JSON.stringify(input),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error ?? 'Failed to open dispute')
      }

      const json = (await response.json()) as { task: Task }
      return json.task
    },
    onMutate: async ({ taskId }) => {
      addPending(taskId, 'dispute')
      await queryClient.cancelQueries({ queryKey: taskKeys.detail(taskId) })

      const previous = queryClient.getQueryData<Task>(taskKeys.detail(taskId))

      if (previous) {
        queryClient.setQueryData<Task>(taskKeys.detail(taskId), {
          ...previous,
          status: 'disputed',
        })
      }

      return { previous, taskId }
    },
    onError: (error: Error, { taskId }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(taskKeys.detail(taskId), context.previous)
      }
      toast.error(error.message)
    },
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
      toast.success('Dispute opened')
    },
    onSettled: (_data, _error, { taskId }) => {
      removePending(taskId, 'dispute')
    },
  })
}
