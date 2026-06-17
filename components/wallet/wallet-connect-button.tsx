'use client'

import { usePrivy } from '@privy-io/react-auth'
import { Button } from 'frosted-ui'
import { LogOut, Wallet } from 'lucide-react'
import { truncateAddress } from '@/lib/utils'
import { cn } from '@/lib/utils'

type WalletConnectButtonProps = {
  className?: string
}

export const WalletConnectButton = ({ className }: WalletConnectButtonProps) => {
  const { ready, authenticated, login, logout, user } = usePrivy()

  const walletAddress =
    user?.wallet?.address ??
    user?.linkedAccounts?.find((a) => a.type === 'wallet')?.address ??
    null

  const handleConnect = () => {
    login()
  }

  const handleDisconnect = () => {
    logout()
  }

  if (!ready) {
    return (
      <Button variant="surface" size="2" disabled className={className}>
        <Wallet className="size-4" aria-hidden />
        Loading…
      </Button>
    )
  }

  if (!authenticated || !walletAddress) {
    return (
      <Button
        variant="solid"
        color="blue"
        size="2"
        onClick={handleConnect}
        className={cn('gap-2', className)}
        aria-label="Connect wallet"
      >
        <Wallet className="size-4" aria-hidden />
        Connect Wallet
      </Button>
    )
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Button
        variant="surface"
        size="2"
        className="gap-2 font-mono"
        aria-label={`Connected wallet ${walletAddress}`}
      >
        <Wallet className="size-4 text-cyan-400" aria-hidden />
        {truncateAddress(walletAddress)}
      </Button>
      <Button
        variant="ghost"
        size="2"
        color="gray"
        onClick={handleDisconnect}
        aria-label="Disconnect wallet"
      >
        <LogOut className="size-4" aria-hidden />
      </Button>
    </div>
  )
}
