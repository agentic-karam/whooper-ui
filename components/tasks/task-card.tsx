"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Avatar, Badge, Card, Heading, Text } from "frosted-ui";
import { Clock, Heart, ShieldCheck, Star } from "lucide-react";
import type { Task } from "@/lib/shared";
import { StatusPill } from "@/components/ui/status-pill";
import { formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { MARKETPLACE_PAGE_SIZE } from "@/lib/constants";
import { useTaskFavoritesStore } from "@/stores/task-favorites-store";

type TaskCardProps = {
  task: Task;
  className?: string;
  animationIndex?: number;
};

export const TaskCard = ({
  task,
  className,
  animationIndex = 0,
}: TaskCardProps) => {
  const isFavorite = useTaskFavoritesStore(
    (state) => state.favorites[task.id] ?? false,
  );
  const toggleFavorite = useTaskFavoritesStore((state) => state.toggleFavorite);
  const businessName = task.business?.display_name ?? "Verified Business";
  const trustScore = task.business?.trust_score ?? 50;

  const prefersReducedMotion = useReducedMotion();
  const handleFavoriteClick = () => {
    toggleFavorite(task.id);
  };

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.008 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.998, y: -1 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      className={cn("group relative h-full w-full min-w-0", className)}
    >
      <Card
        variant="surface"
        size="2"
        className="relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[8px]! border border-white/5 bg-[#0f0f12] p-0 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.72),0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-[border-color,background-color,box-shadow] duration-300 ease-out after:!opacity-0 group-hover:border-white/10 group-hover:bg-[#141418] group-hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.78),0_0_0_1px_rgba(255,255,255,0.06)]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,rgba(255,255,255,0.04),transparent_68%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/[0.03] via-transparent to-black/20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
            padding: "1px",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        <motion.div
          className="relative flex h-full w-full min-w-0 flex-col p-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.3,
            delay: (animationIndex % MARKETPLACE_PAGE_SIZE) * 0.02,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          <button
            type="button"
            onClick={handleFavoriteClick}
            className={cn(
              "absolute right-3 top-3 z-10 cursor-pointer rounded-md p-1.5 transition-colors",
              isFavorite
                ? "text-rose-400 hover:text-rose-300"
                : "text-white/25 group-hover:text-white/45 hover:bg-white/5 hover:text-rose-400",
            )}
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
            aria-pressed={isFavorite}
          >
            <Heart
              className={cn("size-3.5", isFavorite && "fill-current")}
              aria-hidden
            />
          </button>

          <Link
            href={`/tasks/${task.id}`}
            className="flex h-full min-w-0 flex-1 flex-col cursor-pointer gap-1 pr-7"
            aria-label={`View task: ${task.title}`}
          >
            <div className="flex min-w-0 flex-wrap items-start gap-x-3 gap-y-2">
              <div className="min-w-0 flex-1 basis-[calc(100%-5rem)] sm:basis-auto">
                <Heading
                  size="3"
                  className="line-clamp-2 leading-snug text-white"
                >
                  {task.title}
                </Heading>
                <Text
                  size="1"
                  className="mt-1 truncate text-[11px] font-medium uppercase tracking-wider text-white/40"
                >
                  {task.category}
                </Text>
              </div>
              <div className="shrink-0 pt-0.5">
                <StatusPill status={task.status} />
              </div>
            </div>

            <Text
              size="2"
              color="gray"
              className="mt-3 line-clamp-2 min-h-10 leading-relaxed text-white/55"
            >
              {task.description || "\u00A0"}
            </Text>

            <div className="mt-3 flex min-h-7 flex-wrap content-start gap-1.5">
              {task.required_skills.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="soft" color="gray" size="1">
                  {skill}
                </Badge>
              ))}
              {task.required_skills.length > 3 && (
                <Badge variant="soft" color="gray" size="1">
                  +{task.required_skills.length - 3}
                </Badge>
              )}
            </div>

            <div className="mt-auto flex min-w-0 flex-col gap-3 border-t border-white/8 pt-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar
                  size="1"
                  fallback={businessName.slice(0, 1).toUpperCase()}
                  src={task.business?.avatar_url ?? undefined}
                  className="shrink-0 ring-1 ring-white/10"
                />
                <div className="min-w-0 flex-1">
                  <Text
                    size="1"
                    weight="medium"
                    className="truncate text-white/75"
                  >
                    {businessName}
                  </Text>
                  <div className="flex flex-wrap items-center gap-1">
                    <ShieldCheck
                      className="size-2.5 shrink-0 text-emerald-400/80"
                      aria-hidden
                    />
                    <Text size="1" className="text-white/40">
                      Trust {Math.round(trustScore)}
                    </Text>
                    <Star
                      className="size-2.5 shrink-0 fill-amber-400/80 text-amber-400/80"
                      aria-hidden
                    />
                  </div>
                </div>
              </div>

              <div className="w-full shrink-0 sm:w-auto">
                <div className="inline-flex w-full flex-row items-center justify-between gap-2 rounded-md bg-white/5 px-2.5 py-1.5 ring-1 ring-white/10 sm:w-auto sm:flex-col sm:items-end">
                  <Text
                    size="2"
                    weight="bold"
                    className="leading-none text-emerald-400 transition-colors duration-300 group-hover:text-emerald-300"
                  >
                    {formatUsd(task.payout_amount, task.token_symbol)}
                  </Text>
                  {task.deadline && (
                    <div className="flex shrink-0 items-center gap-0.5">
                      <Clock className="size-2.5 text-white/35" aria-hidden />
                      <Text size="1" className="text-[10px] text-white/40">
                        {new Date(task.deadline).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        })}
                      </Text>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </Card>
    </motion.article>
  );
};
