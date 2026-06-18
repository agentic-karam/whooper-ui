"use client";

import { useCallback } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button, Heading, Text } from "frosted-ui";
import { MarketplaceFeed } from "@/components/tasks/marketplace-feed";
import { MarketplaceFiltersPanel } from "@/components/tasks/marketplace-filters";
import { GlassPanel } from "@/components/ui/glass-panel";
import { useInfiniteTasks } from "@/hooks/use-tasks";
import { useMarketplaceStore } from "@/stores/marketplace-store";
import { useProfileStore } from "@/stores/profile-store";

export default function MarketplacePage() {
  const { activeProfile, selectedRole } = useProfileStore();
  const isBusiness = (activeProfile?.role ?? selectedRole) === "business";
  const { filters, setFilters, resetFilters } = useMarketplaceStore();
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteTasks(filters);

  const tasks = data?.pages.flatMap((page) => page.tasks) ?? [];

  const handleLoadMore = useCallback(() => {
    if (!hasNextPage || isFetchingNextPage) return;
    void fetchNextPage();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-10 sm:gap-6">
        <div>
          <Heading size="8" className="gradient-text mb-2">
            Marketplace
          </Heading>
          <Text size="4" className="text-white/55">
            Browse open tasks with crypto escrow and AI difficulty estimates
          </Text>
        </div>
        {isBusiness && (
          <Link href="/tasks/new">
            <Button
              size="3"
              className="cursor-pointer bg-[var(--whop-orange)] text-white shadow-[0_0_24px_rgba(250,70,22,0.25)] hover:bg-[var(--whop-orange-hover)]"
            >
              <Plus className="mr-2 size-4" aria-hidden />
              Post a task
            </Button>
          </Link>
        )}
      </div>

      <MarketplaceFiltersPanel filters={filters} onFiltersChange={setFilters} />

      <div className="w-full min-w-0">
        {isError && (
          <GlassPanel className="mb-6 w-full rounded-lg p-12 text-center">
            <Text size="4" className="text-white/60">
              Unable to load tasks. Check your Supabase connection.
            </Text>
          </GlassPanel>
        )}

        {!isError && (
          <MarketplaceFeed
            tasks={tasks}
            isLoading={isLoading}
            isFetchingMore={isFetchingNextPage}
            hasMore={Boolean(hasNextPage)}
            onLoadMore={handleLoadMore}
            onRefresh={resetFilters}
            emptyTitle="No tasks match your filters"
            emptyDescription="Try adjusting filters or check back soon."
          />
        )}
      </div>
    </div>
  );
}
