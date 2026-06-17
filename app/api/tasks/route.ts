import { NextResponse } from 'next/server'
import { createTaskSchema } from '@/lib/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireBusinessProfile } from '@/server/auth'
import { createTaskEvent } from '@/server/tasks'
import { createServerClient } from '@/lib/supabase/server'

export const POST = async (request: Request) => {
  try {
    const profile = await requireBusinessProfile(request)
    const body = await parseJsonBody<unknown>(request)
    const input = createTaskSchema.parse(body)
    const supabase = createServerClient()

    const { data: task, error } = await supabase
      .from('tasks')
      .insert({
        business_id: profile.id,
        title: input.title,
        category: input.category,
        description: input.description,
        acceptance_criteria: input.acceptance_criteria,
        payout_amount: input.payout_amount,
        token_symbol: input.token_symbol,
        chain: input.chain,
        status: input.status,
        required_skills: input.required_skills,
        deadline: input.deadline ?? null,
      })
      .select('*')
      .single()

    if (error || !task) {
      return NextResponse.json(
        { error: error?.message ?? 'Failed to create task' },
        { status: 500 }
      )
    }

    await createTaskEvent({
      taskId: task.id,
      actorId: profile.id,
      eventType: 'task_created',
      metadata: { status: task.status, title: task.title },
    })

    return NextResponse.json({ task }, { status: 201 })
  } catch (error) {
    return handleApiError(error)
  }
}
