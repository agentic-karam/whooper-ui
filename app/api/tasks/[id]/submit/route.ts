import { NextResponse } from 'next/server'
import { submitTaskSchema } from '@/lib/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireWorkerProfile } from '@/server/auth'
import { createTaskEvent, getTaskById, updateTaskStatus } from '@/server/tasks'
import { createServerClient } from '@/lib/supabase/server'
import type { Json } from '@/lib/supabase/types'

type RouteContext = {
  params: Promise<{ id: string }>
}

export const POST = async (request: Request, context: RouteContext) => {
  try {
    const profile = await requireWorkerProfile(request)
    const { id: taskId } = await context.params
    const body = await parseJsonBody<unknown>(request)
    const input = submitTaskSchema.parse(body)

    if (!input.submission_text && !input.submission_url) {
      return NextResponse.json(
        { error: 'Either submission_text or submission_url is required' },
        { status: 400 }
      )
    }

    const task = await getTaskById(taskId)
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    if (task.assigned_worker_id !== profile.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    if (!['accepted', 'submitted'].includes(task.status)) {
      return NextResponse.json(
        { error: `Task cannot be submitted from status "${task.status}"` },
        { status: 400 }
      )
    }

    const supabase = createServerClient()

    const { data: submission, error: submissionError } = await supabase
      .from('task_submissions')
      .upsert(
        {
          task_id: taskId,
          worker_id: profile.id,
          submission_text: input.submission_text ?? null,
          submission_url: input.submission_url ?? null,
          attachments: input.attachments as Json,
          status: 'submitted',
        },
        { onConflict: 'task_id' }
      )
      .select('*')
      .single()

    if (submissionError || !submission) {
      return NextResponse.json(
        { error: submissionError?.message ?? 'Failed to save submission' },
        { status: 500 }
      )
    }

    await updateTaskStatus(taskId, 'submitted')

    await createTaskEvent({
      taskId,
      actorId: profile.id,
      eventType: 'task_submitted',
      metadata: { submission_id: submission.id },
    })

    const { data: updatedTask } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', taskId)
      .single()

    return NextResponse.json({ task: updatedTask, submission })
  } catch (error) {
    return handleApiError(error)
  }
}
