"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, Text } from "frosted-ui";
import {
  Briefcase,
  Building2,
  LayoutDashboard,
  Loader2,
  PlusCircle,
  Search,
  Store,
} from "lucide-react";
import { useCommandSearch } from "@/hooks/use-command-search";
import { HighlightMatch } from "@/lib/search/highlight-match";
import { cn } from "@/lib/utils";

type CommandItem = {
  id: string;
  type: "command" | "task" | "business";
  label: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  keywords?: string[];
};

type CommandPaletteProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const defaultItems: CommandItem[] = [
  {
    id: "marketplace",
    type: "command",
    label: "Marketplace",
    description: "Browse open tasks",
    href: "/marketplace",
    icon: <Store className="size-4" aria-hidden />,
    keywords: ["browse", "tasks", "jobs"],
  },
  {
    id: "create-task",
    type: "command",
    label: "Create Task",
    description: "Post a new task with AI assistance",
    href: "/tasks/new",
    icon: <PlusCircle className="size-4" aria-hidden />,
    keywords: ["post", "new", "ai"],
  },
  {
    id: "dashboard",
    type: "command",
    label: "Dashboard",
    description: "View your analytics and tasks",
    href: "/dashboard",
    icon: <LayoutDashboard className="size-4" aria-hidden />,
    keywords: ["analytics", "overview"],
  },
  {
    id: "worker-dashboard",
    type: "command",
    label: "Worker Dashboard",
    description: "Earnings and accepted tasks",
    href: "/dashboard/worker",
    icon: <Briefcase className="size-4" aria-hidden />,
    keywords: ["earnings", "worker"],
  },
  {
    id: "business-dashboard",
    type: "command",
    label: "Business Dashboard",
    description: "Posted tasks and escrow",
    href: "/dashboard/business",
    icon: <Briefcase className="size-4" aria-hidden />,
    keywords: ["business", "posted"],
  },
];

const matchesQuery = (item: CommandItem, query: string) => {
  const q = query.toLowerCase();
  return (
    item.label.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q) ||
    item.keywords?.some((keyword) => keyword.includes(q))
  );
};

const getResultIcon = (item: CommandItem) => {
  if (item.type === "task") {
    return <Briefcase className="size-4" aria-hidden />;
  }

  if (item.type === "business") {
    return <Building2 className="size-4" aria-hidden />;
  }

  return item.icon;
};

type ResultSectionProps = {
  title: string;
  items: CommandItem[];
  query: string;
  activeIndex: number;
  startIndex: number;
  onSelect: (item: CommandItem) => void;
  onHover: (index: number) => void;
};

