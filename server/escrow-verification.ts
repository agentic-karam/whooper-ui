import {
  createPublicClient,
  getAddress,
  http,
  parseEventLogs,
  type Hash,
} from 'viem'
import { base } from 'viem/chains'
import { erc20Abi } from 'viem'

const USDC_DECIMALS = 6

export class EscrowVerificationError extends Error {
  status: number

  constructor(message: string, status = 400) {
    super(message)
    this.name = 'EscrowVerificationError'
    this.status = status
  }
}

type VerifyEscrowFundingParams = {
  txHash: string
  expectedAmount: number | string
  tokenSymbol: string
  chain: string
  usdcContractAddress: string
}

type EscrowFundingVerification = {
  from: string | null
  amount: bigint
  blockNumber: bigint
  confirmations: number
}

const getPublicClient = () => {
  const rpcUrl = process.env.BASE_RPC_URL?.trim() || 'https://mainnet.base.org'

  return createPublicClient({
    chain: base,
    transport: http(rpcUrl),
  })
}

const parseUsdcAmount = (amount: number | string): bigint => {
  const normalized = String(amount).trim()
  const [whole, fraction = ''] = normalized.split('.')
  const paddedFraction = fraction.padEnd(USDC_DECIMALS, '0').slice(0, USDC_DECIMALS)

  return BigInt(`${whole}${paddedFraction}`)
}

export const verifyEscrowFundingTx = async ({
  txHash,
  expectedAmount,
  tokenSymbol,
  chain,
  usdcContractAddress,
}: VerifyEscrowFundingParams): Promise<EscrowFundingVerification> => {
  if (chain !== 'base') {
    throw new EscrowVerificationError(`Unsupported chain: ${chain}`)
  }

  if (tokenSymbol !== 'USDC') {
    throw new EscrowVerificationError(`Unsupported token: ${tokenSymbol}`)
  }

  let normalizedUsdcAddress: string

  try {
    normalizedUsdcAddress = getAddress(usdcContractAddress)
  } catch {
    throw new EscrowVerificationError(
      'USDC contract address is invalid on the server',
      503,
    )
  }

  const client = getPublicClient()
  const hash = txHash as Hash

  let receipt

  try {
    receipt = await client.getTransactionReceipt({ hash })
  } catch {
    throw new EscrowVerificationError(
      'Transaction not found on Base. It may still be pending — wait for confirmation and try again.',
    )
  }

  if (receipt.status !== 'success') {
    throw new EscrowVerificationError('Transaction failed on-chain')
  }

  const latestBlock = await client.getBlockNumber()
  const confirmations = latestBlock - receipt.blockNumber + BigInt(1)
  const minConfirmations = BigInt(process.env.ESCROW_MIN_CONFIRMATIONS ?? '1')

  if (confirmations < minConfirmations) {
    throw new EscrowVerificationError(
      `Transaction needs at least ${minConfirmations} confirmation(s). Currently has ${confirmations}. Try again shortly.`,
    )
  }

  const expectedAmountRaw = parseUsdcAmount(expectedAmount)

  const transferLogs = parseEventLogs({
    abi: erc20Abi,
    logs: receipt.logs,
    eventName: 'Transfer',
  })

  const usdcTransferLogs = transferLogs.filter((log) => {
    if (getAddress(log.address) !== normalizedUsdcAddress) {
      return false
    }

    return log.args.value !== undefined
  })

  const totalUsdcAmount = usdcTransferLogs.reduce(
    (sum, log) => sum + (log.args.value ?? BigInt(0)),
    BigInt(0),
  )

  if (totalUsdcAmount < expectedAmountRaw) {
    throw new EscrowVerificationError(
      `Transaction must include at least ${expectedAmount} USDC`,
    )
  }

  const primaryTransfer = usdcTransferLogs[0]

  return {
    from: primaryTransfer?.args.from
      ? getAddress(primaryTransfer.args.from)
      : null,
    amount: totalUsdcAmount,
    blockNumber: receipt.blockNumber,
    confirmations: Number(confirmations),
  }
}
