import { NextResponse } from 'next/server'
import { handleApiError } from '@/server/api-utils'
import { getTaskById } from '@/server/tasks'
import { createServerClient } from '@/lib/supabase/server'
import type { TaskStatus } from '@/lib/shared'

type RouteContext = {
  params: Promise<{ id: string }>
}

const SUBMISSION_VISIBLE_STATUSES: TaskStatus[] = [
  'submitted',
  'reviewed',
  'released',
  'disputed',
]

export const GET = async (_request: Request, context: RouteContext) => {
  try {
    const { id: taskId } = await context.params

    const task = await getTaskById(taskId)
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    if (!SUBMISSION_VISIBLE_STATUSES.includes(task.status as TaskStatus)) {
      return NextResponse.json({ submissions: [] })
    }

    const supabase = createServerClient()

    const { data: submissions, error } = await supabase
      .from('task_submissions')
      .select('*, worker:profiles!task_submissions_worker_id_fkey(*)')
      .eq('task_id', taskId)
      .order('created_at', { ascending: true })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ submissions: submissions ?? [] })
  } catch (error) {
    return handleApiError(error)
  }
}
