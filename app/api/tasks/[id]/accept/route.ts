import { NextResponse } from 'next/server'
import { handleApiError } from '@/server/api-utils'
import { requireWorkerProfile } from '@/server/auth'
import { createTaskEvent, getTaskById, updateTaskStatus } from '@/server/tasks'
import { createServerClient } from '@/lib/supabase/server'

type RouteContext = {
  params: Promise<{ id: string }>
}

export const POST = async (request: Request, context: RouteContext) => {
  try {
    const profile = await requireWorkerProfile(request)
    const { id: taskId } = await context.params

    const task = await getTaskById(taskId)
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    if (task.business_id === profile.id) {
      return NextResponse.json(
        { error: 'Cannot accept your own task' },
        { status: 400 }
      )
    }

    if (task.status !== 'funded' && task.status !== 'open') {
      return NextResponse.json(
        { error: `Task cannot be accepted from status "${task.status}"` },
        { status: 400 }
      )
    }

    if (task.assigned_worker_id && task.assigned_worker_id !== profile.id) {
      return NextResponse.json({ error: 'Task already assigned' }, { status: 409 })
    }

    const supabase = createServerClient()

    await updateTaskStatus(taskId, 'accepted', {
      assigned_worker_id: profile.id,
    })

    await supabase
      .from('payments')
      .update({ worker_id: profile.id })
      .eq('task_id', taskId)

    await createTaskEvent({
      taskId,
      actorId: profile.id,
      eventType: 'task_accepted',
      metadata: { worker_id: profile.id },
    })

    const { data: updatedTask } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', taskId)
      .single()

    return NextResponse.json({ task: updatedTask })
  } catch (error) {
    return handleApiError(error)
  }
}
