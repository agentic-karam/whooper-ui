'use client'

import {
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
  SubmitTaskInput,
  Task,
  TaskStatus,
} from '@/lib/shared'
import { useAuthFetch } from '@/hooks/use-auth-fetch'
import { createBrowserClient } from '@/lib/supabase/client'
import { useOptimisticStore } from '@/stores/optimistic-store'
import { useProfileStore } from '@/stores/profile-store'

export const taskKeys = {
  all: ['tasks'] as const,
  lists: () => [...taskKeys.all, 'list'] as const,
  list: (filters: MarketplaceFilters) => [...taskKeys.lists(), filters] as const,
  details: () => [...taskKeys.all, 'detail'] as const,
  detail: (id: string) => [...taskKeys.details(), id] as const,
}

const MARKETPLACE_STATUSES: TaskStatus[] = [
  'open',
  'funded',
  'accepted',
  'submitted',
  'reviewed',
  'released',
  'disputed',
]

const applyVerificationFilter = (
  tasks: Task[],
  level: MarketplaceFilters['verificationLevel']
) => {
  if (!level || level === 'all') return tasks

  return tasks.filter((task) => {
    const trustScore = task.business?.trust_score ?? 0
    if (level === 'verified') return trustScore >= 60
    if (level === 'top') return trustScore >= 80
    return true
  })
}

const fetchTasks = async (filters: MarketplaceFilters): Promise<Task[]> => {
  const supabase = createBrowserClient()

  let query = supabase
    .from('tasks')
    .select(
      '*, business:profiles!tasks_business_id_fkey(*), assigned_worker:profiles!tasks_assigned_worker_id_fkey(*)'
    )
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

  const { data, error } = await query
  if (error) throw error

  return applyVerificationFilter((data ?? []) as Task[], filters.verificationLevel)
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

export const useTask = (id: string | undefined) => {
  return useQuery({
    queryKey: taskKeys.detail(id ?? ''),
    enabled: Boolean(id),
    queryFn: () => fetchTask(id!),
  })
}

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
      toast.success('Payment released')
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
    mutationFn: async (taskId: string) => {
      const response = await authFetch(`/api/tasks/${taskId}/request-ai-review`, {
        method: 'POST',
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error ?? 'Failed to request AI review')
      }

      return (await response.json()) as { task: Task; review: AIReview }
    },
    onSuccess: ({ task }) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task)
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
