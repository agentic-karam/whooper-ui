"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type SkipLinkProps = {
  href?: string;
  className?: string;
};

export const SkipLink = ({
  href = "#main-content",
  className,
}: SkipLinkProps) => (
  <Link
    href={href}
    className={cn(
      "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200]",
      "focus:rounded-lg focus:border focus:border-[var(--whop-orange)]/40",
      "focus:bg-[var(--bg-light)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium",
      "focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--whop-orange)]",
      className,
    )}
  >
    Skip to main content
  </Link>
);
