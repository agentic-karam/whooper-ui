"use client";

import { Button, Text } from "frosted-ui";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Wallet, X } from "lucide-react";
import { cn } from "@/lib/utils";

type FundEscrowHighlightProps = {
  payoutAmount: string | number;
  tokenSymbol: string;
  onFundClick: () => void;
  onDismiss: () => void;
  className?: string;
};

const pulseTransition = {
  duration: 2.4,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

export const FundEscrowHighlight = ({
  payoutAmount,
  tokenSymbol,
  onFundClick,
  onDismiss,
  className,
}: FundEscrowHighlightProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-xl border border-[var(--whop-orange)]/35",
        "bg-gradient-to-r from-[var(--whop-orange)]/15 via-[#1a1208]/90 to-[#0d0d12]/95",
        "shadow-[0_0_40px_rgba(250,70,22,0.18)]",
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-xl"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                boxShadow: [
                  "0 0 28px rgba(250,70,22,0.16)",
                  "0 0 52px rgba(250,70,22,0.38)",
                  "0 0 28px rgba(250,70,22,0.16)",
                ],
              }
        }
        transition={pulseTransition}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(250,70,22,0.28),transparent_60%)]"
        animate={
          prefersReducedMotion ? undefined : { opacity: [0.45, 1, 0.45] }
        }
        transition={pulseTransition}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--whop-orange)]/18 via-transparent to-amber-500/8"
        animate={
          prefersReducedMotion ? undefined : { opacity: [0.25, 0.65, 0.25] }
        }
        transition={{ ...pulseTransition, duration: 3 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-2/5 -skew-x-12 bg-gradient-to-r from-transparent via-[var(--whop-orange)]/20 to-transparent"
        animate={prefersReducedMotion ? undefined : { left: ["-40%", "140%"] }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 1.4,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-[var(--whop-orange)]/15 blur-2xl"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.35, 0.8, 0.35], scale: [1, 1.2, 1] }
        }
        transition={pulseTransition}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[var(--whop-orange)]/45"
        animate={
          prefersReducedMotion ? undefined : { opacity: [0.35, 0.85, 0.35] }
        }
        transition={pulseTransition}
      />

      <div className="relative flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--whop-orange)]/20 ring-1 ring-[var(--whop-orange)]/30">
            <Wallet className="size-5 text-[var(--whop-orange)]" aria-hidden />
          </div>
          <div className="min-w-0 space-y-1 flex flex-col gap-4">
            <Text size="3" weight="medium" className="text-white">
              Fund the escrow wallet
            </Text>
            <Text size="2" className="text-white/65">
              Your task is live. Send {payoutAmount} {tokenSymbol} to the escrow
              wallet so workers can accept it.
            </Text>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:pl-4">
          <Button
            size="2"
            onClick={onFundClick}
            className="cursor-pointer bg-[var(--whop-orange)] text-white hover:bg-[var(--whop-orange-hover)]"
          >
            <ArrowDown className="mr-2 size-4" aria-hidden />
            Fund escrow
          </Button>
          <button
            type="button"
            onClick={onDismiss}
            className="cursor-pointer rounded-xl p-2 text-white/45 transition-colors hover:bg-white/8 hover:text-white/75"
            aria-label="Dismiss fund escrow reminder"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
