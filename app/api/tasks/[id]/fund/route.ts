import { NextResponse } from 'next/server'
import { fundTaskSchema } from '@/lib/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireBusinessProfile } from '@/server/auth'
import {
  EscrowVerificationError,
  verifyEscrowFundingTx,
} from '@/server/escrow-verification'
import { createTaskEvent, getTaskById, updateTaskStatus } from '@/server/tasks'
import { createServerClient } from '@/lib/supabase/server'

type RouteContext = {
  params: Promise<{ id: string }>
}

export const POST = async (request: Request, context: RouteContext) => {
  try {
    const profile = await requireBusinessProfile(request)
    const { id: taskId } = await context.params
    const body = await parseJsonBody<unknown>(request)
    const input = fundTaskSchema.parse(body)

    const task = await getTaskById(taskId)
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    if (task.business_id !== profile.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    if (!['draft', 'open'].includes(task.status)) {
      return NextResponse.json(
        { error: `Task cannot be funded from status "${task.status}"` },
        { status: 400 },
      )
    }

    const usdcContractAddress =
      process.env.NEXT_PUBLIC_USDC_CONTRACT_ADDRESS?.trim()

    if (!usdcContractAddress) {
      return NextResponse.json(
        { error: 'USDC contract is not configured on the server' },
        { status: 503 },
      )
    }

    const supabase = createServerClient()

    const { data: existingPayment } = await supabase
      .from('payments')
      .select('id')
      .eq('escrow_tx_hash', input.escrow_tx_hash)
      .maybeSingle()

    if (existingPayment) {
      return NextResponse.json(
        { error: 'This transaction hash has already been used' },
        { status: 400 },
      )
    }

    const { data: existingTask } = await supabase
      .from('tasks')
      .select('id')
      .eq('escrow_tx_hash', input.escrow_tx_hash)
      .neq('id', taskId)
      .maybeSingle()

    if (existingTask) {
      return NextResponse.json(
        { error: 'This transaction hash has already been used for another task' },
        { status: 400 },
      )
    }

    const verification = await verifyEscrowFundingTx({
      txHash: input.escrow_tx_hash,
      expectedAmount: task.payout_amount,
      tokenSymbol: task.token_symbol,
      chain: task.chain,
      usdcContractAddress,
    })

    await updateTaskStatus(taskId, 'funded', {
      escrow_tx_hash: input.escrow_tx_hash,
    })

    const { data: payment, error: paymentError } = await supabase
      .from('payments')
      .insert({
        task_id: taskId,
        business_id: profile.id,
        amount: task.payout_amount,
        token_symbol: task.token_symbol,
        chain: task.chain,
        escrow_tx_hash: input.escrow_tx_hash,
        status: 'escrowed',
      })
      .select('*')
      .single()

    if (paymentError) {
      return NextResponse.json({ error: paymentError.message }, { status: 500 })
    }

    await createTaskEvent({
      taskId,
      actorId: profile.id,
      eventType: 'task_funded',
      metadata: {
        escrow_tx_hash: input.escrow_tx_hash,
        amount: task.payout_amount,
        sender: verification.from,
        confirmations: verification.confirmations,
        block_number: verification.blockNumber.toString(),
      },
    })

    const { data: updatedTask } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', taskId)
      .single()

    return NextResponse.json({ task: updatedTask, payment })
  } catch (error) {
    if (error instanceof EscrowVerificationError) {
      return NextResponse.json({ error: error.message }, { status: error.status })
    }

    return handleApiError(error)
  }
}
