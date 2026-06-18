'use client'

import { Button } from 'frosted-ui'
import { EscrowStatusCard } from '@/components/tasks/escrow-status-card'
import { FundEscrowPanel } from '@/components/tasks/fund-escrow-panel'
import type { Task } from '@/lib/shared'

type TaskDetailSidebarProps = {
  task: Task
  canFund: boolean
  canAccept: boolean
  fundTxHash: string
  highlightFundPanel?: boolean
  isFunding: boolean
  isAccepting: boolean
  onFundTxHashChange: (value: string) => void
  onFund: () => void
  onAccept: () => void
}

export const TaskDetailSidebar = ({
  task,
  canFund,
  canAccept,
  fundTxHash,
  highlightFundPanel = false,
  isFunding,
  isAccepting,
  onFundTxHashChange,
  onFund,
  onAccept,
}: TaskDetailSidebarProps) => {
  return (
    <div className="flex flex-col gap-6">
      <EscrowStatusCard
        amount={Number(task.payout_amount)}
        tokenSymbol={task.token_symbol}
        status={
          task.status === 'released'
            ? 'released'
            : task.escrow_tx_hash
              ? 'escrowed'
              : 'pending_escrow'
        }
        escrowTxHash={task.escrow_tx_hash}
      />

      {canFund && (
        <FundEscrowPanel
          amount={task.payout_amount}
          tokenSymbol={task.token_symbol}
          chain={task.chain}
          fundTxHash={fundTxHash}
          highlighted={highlightFundPanel}
          onFundTxHashChange={onFundTxHashChange}
          onConfirm={onFund}
          isPending={isFunding}
        />
      )}

      {canAccept && (
        <Button
          size="3"
          onClick={onAccept}
          disabled={isAccepting}
          className="w-full"
        >
          {isAccepting ? 'Accepting...' : 'Accept Task'}
        </Button>
      )}
    </div>
  )
}
