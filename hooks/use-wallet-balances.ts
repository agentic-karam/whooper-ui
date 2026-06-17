'use client'

import { useQuery } from '@tanstack/react-query'
import {
  erc20Abi,
  formatEther,
  formatUnits,
  type Address,
} from 'viem'
import {
  getBasePublicClient,
  USDC_CONTRACT_ADDRESS,
  USDC_DECIMALS,
} from '@/lib/chain/base'

export const walletBalanceKeys = {
  all: ['wallet-balances'] as const,
  address: (address: string) => [...walletBalanceKeys.all, address] as const,
}

export type WalletTokenBalance = {
  symbol: string
  name: string
  formatted: string
}

export type WalletBalances = {
  eth: WalletTokenBalance
  usdc: WalletTokenBalance | null
}

const fetchWalletBalances = async (
  address: Address,
): Promise<WalletBalances> => {
  const client = getBasePublicClient()

  const [ethBalance, usdcBalance] = await Promise.all([
    client.getBalance({ address }),
    USDC_CONTRACT_ADDRESS
      ? client.readContract({
          address: USDC_CONTRACT_ADDRESS,
          abi: erc20Abi,
          functionName: 'balanceOf',
          args: [address],
        })
      : Promise.resolve(null),
  ])

  return {
    eth: {
      symbol: 'ETH',
      name: 'Ethereum',
      formatted: formatEther(ethBalance),
    },
    usdc:
      usdcBalance !== null
        ? {
            symbol: 'USDC',
            name: 'USD Coin',
            formatted: formatUnits(usdcBalance, USDC_DECIMALS),
          }
        : null,
  }
}

export const useWalletBalances = (address: string | null | undefined) => {
  return useQuery({
    queryKey: walletBalanceKeys.address(address ?? ''),
    enabled: Boolean(address),
    queryFn: () => fetchWalletBalances(address as Address),
    staleTime: 30_000,
    refetchInterval: 60_000,
  })
}
