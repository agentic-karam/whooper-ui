import { NextResponse } from 'next/server'
import { disputeSchema } from '@/lib/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireProfile } from '@/server/auth'
import { createTaskEvent, getTaskById, updateTaskStatus } from '@/server/tasks'
import { callAIService } from '@/lib/ai-client'
import { createServerClient } from '@/lib/supabase/server'

type RouteContext = {
  params: Promise<{ id: string }>
}

export const POST = async (request: Request, context: RouteContext) => {
  try {
    const profile = await requireProfile(request)
    const { id: taskId } = await context.params
    const body = await parseJsonBody<unknown>(request)
    const input = disputeSchema.parse(body)

    const task = await getTaskById(taskId)
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    const isBusiness = task.business_id === profile.id
    const isWorker = task.assigned_worker_id === profile.id

    if (!isBusiness && !isWorker) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    if (!['submitted', 'reviewed'].includes(task.status)) {
      return NextResponse.json(
        { error: `Task cannot be disputed from status "${task.status}"` },
        { status: 400 }
      )
    }

    const supabase = createServerClient()

    const { data: submission, error: submissionError } = await supabase
      .from('task_submissions')
      .select('*')
      .eq('task_id', taskId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (submissionError) {
      return NextResponse.json({ error: submissionError.message }, { status: 500 })
    }

    if (!submission) {
      return NextResponse.json({ error: 'Submission not found' }, { status: 404 })
    }

    const { data: dispute, error: disputeError } = await supabase
      .from('disputes')
      .insert({
        task_id: taskId,
        submission_id: submission.id,
        opened_by: profile.id,
        reason: input.reason,
        status: 'open',
      })
      .select('*')
      .single()

    if (disputeError || !dispute) {
      return NextResponse.json(
        { error: disputeError?.message ?? 'Failed to open dispute' },
        { status: 500 }
      )
    }

    await updateTaskStatus(taskId, 'disputed')

    await supabase
      .from('task_submissions')
      .update({ status: 'disputed' })
      .eq('id', submission.id)

    await createTaskEvent({
      taskId,
      actorId: profile.id,
      eventType: 'dispute_opened',
      metadata: { dispute_id: dispute.id, reason: input.reason },
    })

    const summaryResult = await callAIService<{ summary: string }>(
      '/dispute-summary',
      {
        task_id: taskId,
        submission_id: submission.id,
        reason: input.reason,
      }
    ).catch(() => null)

    const { data: updatedDispute } = await supabase
      .from('disputes')
      .select('*')
      .eq('id', dispute.id)
      .single()

    return NextResponse.json({
      dispute: updatedDispute ?? dispute,
      ai_summary: summaryResult?.summary ?? null,
    })
  } catch (error) {
    return handleApiError(error)
  }
}
