"use client";

import { useState } from "react";
import { Button, Dialog, Heading, Text, TextField } from "frosted-ui";
import { Banknote, Copy, Check } from "lucide-react";

type AcceptReleasePaymentModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workerName: string;
  workerWalletAddress: string;
  payoutAmount: number | string;
  tokenSymbol: string;
  chain: string;
  onConfirm: () => Promise<void>;
  isPending?: boolean;
};

export const AcceptReleasePaymentModal = ({
  open,
  onOpenChange,
  workerName,
  workerWalletAddress,
  payoutAmount,
  tokenSymbol,
  chain,
  onConfirm,
  isPending = false,
}: AcceptReleasePaymentModalProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopyWallet = async () => {
    try {
      await navigator.clipboard.writeText(workerWalletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleConfirm = async () => {
    try {
      await onConfirm();
      onOpenChange(false);
    } catch {
      // Keep modal open so the business can retry.
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content size="3" className="max-w-lg">
        <Dialog.Title size="5" className="text-white">
          Accept & Pay
        </Dialog.Title>
        <Dialog.Description color="gray" className="mt-1">
          Confirm payment of {payoutAmount} {tokenSymbol} on {chain} to{" "}
          {workerName}. The task will be marked as paid.
        </Dialog.Description>

        <div className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Text size="2" weight="medium" className="text-white/80">
              Worker wallet address
            </Text>
            <div className="flex gap-2">
              <TextField.Root className="flex-1">
                <TextField.Input
                  readOnly
                  value={workerWalletAddress}
                  aria-label="Worker wallet address"
                />
              </TextField.Root>
              <Button
                type="button"
                variant="soft"
                size="2"
                onClick={handleCopyWallet}
                aria-label="Copy wallet address"
                className="shrink-0"
              >
                {copied ? (
                  <Check className="size-4" aria-hidden />
                ) : (
                  <Copy className="size-4" aria-hidden />
                )}
              </Button>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <Text size="1" className="text-[var(--text-muted)]">
                  Amount to pay
                </Text>
                <Heading size="5" className="text-emerald-400">
                  {payoutAmount} {tokenSymbol}
                </Heading>
              </div>
              <Text size="2" className="text-[var(--text-secondary)]">
                on {chain}
              </Text>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button
            type="button"
            variant="soft"
            color="gray"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="solid"
            color="green"
            loading={isPending}
            disabled={isPending}
            onClick={handleConfirm}
            className="gap-2"
          >
            <Banknote className="size-4" aria-hidden />
            Accept and Pay
          </Button>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
};
