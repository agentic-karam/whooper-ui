"use client";

import { useCallback } from "react";
import { EmptyState, Heading, Text } from "frosted-ui";
import { Inbox, Loader2, RefreshCw } from "lucide-react";
import type { Task } from "@/lib/shared";
import { TaskCard } from "@/components/tasks/task-card";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { GlassPanel } from "@/components/ui/glass-panel";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { cn } from "@/lib/utils";

type MarketplaceFeedProps = {
  tasks: Task[];
  isLoading?: boolean;
  isFetchingMore?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onRefresh?: () => void;
  emptyActionLabel?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
};

const INITIAL_SKELETON_COUNT = 6;
const LOAD_MORE_SKELETON_COUNT = 3;

export const MarketplaceFeed = ({
  tasks,
  isLoading = false,
  isFetchingMore = false,
  hasMore = false,
  onLoadMore,
  onRefresh,
  emptyActionLabel = "Reset Filters",
  emptyTitle = "No tasks available",
  emptyDescription = "Check back soon — new tasks are posted regularly.",
  className,
}: MarketplaceFeedProps) => {
  const isInitialLoading = isLoading && tasks.length === 0;
  const isEmpty = !isInitialLoading && tasks.length === 0;

  const handleLoadMore = useCallback(() => {
    onLoadMore?.();
  }, [onLoadMore]);

  const sentinelRef = useInfiniteScroll(handleLoadMore, {
    canLoadMore: hasMore,
    isLoadingMore: isFetchingMore,
    itemCount: tasks.length,
  });

  return (
    <div className={cn("w-full min-w-0", className)}>
      <div className="mb-4 flex min-h-9 min-w-0 items-center justify-between gap-3">
        <Heading size="4" className="text-white">
          Open Tasks
        </Heading>
        {isInitialLoading ? (
          <div
            className="h-4 w-16 animate-pulse rounded bg-white/10"
            aria-hidden
          />
        ) : (
          <Text size="2" color="gray">
            {tasks.length} task{tasks.length !== 1 ? "s" : ""}
            {hasMore ? "+" : ""}
          </Text>
        )}
      </div>

      {isEmpty ? (
        <GlassPanel className="rounded-lg" padding="lg">
          <EmptyState.Root>
            <EmptyState.Header>
              <EmptyState.Media variant="soft" color="blue">
                <Inbox className="size-8 text-white/60" aria-hidden />
              </EmptyState.Media>
              <EmptyState.Title>{emptyTitle}</EmptyState.Title>
              <EmptyState.Description>
                {emptyDescription}
              </EmptyState.Description>
            </EmptyState.Header>
            {onRefresh && (
              <EmptyState.Actions>
                <button
                  type="button"
                  onClick={onRefresh}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-white/10 px-4 py-2 text-sm text-white transition-colors hover:bg-white/15"
                >
                  <RefreshCw className="size-4" aria-hidden />
                  {emptyActionLabel}
                </button>
              </EmptyState.Actions>
            )}
          </EmptyState.Root>
        </GlassPanel>
      ) : (
        <div
          className={cn(
            "grid min-w-0 auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3",
            isLoading && tasks.length > 0 && "opacity-70",
          )}
        >
          {isInitialLoading
            ? Array.from({ length: INITIAL_SKELETON_COUNT }).map((_, i) => (
                <SkeletonCard key={`skeleton-${i}`} className="h-full" />
              ))
            : tasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  className="h-full"
                  animationIndex={index}
                />
              ))}

          {isFetchingMore &&
            Array.from({ length: LOAD_MORE_SKELETON_COUNT }).map((_, i) => (
              <SkeletonCard key={`loading-${i}`} className="h-full" />
            ))}
        </div>
      )}

      {hasMore && !isEmpty && (
        <div
          ref={sentinelRef}
          className="h-10 w-full"
          aria-hidden
          data-testid="marketplace-scroll-sentinel"
        />
      )}

      {isFetchingMore && (
        <div
          className="mt-6 flex min-h-6 items-center justify-center gap-2 text-white/50"
          aria-live="polite"
        >
          <Loader2 className="size-4 animate-spin" aria-hidden />
          <Text size="2">Loading more tasks…</Text>
        </div>
      )}
    </div>
  );
};
