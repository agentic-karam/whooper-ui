import type { TaskStatus } from "@/lib/shared";

export const APP_NAME = "Whopper";

export const MARKETPLACE_PAGE_SIZE = 10;

export const MARKETPLACE_CARD_MIN_HEIGHT = 220;

export const APP_LOGO_SRC = "/whop-brandmark-orange.svg";

export const TASK_CATEGORIES = [
  "Development",
  "Design",
  "Marketing",
  "Content Writing",
  "Research",
  "Data Analysis",
  "Video & Audio",
  "Community",
  "Other",
] as const;

export type TaskCategory = (typeof TASK_CATEGORIES)[number];

export const CHAINS = [
  {
    id: "base",
    name: "Base",
    chainId: 8453,
    symbol: "ETH",
    explorerUrl: "https://basescan.org",
  },
] as const;

export const ESCROW_WALLET_ADDRESS =
  process.env.NEXT_PUBLIC_ESCROW_WALLET_ADDRESS?.trim() ?? "";

export const isEscrowWalletConfigured = (): boolean =>
  /^0x[a-fA-F0-9]{40}$/.test(ESCROW_WALLET_ADDRESS);

export const STATUS_COLORS: Record<TaskStatus, string> = {
  draft: "bg-zinc-500/20 text-zinc-300 border-zinc-500/30",
  open: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  funded: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  accepted: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  submitted: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  reviewed: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  released: "bg-green-500/20 text-green-300 border-green-500/30",
  disputed: "bg-red-500/20 text-red-300 border-red-500/30",
  cancelled: "bg-zinc-600/20 text-zinc-400 border-zinc-600/30",
};

export const EVENT_LABELS: Record<string, string> = {
  task_created: "New task posted",
  task_funded: "Task funded into escrow",
  task_accepted: "Worker accepted task",
  task_submitted: "Work submitted for review",
  ai_review_completed: "AI review completed",
  payment_released: "Payment released on-chain",
  dispute_opened: "Dispute opened",
  dispute_resolved: "Dispute resolved",
  task_cancelled: "Task cancelled",
  revision_requested: "Revision requested",
};
