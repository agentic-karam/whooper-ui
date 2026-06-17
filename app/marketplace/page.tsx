"use client";

import { Heading, Select, Text, TextField } from "frosted-ui";
import { Filter } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { TaskCard } from "@/components/tasks/task-card";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { GlassPanel } from "@/components/ui/glass-panel";
import { TASK_CATEGORIES } from "@/lib/constants";
import { useTasks } from "@/hooks/use-tasks";
import { useMarketplaceStore } from "@/stores/marketplace-store";

export default function MarketplacePage() {
  const { filters, setFilters, watchlist, toggleWatchlist } =
    useMarketplaceStore();
  const { data: tasks = [], isLoading, isError } = useTasks(filters);

  return (
    <AppShell showTicker>
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10">
          <Heading size="8" className="gradient-text mb-2">
            Marketplace
          </Heading>
          <Text size="4" className="text-white/55">
            Browse open tasks with crypto escrow and AI difficulty estimates
          </Text>
        </div>

        <GlassPanel className="mb-8 w-full" padding="lg">
          <div className="marketplace-filters flex flex-wrap items-end gap-x-5 gap-y-5 sm:gap-x-6">
            <div className="flex items-center gap-2 pb-2 text-white/60">
              <Filter className="size-4" aria-hidden />
              <Text size="2" weight="medium">
                Filters
              </Text>
            </div>

            <div className="flex min-w-[160px] flex-col gap-1.5">
              <Text size="1" className="text-white/45">
                Category
              </Text>
              <Select.Root
                value={filters.category ?? "all"}
                onValueChange={(v) =>
                  setFilters({
                    category: v === "all" ? undefined : (v as string),
                  })
                }
              >
                <Select.Trigger
                  className="w-full"
                  placeholder="All categories"
                />
                <Select.Content
                  alignItemWithTrigger={false}
                  sideOffset={8}
                  className="filter-select-content"
                >
                  <Select.Item value="all">All categories</Select.Item>
                  {TASK_CATEGORIES.map((cat) => (
                    <Select.Item key={cat} value={cat}>
                      {cat}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            </div>

            <div className="flex w-28 flex-col gap-1.5">
              <Text size="1" className="text-white/45">
                Min payout
              </Text>
              <TextField.Root>
                <TextField.Input
                  type="number"
                  placeholder="0"
                  value={filters.minPayout?.toString() ?? ""}
                  onChange={(e) => {
                    const val = e.target.value
                      ? Number(e.target.value)
                      : undefined;
                    setFilters({ minPayout: val });
                  }}
                />
              </TextField.Root>
            </div>

            <div className="flex w-28 flex-col gap-1.5">
              <Text size="1" className="text-white/45">
                Max payout
              </Text>
              <TextField.Root>
                <TextField.Input
                  type="number"
                  placeholder="∞"
                  value={filters.maxPayout?.toString() ?? ""}
                  onChange={(e) => {
                    const val = e.target.value
                      ? Number(e.target.value)
                      : undefined;
                    setFilters({ maxPayout: val });
                  }}
                />
              </TextField.Root>
            </div>

            <div className="flex min-w-[140px] flex-col gap-1.5">
              <Text size="1" className="text-white/45">
                Sort by
              </Text>
              <Select.Root
                value={filters.sortBy ?? "newest"}
                onValueChange={(v) =>
                  setFilters({ sortBy: v as "newest" | "payout" | "deadline" })
                }
              >
                <Select.Trigger className="w-full" />
                <Select.Content
                  alignItemWithTrigger={false}
                  sideOffset={8}
                  className="filter-select-content"
                >
                  <Select.Item value="newest">Newest</Select.Item>
                  <Select.Item value="payout">Highest payout</Select.Item>
                  <Select.Item value="deadline">Deadline</Select.Item>
                </Select.Content>
              </Select.Root>
            </div>

            <div className="flex min-w-[140px] flex-col gap-1.5">
              <Text size="1" className="text-white/45">
                Verification
              </Text>
              <Select.Root
                value={filters.verificationLevel ?? "all"}
                onValueChange={(v) =>
                  setFilters({
                    verificationLevel: v as "all" | "verified" | "top",
                  })
                }
              >
                <Select.Trigger className="w-full" />
                <Select.Content
                  alignItemWithTrigger={false}
                  sideOffset={8}
                  className="filter-select-content"
                >
                  <Select.Item value="all">All</Select.Item>
                  <Select.Item value="verified">Verified (60+)</Select.Item>
                  <Select.Item value="top">Top rated (80+)</Select.Item>
                </Select.Content>
              </Select.Root>
            </div>
          </div>
        </GlassPanel>

        <div className="w-full">
          {isLoading && (
            <div className="grid w-full auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} className="h-full" />
              ))}
            </div>
          )}

          {isError && (
            <GlassPanel className="w-full p-12 text-center">
              <Text size="4" className="text-white/60">
                Unable to load tasks. Check your Supabase connection.
              </Text>
            </GlassPanel>
          )}

          {!isLoading && !isError && tasks.length === 0 && (
            <GlassPanel className="w-full p-12 text-center">
              <Heading size="5" className="mb-2">
                No tasks match your filters
              </Heading>
              <Text size="3" className="text-white/50">
                Try adjusting filters or check back soon.
              </Text>
            </GlassPanel>
          )}

          {!isLoading && tasks.length > 0 && (
            <div className="grid w-full auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  className="h-full"
                  task={task}
                  isWatchlisted={watchlist.has(task.id)}
                  onWatchlistToggle={() => toggleWatchlist(task.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
