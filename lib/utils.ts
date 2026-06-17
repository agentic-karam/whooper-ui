import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

export const truncateAddress = (address: string, chars = 4) => {
  if (!address || address.length < chars * 2 + 2) return address
  return `${address.slice(0, chars + 2)}…${address.slice(-chars)}`
}

export const formatUsd = (amount: number, symbol = 'USDC') =>
  `${amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })} ${symbol}`

export const formatTokenAmount = (value: string, maxDecimals = 4): string => {
  const num = Number(value)
  if (!Number.isFinite(num)) return '0'
  return num.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  })
}

export const getBaseScanTxUrl = (hash: string) => `https://basescan.org/tx/${hash}`

export const getBaseScanAddressUrl = (address: string) =>
  `https://basescan.org/address/${address}`

export const getTrustScoreColor = (score: number): 'success' | 'warning' | 'danger' | 'gray' => {
  if (score >= 80) return 'success'
  if (score >= 60) return 'warning'
  if (score >= 40) return 'gray'
  return 'danger'
}
