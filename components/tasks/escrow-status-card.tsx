"use client";

import { Badge, Heading, Text } from "frosted-ui";
import { Lock, Shield } from "lucide-react";
import type { PaymentStatus } from "@/lib/shared";
import { GlassPanel } from "@/components/ui/glass-panel";
import { StatusPill } from "@/components/ui/status-pill";
import { TxLink } from "@/components/ui/tx-link";
import { formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";

type EscrowStatusCardProps = {
  amount: number;
  tokenSymbol?: string;
  status: PaymentStatus;
  escrowTxHash?: string | null;
  releaseTxHash?: string | null;
  className?: string;
};

export const EscrowStatusCard = ({
  amount,
  tokenSymbol = "USDC",
  status,
  escrowTxHash,
  releaseTxHash,
  className,
}: EscrowStatusCardProps) => {
  const isEscrowed = status === "escrowed" || status === "release_pending";

  return (
    <GlassPanel
      className={cn(
        "p-6",
        isEscrowed && "ring-1 ring-cyan-500/20",
        !isEscrowed && "ring-1 ring-[var(--whop-orange)]/10",
        className,
      )}
      padding="none"
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-lg",
                isEscrowed ? "bg-cyan-500/10" : "bg-[var(--whop-orange)]/10",
              )}
            >
              {isEscrowed ? (
                <Lock className="size-4 text-cyan-400" aria-hidden />
              ) : (
                <Shield
                  className="size-4 text-[var(--whop-orange)]"
                  aria-hidden
                />
              )}
            </div>
            <div className="min-w-0 space-y-1">
              <Heading size="3" className="text-white">
                Escrow Status
              </Heading>
              <Text size="1" className="text-[var(--text-muted)]">
                On-chain payment protection
              </Text>
            </div>
          </div>
          <StatusPill status={status} className="shrink-0" />
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-white/6 bg-white/[0.03] p-4">
          <Text
            size="1"
            className="block uppercase tracking-wider text-[var(--text-muted)]"
          >
            Amount Locked
          </Text>
          <Text size="6" weight="bold" className="block text-emerald-400">
            {formatUsd(amount, tokenSymbol)}
          </Text>
        </div>

        {escrowTxHash && (
          <div className="flex flex-col gap-1.5">
            <Text size="1" className="text-[var(--text-muted)]">
              Escrow Transaction
            </Text>
            <TxLink hash={escrowTxHash} />
          </div>
        )}

        {releaseTxHash && (
          <div className="flex flex-col gap-1.5">
            <Text size="1" className="text-[var(--text-muted)]">
              Release Transaction
            </Text>
            <TxLink hash={releaseTxHash} />
          </div>
        )}

        {!escrowTxHash && status === "pending_escrow" && (
          <Badge
            variant="soft"
            color="orange"
            size="2"
            className="w-full justify-center px-3 py-2"
          >
            Awaiting escrow funding
          </Badge>
        )}
      </div>
    </GlassPanel>
  );
};
