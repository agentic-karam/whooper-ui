'use client'

import { Button, Heading, Text, TextField } from 'frosted-ui'
import { GlassPanel } from '@/components/ui/glass-panel'
import { CopyAddress } from '@/components/wallet/copy-address'
import {
  CHAINS,
  ESCROW_WALLET_ADDRESS,
  isEscrowWalletConfigured,
} from '@/lib/constants'

type FundEscrowPanelProps = {
  amount: string | number
  tokenSymbol: string
  chain: string
  fundTxHash: string
  onFundTxHashChange: (value: string) => void
  onConfirm: () => void
  isPending: boolean
}

export const FundEscrowPanel = ({
  amount,
  tokenSymbol,
  chain,
  fundTxHash,
  onFundTxHashChange,
  onConfirm,
  isPending,
}: FundEscrowPanelProps) => {
  const chainName = CHAINS.find((entry) => entry.id === chain)?.name ?? chain
  const escrowConfigured = isEscrowWalletConfigured()

  return (
    <GlassPanel className="p-6">
      <Heading size="4" className="mb-3">
        Fund Escrow
      </Heading>

      {escrowConfigured ? (
        <>
          <Text size="2" className="mb-4 text-white/50">
            Send {amount} {tokenSymbol} on {chainName} to the escrow wallet
            below, then paste the transaction hash.
          </Text>
          <CopyAddress
            address={ESCROW_WALLET_ADDRESS}
            label="Escrow wallet address"
            className="mb-4"
          />
        </>
      ) : (
        <Text size="2" className="mb-4 text-amber-400/90">
          Escrow wallet is not configured. Add
          NEXT_PUBLIC_ESCROW_WALLET_ADDRESS to apps/web/.env and restart the
          dev server.
        </Text>
      )}

      <Text size="1" className="mb-2 text-[var(--text-muted)]">
        Transaction hash (must be confirmed on Base)
      </Text>
      <TextField.Root className="mb-4">
        <TextField.Input
          placeholder="0x..."
          value={fundTxHash}
          onChange={(e) => onFundTxHashChange(e.target.value)}
          disabled={!escrowConfigured}
          aria-label="Escrow funding transaction hash"
        />
      </TextField.Root>
      <Button
        onClick={onConfirm}
        disabled={isPending || !escrowConfigured}
        className="w-full"
      >
        {isPending ? 'Confirming...' : 'Confirm Funding'}
      </Button>
    </GlassPanel>
  )
}
