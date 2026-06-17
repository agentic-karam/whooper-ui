import { NextResponse } from 'next/server'
import { releasePaymentSchema } from '@/lib/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireBusinessProfile } from '@/server/auth'
import { createTaskEvent, getTaskById, updateTaskStatus } from '@/server/tasks'
import { callAIService } from '@/lib/ai-client'
import { createServerClient } from '@/lib/supabase/server'

type RouteContext = {
  params: Promise<{ id: string }>
}

export const POST = async (request: Request, context: RouteContext) => {
  try {
    const profile = await requireBusinessProfile(request)
    const { id: taskId } = await context.params
    const body = await parseJsonBody<unknown>(request)
    const input = releasePaymentSchema.parse(body)

    const task = await getTaskById(taskId)
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    if (task.business_id !== profile.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    if (task.status !== 'reviewed') {
      return NextResponse.json(
        { error: 'Payment can only be released after AI review' },
        { status: 400 }
      )
    }

    if (!task.assigned_worker_id) {
      return NextResponse.json({ error: 'Task has no assigned worker' }, { status: 400 })
    }

    const supabase = createServerClient()

    const { data: payment, error: paymentError } = await supabase
      .from('payments')
      .update({
        status: 'released',
        worker_id: task.assigned_worker_id,
      })
      .eq('task_id', taskId)
      .select('*')
      .single()

    if (paymentError) {
      return NextResponse.json({ error: paymentError.message }, { status: 500 })
    }

    await updateTaskStatus(taskId, 'released')

    const payoutAmount = Number(task.payout_amount)

    const { data: workerProfile } = await supabase
      .from('profiles')
      .select('total_earned')
      .eq('id', task.assigned_worker_id)
      .single()

    if (workerProfile) {
      await supabase
        .from('profiles')
        .update({
          total_earned: Number(workerProfile.total_earned) + payoutAmount,
        })
        .eq('id', task.assigned_worker_id)
    }

    await supabase
      .from('profiles')
      .update({
        total_spent: profile.total_spent + payoutAmount,
      })
      .eq('id', profile.id)

    if (input.submission_id) {
      await supabase
        .from('task_submissions')
        .update({ status: 'approved', updated_at: new Date().toISOString() })
        .eq('id', input.submission_id)
        .eq('task_id', taskId)
    }

    const { data: latestReview } = await supabase
      .from('ai_reviews')
      .select('quality_score')
      .eq('task_id', taskId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (latestReview) {
      await callAIService('/score-worker-skills', {
        profile_id: task.assigned_worker_id,
        task_id: taskId,
        category: task.category,
        quality_score: Number(latestReview.quality_score),
      }).catch(() => undefined)
    }

    await createTaskEvent({
      taskId,
      actorId: profile.id,
      eventType: 'payment_released',
      metadata: {
        amount: payoutAmount,
        worker_id: task.assigned_worker_id,
        submission_id: input.submission_id ?? null,
      },
    })

    const { data: updatedTask } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', taskId)
      .single()

    return NextResponse.json({ task: updatedTask, payment })
  } catch (error) {
    return handleApiError(error)
  }
}
