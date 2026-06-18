import Link from "next/link";
import { cn } from "@/lib/utils";

type CtaButtonsProps = {
  className?: string;
  primaryHref?: string;
  secondaryHref?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
};

export const CtaButtons = ({
  className,
  primaryHref = "/marketplace",
  secondaryHref = "/tasks/new",
  primaryLabel = "Start Earning",
  secondaryLabel = "Post a Task",
}: CtaButtonsProps) => (
  <div className={cn("flex flex-wrap gap-3", className)}>
    <Link
      href={primaryHref}
      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[var(--whop-orange)] px-6 text-sm font-medium text-white shadow-[0_0_24px_rgba(250,70,22,0.25)] transition-colors hover:bg-[var(--whop-orange-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--whop-orange)]"
    >
      {primaryLabel}
    </Link>
    <Link
      href={secondaryHref}
      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#0d0d12]/60 px-6 text-sm font-medium text-[var(--text-primary)] backdrop-blur-xl transition-colors hover:border-[var(--whop-orange)]/30 hover:bg-[#0d0d12]/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--whop-orange)]"
    >
      {secondaryLabel}
    </Link>
  </div>
);
