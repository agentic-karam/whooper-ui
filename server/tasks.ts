import { createServerClient } from '@/lib/supabase/server'
import type { Json, TaskRow, TaskStatus, TaskEventRow } from '@/lib/supabase/types'

export const createTaskEvent = async (params: {
  taskId: string
  actorId?: string | null
  eventType: string
  metadata?: Record<string, unknown>
}): Promise<TaskEventRow> => {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from('task_events')
    .insert({
      task_id: params.taskId,
      actor_id: params.actorId ?? null,
      event_type: params.eventType,
      metadata: (params.metadata ?? {}) as Json,
    })
    .select('*')
    .single()

  if (error || !data) {
    throw new Error(error?.message ?? 'Failed to create task event')
  }

  return data
}

export const updateTaskStatus = async (
  taskId: string,
  status: TaskStatus,
  extraFields?: Record<string, unknown>
): Promise<void> => {
  const supabase = createServerClient()

  const { error } = await supabase
    .from('tasks')
    .update({
      status,
      ...extraFields,
      updated_at: new Date().toISOString(),
    })
    .eq('id', taskId)

  if (error) {
    throw new Error(error.message)
  }
}

export const getTaskById = async (taskId: string): Promise<TaskRow | null> => {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', taskId)
    .maybeSingle()

  if (error) {
    throw new Error(error.message)
  }

  return data
}
