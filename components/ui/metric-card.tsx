"use client";

import type { LucideIcon } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Text } from "frosted-ui";
import { cn } from "@/lib/utils";

type MetricAccent = "orange" | "emerald" | "amber" | "purple" | "default";

type MetricCardProps = {
  label: string;
  value: number;
  icon: LucideIcon;
  prefix?: string;
  suffix?: string;
  accent?: MetricAccent;
  className?: string;
};

const accentStyles: Record<
  MetricAccent,
  { icon: string; ring: string; value: string }
> = {
  orange: {
    icon: "bg-[var(--whop-orange)]/10 text-[var(--whop-orange)]",
    ring: "ring-[var(--whop-orange)]/15",
    value: "text-white",
  },
  emerald: {
    icon: "bg-emerald-500/10 text-emerald-400",
    ring: "ring-emerald-500/15",
    value: "text-emerald-400",
  },
  amber: {
    icon: "bg-amber-500/10 text-amber-400",
    ring: "ring-amber-500/15",
    value: "text-amber-400",
  },
  purple: {
    icon: "bg-[var(--whop-orange)]/10 text-[var(--whop-orange)]",
    ring: "ring-[var(--whop-orange)]/15",
    value: "text-[var(--whop-orange)]",
  },
  default: {
    icon: "bg-white/5 text-white/70",
    ring: "ring-white/10",
    value: "text-white",
  },
};

export const MetricCard = ({
  label,
  value,
  icon: Icon,
  prefix,
  suffix,
  accent = "default",
  className,
}: MetricCardProps) => {
  const styles = accentStyles[accent];

  return (
    <GlassPanel padding="md" className={cn("group", className)}>
      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors",
            styles.icon,
            styles.ring,
            "group-hover:scale-105 transition-transform duration-200",
          )}
        >
          <Icon className="size-[18px]" aria-hidden />
        </div>
      </div>
      <AnimatedCounter
        value={value}
        prefix={prefix}
        suffix={suffix}
        size="7"
        className={cn("mt-4 block tracking-tight", styles.value)}
      />
      <Text size="2" className="mt-1 text-[var(--text-muted)]">
        {label}
      </Text>
    </GlassPanel>
  );
};
