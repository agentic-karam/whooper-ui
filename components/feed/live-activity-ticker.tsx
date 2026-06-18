"use client";

import { motion } from "framer-motion";
import { Text } from "frosted-ui";
import { Banknote, Bot, CheckCircle2, FileCheck, Sparkles } from "lucide-react";
import type { LiveFeedItem } from "@/lib/shared";
import { cn } from "@/lib/utils";

type LiveActivityTickerProps = {
  items: LiveFeedItem[];
  className?: string;
};

const eventIcons: Record<string, React.ReactNode> = {
  task_created: (
    <Sparkles className="size-3.5 text-[var(--whop-orange)]" aria-hidden />
  ),
  task_funded: <Banknote className="size-3.5 text-cyan-400" aria-hidden />,
  task_accepted: (
    <CheckCircle2 className="size-3.5 text-emerald-400" aria-hidden />
  ),
  task_submitted: <FileCheck className="size-3.5 text-amber-400" aria-hidden />,
  ai_reviewed: (
    <Bot className="size-3.5 text-[var(--whop-orange)]" aria-hidden />
  ),
  payment_released: (
    <Banknote className="size-3.5 text-green-400" aria-hidden />
  ),
};

const formatTime = (timestamp: string) => {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

export const LiveActivityTicker = ({
  items,
  className,
}: LiveActivityTickerProps) => {
  if (items.length === 0) {
    return (
      <div
        className={cn(
          "flex h-10 w-full items-center justify-center rounded-lg border border-white/5 bg-white/[0.02]",
          className,
        )}
      >
        <Text size="1" color="gray">
          No recent activity
        </Text>
      </div>
    );
  }

  const duplicated = [...items, ...items];

  return (
    <div
      className={cn(
        "relative h-10 w-full overflow-hidden rounded-lg border border-white/5 bg-white/[0.02]",
        className,
      )}
      aria-label="Live activity feed"
      aria-live="polite"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#08080c] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#08080c] to-transparent" />

      <motion.div
        className="flex h-full w-max items-center gap-8 px-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: items.length * 10,
            ease: "linear",
          },
        }}
      >
        {duplicated.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap"
          >
            {eventIcons[item.event_type] ?? (
              <Sparkles className="size-3.5 text-white/40" aria-hidden />
            )}
            <Text size="1" className="text-white/80">
              {item.message}
            </Text>
            <Text size="1" color="gray">
              · {formatTime(item.timestamp)}
            </Text>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
