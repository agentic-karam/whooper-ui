"use client";

import { Button, Heading, Text } from "frosted-ui";
import {
  Briefcase,
  Building2,
  ChartColumn,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

type SignInVariant = "worker" | "business" | "createTask";

type ConnectWalletPromptProps = {
  onConnect: () => void;
  variant?: SignInVariant;
  className?: string;
};

type SignInRequiredProps = {
  onConnect: () => void;
  variant?: SignInVariant;
};

const variantConfig = {
  worker: {
    badge: "Make Some Money!!",
    icon: Briefcase,
    title: "Sign in to your dashboard",
    description:
      "Connect your wallet to track tasks, earnings, and your trust score.",
    features: [
      { icon: Zap, label: "Accept paid tasks from the marketplace" },
      { icon: ChartColumn, label: "Track active work and available earnings" },
      { icon: ShieldCheck, label: "Build your on-chain reputation" },
    ],
    stats: ["Active Tasks", "Available Earnings", "Completed", "Total Earned"],
  },
  business: {
    badge: "Business Dashboard",
    icon: Building2,
    title: "Sign in to your dashboard",
    description: `Connect your wallet to post tasks, manage escrow, and review work on ${APP_NAME}.`,
    features: [
      { icon: Sparkles, label: "Create AI-assisted tasks in minutes" },
      { icon: ShieldCheck, label: "Fund escrow with crypto payments" },
      { icon: ChartColumn, label: "Monitor submissions and analytics" },
    ],
    stats: ["Posted Tasks", "In Escrow", "Pending Review", "Total Spent"],
  },
  createTask: {
    badge: "Task Builder",
    icon: Sparkles,
    title: "Connect to post tasks",
    description: `Sign in with your wallet to create and fund tasks on ${APP_NAME}.`,
    features: [
      { icon: Sparkles, label: "AI-assisted builder with payout suggestions" },
      { icon: ShieldCheck, label: "Fund escrow with crypto when you publish" },
      { icon: ChartColumn, label: "Review submissions and release payment" },
    ],
    stats: ["Draft Tasks", "In Escrow", "Pending Review", "Total Spent"],
  },
} as const;

export const ConnectWalletPrompt = ({
  onConnect,
  variant = "worker",
  className,
}: ConnectWalletPromptProps) => {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <GlassPanel
      className={cn("mx-auto w-full max-w-lg", className)}
      padding="md"
    >
      <div className="flex w-full flex-col items-center gap-6 px-2 py-4 text-center sm:px-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
          <Icon className="size-3.5 text-[var(--whop-orange)]" aria-hidden />
          <Text
            size="1"
            className="uppercase tracking-widest text-[var(--text-muted)]"
          >
            {config.badge}
          </Text>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Heading size="6" className="gradient-text tracking-tight">
            {config.title}
          </Heading>
          <Text size="2" className="max-w-sm text-[var(--text-secondary)]">
            {config.description}
          </Text>
        </div>

        <Button
          variant="solid"
          color="blue"
          size="3"
          onClick={onConnect}
          className={cn(
            "relative z-10 h-12 min-w-[240px] shrink-0 cursor-pointer gap-2.5 px-8 text-base font-semibold",
            "shadow-[0_0_32px_rgba(59,130,246,0.35)]",
            "hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]",
          )}
          aria-label="Connect wallet to sign in"
        >
          <Wallet className="size-5" aria-hidden />
          Connect Wallet
        </Button>

        <ul className="grid w-full gap-2 border-t border-white/6 pt-6">
          {config.features.map(({ icon: FeatureIcon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] px-3 py-2.5"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-white/8 bg-white/[0.04]">
                <FeatureIcon className="size-3 text-orange-500" aria-hidden />
              </span>
              <Text size="1" className="text-left text-[var(--text-secondary)]">
                {label}
              </Text>
            </li>
          ))}
        </ul>
      </div>
    </GlassPanel>
  );
};

export const SignInRequired = ({
  onConnect,
  variant = "worker",
}: SignInRequiredProps) => {
  const config = variantConfig[variant];

  return (
    <div className="relative isolate flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-20 z-0 mx-auto max-w-5xl opacity-[0.14] blur-sm sm:inset-x-8"
      >
        <div className="mb-6 h-8 w-48 rounded-lg bg-white/10" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {config.stats.map((label) => (
            <div
              key={label}
              className="rounded-2xl border border-white/8 bg-white/[0.03] p-6"
            >
              <div className="mb-3 h-8 w-16 rounded-md bg-white/10" />
              <div className="h-3 w-24 rounded bg-white/8" />
              <span className="sr-only">{label}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 h-32 rounded-2xl border border-white/8 bg-white/[0.02]" />
      </div>

      <ConnectWalletPrompt
        onConnect={onConnect}
        variant={variant}
        className="relative z-10"
      />
    </div>
  );
};
