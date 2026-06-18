"use client";

import { useEffect, useState } from "react";
import { Button, Popover, Text } from "frosted-ui";
import { Check, Copy, ExternalLink, RefreshCw, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useWalletBalances } from "@/hooks/use-wallet-balances";
import {
  cn,
  formatTokenAmount,
  getBaseScanAddressUrl,
  truncateAddress,
} from "@/lib/utils";

type WalletPreviewPopoverProps = {
  address: string;
  className?: string;
};

const TokenRow = ({
  symbol,
  name,
  amount,
  isLoading,
}: {
  symbol: string;
  name: string;
  amount: string | undefined;
  isLoading: boolean;
}) => (
  <div className="flex items-center justify-between gap-3 rounded-lg border border-white/6 bg-white/3 px-3 py-2.5">
    <div className="min-w-0">
      <Text size="2" weight="medium" className="text-white">
        {symbol}
      </Text>
      <Text size="1" color="gray" className="truncate">
        {name}
      </Text>
    </div>
    <Text size="2" className="shrink-0 font-mono text-white">
      {isLoading ? "…" : (amount ?? "0")}
    </Text>
  </div>
);

export const WalletPreviewPopover = ({
  address,
  className,
}: WalletPreviewPopoverProps) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { data, isLoading, isFetching, isError, refetch } =
    useWalletBalances(address);

  useEffect(() => {
    if (open) void refetch();
  }, [open, refetch]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      toast.success("Address copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy address");
    }
  };

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger>
        <Button
          variant="surface"
          size="2"
          className={cn("gap-2 font-mono", className)}
          aria-label={`Connected wallet ${address}. Click to view balances.`}
          aria-expanded={open}
        >
          <Wallet className="size-4 text-cyan-400" aria-hidden />
          {truncateAddress(address)}
        </Button>
      </Popover.Trigger>

      <Popover.Content
        side="bottom"
        align="end"
        sideOffset={8}
        className="w-80 p-0"
      >
        <div className="border-b border-white/8 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <Text size="2" weight="medium" className="text-white">
              Wallet
            </Text>
            <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-blue-300">
              Base
            </span>
          </div>
        </div>

        <div className="space-y-3 px-4 py-3">
          <div className="flex items-center gap-2 rounded-lg border border-white/6 bg-white/3 p-2.5">
            <a
              href={getBaseScanAddressUrl(address)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 flex-1 truncate font-mono text-sm text-cyan-400 hover:text-cyan-300"
              aria-label="View wallet on BaseScan"
            >
              {truncateAddress(address, 6)}
            </a>
            <Button
              type="button"
              variant="soft"
              size="1"
              onClick={handleCopy}
              aria-label="Copy wallet address"
            >
              {copied ? (
                <Check className="size-3.5" aria-hidden />
              ) : (
                <Copy className="size-3.5" aria-hidden />
              )}
            </Button>
          </div>

          {isError ? (
            <Text size="1" color="red" className="text-center">
              Could not load balances. Try again.
            </Text>
          ) : (
            <div className="space-y-2">
              <TokenRow
                symbol="USDC"
                name="USD Coin"
                amount={
                  data?.usdc
                    ? `${formatTokenAmount(data.usdc.formatted)} USDC`
                    : undefined
                }
                isLoading={isLoading || isFetching}
              />
              <TokenRow
                symbol="ETH"
                name="Ethereum"
                amount={
                  data?.eth
                    ? `${formatTokenAmount(data.eth.formatted, 6)} ETH`
                    : undefined
                }
                isLoading={isLoading || isFetching}
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-white/8 px-4 py-3">
          <Button
            type="button"
            variant="ghost"
            size="1"
            color="gray"
            className="gap-1.5"
            onClick={() => void refetch()}
            disabled={isFetching}
            aria-label="Refresh wallet balances"
          >
            <RefreshCw
              className={cn("size-3.5", isFetching && "animate-spin")}
              aria-hidden
            />
            Refresh
          </Button>
          <a
            href={getBaseScanAddressUrl(address)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-white/60 transition-colors hover:text-white"
          >
            View on BaseScan
            <ExternalLink className="size-3" aria-hidden />
          </a>
        </div>
      </Popover.Content>
    </Popover.Root>
  );
};
