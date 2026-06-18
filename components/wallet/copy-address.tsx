"use client";

import { Button, Text } from "frosted-ui";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cn, getBaseScanAddressUrl, truncateAddress } from "@/lib/utils";

type CopyAddressProps = {
  address: string;
  label?: string;
  className?: string;
};

export const CopyAddress = ({
  address,
  label,
  className,
}: CopyAddressProps) => {
  const [copied, setCopied] = useState(false);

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
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <Text size="1" className="text-[var(--text-muted)]">
          {label}
        </Text>
      )}
      <div className="flex items-center gap-2 rounded-lg border border-white/6 bg-white/[0.03] p-3">
        <a
          href={getBaseScanAddressUrl(address)}
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-0 flex-1 truncate font-mono text-sm text-cyan-400 hover:text-cyan-300"
          aria-label="View escrow wallet on BaseScan"
        >
          {truncateAddress(address, 6)}
        </a>
        <Button
          type="button"
          variant="soft"
          size="1"
          onClick={handleCopy}
          aria-label="Copy address to clipboard"
        >
          {copied ? (
            <Check className="size-3.5" aria-hidden />
          ) : (
            <Copy className="size-3.5" aria-hidden />
          )}
        </Button>
      </div>
    </div>
  );
};
