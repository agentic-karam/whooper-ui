"use client";

import { useState } from "react";
import { Badge, Select, Text, TextField } from "frosted-ui";
import { ChevronDown, Filter } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { TASK_CATEGORIES } from "@/lib/constants";
import type { MarketplaceFilters } from "@/lib/shared";
import { cn } from "@/lib/utils";

const CATEGORY_FILTER_ITEMS = [
  { value: "all", label: "All categories" },
  ...TASK_CATEGORIES.map((cat) => ({ value: cat, label: cat })),
];

const VERIFICATION_FILTER_ITEMS = [
  { value: "all", label: "All" },
  { value: "verified", label: "Verified (60+)" },
  { value: "top", label: "Top rated (80+)" },
];

const SORT_FILTER_ITEMS = [
  { value: "newest", label: "Newest" },
  { value: "payout", label: "Highest payout" },
  { value: "deadline", label: "Deadline" },
];

const countActiveFilters = (filters: MarketplaceFilters) => {
  let count = 0;
  if (filters.category) count++;
  if (filters.minPayout !== undefined) count++;
  if (filters.maxPayout !== undefined) count++;
  if (filters.sortBy && filters.sortBy !== "newest") count++;
  if (filters.verificationLevel && filters.verificationLevel !== "all") count++;
  return count;
};

type MarketplaceFiltersPanelProps = {
  filters: MarketplaceFilters;
  onFiltersChange: (filters: Partial<MarketplaceFilters>) => void;
};

export const MarketplaceFiltersPanel = ({
  filters,
  onFiltersChange,
}: MarketplaceFiltersPanelProps) => {
  const [open, setOpen] = useState(false);
  const activeCount = countActiveFilters(filters);

  return (
    <GlassPanel className="mb-6 w-full rounded-lg sm:mb-8" padding="md">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 sm:hidden"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="marketplace-filters"
      >
        <div className="flex items-center gap-2 text-white/60">
          <Filter className="size-4 shrink-0" aria-hidden />
          <Text size="2" weight="medium">
            Filters
          </Text>
          {activeCount > 0 && (
            <Badge variant="soft" color="orange" size="1">
              {activeCount}
            </Badge>
          )}
        </div>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-white/50 transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      <div
        id="marketplace-filters"
        className={cn(
          "marketplace-filters w-full min-w-0 gap-3 sm:gap-4",
          open ? "mt-4 grid grid-cols-2" : "max-sm:hidden",
          "sm:mt-0 sm:flex sm:flex-wrap sm:items-end sm:gap-x-6 sm:gap-y-5",
        )}
      >
        <div className="hidden items-center gap-2 text-white/60 sm:flex sm:pb-2">
          <Filter className="size-4 shrink-0" aria-hidden />
          <Text size="2" weight="medium">
            Filters
          </Text>
        </div>

        <div className="col-span-2 flex w-full min-w-0 flex-col gap-1.5 sm:col-span-1 sm:min-w-[160px] sm:w-auto">
          <Text size="1" className="text-white/45">
            Category
          </Text>
          <Select.Root
            value={filters.category ?? "all"}
            onValueChange={(v) =>
              onFiltersChange({
                category: v === "all" ? undefined : (v as string),
              })
            }
          >
            <Select.Trigger
              className="w-full"
              renderValue={(value) =>
                CATEGORY_FILTER_ITEMS.find((item) => item.value === value)
                  ?.label ?? String(value)
              }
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

        <div className="flex w-full min-w-0 flex-col gap-1.5 sm:w-28">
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
                onFiltersChange({ minPayout: val });
              }}
            />
          </TextField.Root>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-1.5 sm:w-28">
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
                onFiltersChange({ maxPayout: val });
              }}
            />
          </TextField.Root>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-1.5 sm:min-w-[140px] sm:w-auto">
          <Text size="1" className="text-white/45">
            Sort by
          </Text>
          <Select.Root
            value={filters.sortBy ?? "newest"}
            onValueChange={(v) =>
              onFiltersChange({
                sortBy: v as "newest" | "payout" | "deadline",
              })
            }
          >
            <Select.Trigger
              className="w-full"
              renderValue={(value) =>
                SORT_FILTER_ITEMS.find((item) => item.value === value)?.label ??
                String(value)
              }
            />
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

        <div className="col-span-2 flex w-full min-w-0 flex-col gap-1.5 sm:col-span-1 sm:min-w-[140px] sm:w-auto">
          <Text size="1" className="text-white/45">
            Verification
          </Text>
          <Select.Root
            value={filters.verificationLevel ?? "all"}
            onValueChange={(v) =>
              onFiltersChange({
                verificationLevel: v as "all" | "verified" | "top",
              })
            }
          >
            <Select.Trigger
              className="w-full"
              renderValue={(value) =>
                VERIFICATION_FILTER_ITEMS.find((item) => item.value === value)
                  ?.label ?? String(value)
              }
            />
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
  );
};
