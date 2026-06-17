'use client'

import { Link } from 'frosted-ui'
import { ExternalLink } from 'lucide-react'
import { getBaseScanTxUrl, truncateAddress } from '@/lib/utils'
import { cn } from '@/lib/utils'

type TxLinkProps = {
  hash: string
  className?: string
  showIcon?: boolean
  truncate?: boolean
}

export const TxLink = ({
  hash,
  className,
  showIcon = true,
  truncate = true,
}: TxLinkProps) => {
  const display = truncate ? truncateAddress(hash, 6) : hash

  return (
    <Link
      href={getBaseScanTxUrl(hash)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex cursor-pointer items-center gap-1.5 font-mono text-sm text-cyan-400 hover:text-cyan-300',
        className,
      )}
      aria-label={`View transaction ${hash} on BaseScan`}
    >
      {display}
      {showIcon && <ExternalLink className="size-3.5 shrink-0 opacity-70" aria-hidden />}
    </Link>
  )
}
