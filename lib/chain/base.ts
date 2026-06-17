import { createPublicClient, http, type Address } from 'viem'
import { base } from 'viem/chains'

export const BASE_CHAIN_ID = 8453

export const USDC_CONTRACT_ADDRESS = process.env
  .NEXT_PUBLIC_USDC_CONTRACT_ADDRESS?.trim() as Address | undefined

export const USDC_DECIMALS = 6

export const getBasePublicClient = () =>
  createPublicClient({
    chain: base,
    transport: http('https://mainnet.base.org'),
  })