const ResultSection = ({
  title,
  items,
  query,
  activeIndex,
  startIndex,
  onSelect,
  onHover,
}: ResultSectionProps) => {
  if (items.length === 0) return null;

  return (
    <div className="py-1">
      <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        {title}
      </p>
      {items.map((item, index) => {
        const globalIndex = startIndex + index;
        const isActive = globalIndex === activeIndex;

        return (
          <button
            key={item.id}
            type="button"
            role="option"
            aria-selected={isActive}
            onClick={() => onSelect(item)}
            onMouseEnter={() => onHover(globalIndex)}
            className={cn(
              "flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
              isActive
                ? "bg-[var(--whop-orange)]/12 ring-1 ring-[var(--whop-orange)]/25"
                : "hover:bg-white/8",
            )}
          >
            <div
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-lg border text-[var(--text-secondary)]",
                isActive
                  ? "border-[var(--whop-orange)]/30 bg-[var(--whop-orange)]/10 text-[var(--whop-orange)]"
                  : "border-white/10 bg-[var(--bg-secondary)]",
              )}
            >
              {getResultIcon(item)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                <HighlightMatch text={item.label} query={query} />
              </p>
              <p className="truncate text-xs text-[var(--text-secondary)]">
                <HighlightMatch text={item.description} query={query} />
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export const CommandPalette = ({
  open: controlledOpen,
  onOpenChange,
}: CommandPaletteProps) => {
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;

  const {
    results: searchResults,
    debouncedQuery,
    isSearching,
    error,
  } = useCommandSearch(query, open);

  const filteredCommands = useMemo(() => {
    if (!hasQuery) return defaultItems;
    return defaultItems.filter((item) => matchesQuery(item, debouncedQuery));
  }, [debouncedQuery, hasQuery]);

  const dbItems = useMemo<CommandItem[]>(
    () =>
      searchResults.map((result) => ({
        id: result.id,
        type: result.type,
        label: result.label,
        description: result.description,
        href: result.href,
        icon: null,
      })),
    [searchResults],
  );

  const taskItems = useMemo(
    () => dbItems.filter((item) => item.type === "task"),
    [dbItems],
  );

  const businessItems = useMemo(
    () => dbItems.filter((item) => item.type === "business"),
    [dbItems],
  );

  const allItems = useMemo(() => {
    if (!hasQuery) return defaultItems;
    return [...taskItems, ...businessItems, ...filteredCommands];
  }, [businessItems, filteredCommands, hasQuery, taskItems]);

  const highlightQuery = debouncedQuery || trimmedQuery;

  const handleSelect = useCallback(
    (item: CommandItem) => {
      setOpen(false);
      setQuery("");
      router.push(item.href);
    },
    [router, setOpen],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;

      const key = e.key.toLowerCase();
      if (key === "k") {
        e.preventDefault();
        setOpen(!open);
      } else if (key === "f") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [open, setOpen]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, searchResults.length, filteredCommands.length]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, allItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (e.key === "Enter" && allItems[activeIndex]) {
      e.preventDefault();
      handleSelect(allItems[activeIndex]);
    }
  };

  const showEmptyState =
    hasQuery && !isSearching && allItems.length === 0 && !error;

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Content
        size="3"
        className="command-palette max-w-lg overflow-hidden p-0"
      >
        <Dialog.Title className="sr-only">Command palette</Dialog.Title>
        <Dialog.Description className="sr-only">
          Search tasks, businesses, and navigation commands
        </Dialog.Description>
        <div
          className={cn(
            "flex w-full items-center gap-3 border-b border-white/12 bg-[var(--bg-secondary)] px-4 py-4 transition-[border-color,box-shadow]",
            "focus-within:border-[var(--whop-orange)]/50 focus-within:ring-2 focus-within:ring-inset focus-within:ring-[var(--whop-orange)]/20",
          )}
        >
          {isSearching ? (
            <Loader2
              className="size-5 shrink-0 animate-spin text-[var(--whop-orange)]"
              aria-hidden
            />
          ) : (
            <Search
              className="size-5 shrink-0 text-[var(--text-muted)]"
              aria-hidden
            />
          )}
          <input
            type="search"
            placeholder="Search tasks, businesses, commands…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Search tasks, businesses, and commands"
            className="command-palette-input h-8 min-w-0 w-full flex-1 border-0 bg-transparent text-base text-[var(--text-primary)] shadow-none placeholder:text-[var(--text-muted)] focus:outline-none focus-visible:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-white/12 bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] sm:inline">
            ESC
          </kbd>
        </div>

        <div
          className="max-h-80 overflow-y-auto bg-[var(--bg-light)] p-2"
          role="listbox"
          aria-label="Search results"
        >
          {!hasQuery && (
            <ResultSection
              title="Quick actions"
              items={defaultItems}
              query={highlightQuery}
              activeIndex={activeIndex}
              startIndex={0}
              onSelect={handleSelect}
              onHover={setActiveIndex}
            />
          )}

          {hasQuery && isSearching && allItems.length === 0 && (
            <div className="flex items-center justify-center gap-2 px-4 py-8">
              <Loader2
                className="size-4 animate-spin text-[var(--whop-orange)]"
                aria-hidden
              />
              <Text size="2" className="text-[var(--text-secondary)]">
                Searching…
              </Text>
            </div>
          )}

          {error && (
            <div className="px-4 py-6 text-center">
              <Text size="2" className="text-[var(--danger)]">
                {error}
              </Text>
            </div>
          )}

          {showEmptyState && (
            <div className="px-4 py-8 text-center">
              <Text size="2" className="text-[var(--text-secondary)]">
                No results for &ldquo;{debouncedQuery}&rdquo;
              </Text>
            </div>
          )}

          {hasQuery && taskItems.length > 0 && (
            <ResultSection
              title="Tasks"
              items={taskItems}
              query={highlightQuery}
              activeIndex={activeIndex}
              startIndex={0}
              onSelect={handleSelect}
              onHover={setActiveIndex}
            />
          )}

          {hasQuery && businessItems.length > 0 && (
            <ResultSection
              title="Businesses"
              items={businessItems}
              query={highlightQuery}
              activeIndex={activeIndex}
              startIndex={taskItems.length}
              onSelect={handleSelect}
              onHover={setActiveIndex}
            />
          )}

          {hasQuery && filteredCommands.length > 0 && (
            <ResultSection
              title="Navigation"
              items={filteredCommands}
              query={highlightQuery}
              activeIndex={activeIndex}
              startIndex={taskItems.length + businessItems.length}
              onSelect={handleSelect}
              onHover={setActiveIndex}
            />
          )}
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
};

export const useCommandPalette = () => {
  const [open, setOpen] = useState(false);
  return { open, setOpen, toggle: () => setOpen((value) => !value) };
};
