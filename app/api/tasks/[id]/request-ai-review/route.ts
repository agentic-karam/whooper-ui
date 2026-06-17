import { NextResponse } from 'next/server'
import { requestAIReviewSchema } from '@/lib/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireProfile } from '@/server/auth'
import { getTaskById } from '@/server/tasks'
import { callAIService } from '@/lib/ai-client'
import { createServerClient } from '@/lib/supabase/server'
import type { AIReviewRow } from '@/lib/supabase/types'

type RouteContext = {
  params: Promise<{ id: string }>
}

type AIReviewResponse = {
  review: AIReviewRow
  analysis: Record<string, unknown>
}

export const POST = async (request: Request, context: RouteContext) => {
  try {
    const profile = await requireProfile(request)
    const { id: taskId } = await context.params
    const body = await parseJsonBody<unknown>(request)
    const input = requestAIReviewSchema.parse(body)

    const task = await getTaskById(taskId)
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    const isBusiness = task.business_id === profile.id
    const isWorker = task.assigned_worker_id === profile.id

    if (!isBusiness && !isWorker) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    if (task.status !== 'submitted') {
      return NextResponse.json(
        { error: 'AI review requires a submitted task' },
        { status: 400 }
      )
    }

    const supabase = createServerClient()

    const { data: submission, error: submissionError } = await supabase
      .from('task_submissions')
      .select('*')
      .eq('id', input.submission_id)
      .eq('task_id', taskId)
      .maybeSingle()

    if (submissionError) {
      return NextResponse.json({ error: submissionError.message }, { status: 500 })
    }

    if (!submission) {
      return NextResponse.json({ error: 'Submission not found' }, { status: 404 })
    }

    if (submission.status !== 'submitted') {
      return NextResponse.json(
        { error: 'This submission has already been reviewed' },
        { status: 400 }
      )
    }

    const result = await callAIService<AIReviewResponse>('/review-submission', {
      task_id: taskId,
      submission_id: submission.id,
    })

    const { data: updatedTask } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', taskId)
      .single()

    return NextResponse.json({
      ...result,
      task: updatedTask,
    })
  } catch (error) {
    return handleApiError(error)
  }
}
