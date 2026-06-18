"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Dialog, Text } from "frosted-ui";
import {
  Accessibility,
  ArrowDown,
  ArrowUp,
  Contrast,
  Focus,
  Heading as HeadingIcon,
  Keyboard,
  LayoutDashboard,
  MapPin,
  Menu,
  MousePointerClick,
  MoveHorizontal,
  PanelBottom,
  PanelTop,
  Search,
  Type,
  Zap,
} from "lucide-react";
import { useAccessibility } from "@/components/a11y/accessibility-context";
import { useAnnouncer } from "@/components/a11y/live-announcer";
import {
  focusElementById,
  focusNextInteractive,
  focusPreviousInteractive,
  getFocusableElements,
  getPageHeadings,
  getPageLandmarks,
  type PageHeading,
  type PageLandmark,
} from "@/lib/a11y/focus-utils";
import { cn } from "@/lib/utils";

type ToolkitSection = "navigate" | "headings" | "preferences" | "shortcuts";

type MenuItem = {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  action: () => void;
  section: ToolkitSection;
  group?: string;
  referenceOnly?: boolean;
};

type AccessibilityToolkitProps = {
  onOpenCommandPalette?: () => void;
};

const SECTION_LABELS: Record<ToolkitSection, string> = {
  navigate: "Navigate page",
  headings: "Jump to heading",
  preferences: "Display preferences",
  shortcuts: "Keyboard shortcuts",
};

export const AccessibilityToolkit = ({
  onOpenCommandPalette,
}: AccessibilityToolkitProps) => {
  const { toolkitOpen, closeToolkit, preferences, togglePreference } =
    useAccessibility();
  const { announce } = useAnnouncer();

  const [activeSection, setActiveSection] =
    useState<ToolkitSection>("navigate");
  const [activeIndex, setActiveIndex] = useState(0);
  const [landmarks, setLandmarks] = useState<PageLandmark[]>([]);
  const [headings, setHeadings] = useState<PageHeading[]>([]);
  const [focusableCount, setFocusableCount] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const refreshPageScan = useCallback(() => {
    setLandmarks(getPageLandmarks());
    setHeadings(getPageHeadings());
    setFocusableCount(getFocusableElements().length);
  }, []);

  useEffect(() => {
    if (!toolkitOpen) return;
    refreshPageScan();
  }, [toolkitOpen, refreshPageScan]);

  const handleNavigate = useCallback(
    (targetId: string, label: string) => {
      const focused = focusElementById(targetId);
      if (focused) {
        announce(`Focused ${label}`, "assertive");
        closeToolkit();
      } else {
        announce(`Could not find ${label}`, "assertive");
      }
    },
    [announce, closeToolkit],
  );

  const handleFocusNext = useCallback(() => {
    focusNextInteractive();
    announce("Moved focus to next interactive element");
    closeToolkit();
  }, [announce, closeToolkit]);

  const handleFocusPrevious = useCallback(() => {
    focusPreviousInteractive();
    announce("Moved focus to previous interactive element");
    closeToolkit();
  }, [announce, closeToolkit]);

  const handleOpenCommandPalette = useCallback(() => {
    closeToolkit();
    onOpenCommandPalette?.();
    announce("Command palette opened");
  }, [announce, closeToolkit, onOpenCommandPalette]);

  const navigateItems: MenuItem[] = useMemo(
    () => [
      {
        id: "main-content",
        label: "Main content",
        description: "Skip to primary page content",
        icon: <LayoutDashboard className="size-4" aria-hidden />,
        section: "navigate",
        group: "Page landmarks",
        action: () => handleNavigate("main-content", "main content"),
      },
      {
        id: "site-navigation",
        label: "Navigation",
        description: "Jump to site navigation",
        icon: <Menu className="size-4" aria-hidden />,
        section: "navigate",
        group: "Page landmarks",
        action: () => handleNavigate("site-navigation", "navigation"),
      },
      {
        id: "site-footer",
        label: "Footer",
        description: "Jump to page footer",
        icon: <PanelBottom className="size-4" aria-hidden />,
        section: "navigate",
        group: "Page landmarks",
        action: () => handleNavigate("site-footer", "footer"),
      },
      ...landmarks
        .filter(
          (l) =>
            !["main-content", "site-navigation", "site-footer"].includes(l.id),
        )
        .map((landmark) => ({
          id: landmark.id,
          label: landmark.label,
          description: `${landmark.role} landmark`,
          icon:
            landmark.role === "banner" ? (
              <PanelTop className="size-4" aria-hidden />
            ) : (
              <MapPin className="size-4" aria-hidden />
            ),
          section: "navigate" as const,
          group: "Page landmarks",
          action: () => handleNavigate(landmark.id, landmark.label),
        })),
      {
        id: "focus-next",
        label: "Next interactive element",
        description: `${focusableCount} focusable elements on page`,
        icon: <ArrowDown className="size-4" aria-hidden />,
        section: "navigate",
        group: "Focus controls",
        action: handleFocusNext,
      },
      {
        id: "focus-prev",
        label: "Previous interactive element",
        description: "Move focus backward through the page",
        icon: <ArrowUp className="size-4" aria-hidden />,
        section: "navigate",
        group: "Focus controls",
        action: handleFocusPrevious,
      },
      {
        id: "command-palette",
        label: "Open search / command palette",
        description: "Search tasks, pages, and actions",
        icon: <Search className="size-4" aria-hidden />,
        section: "navigate",
        group: "Quick actions",
        action: handleOpenCommandPalette,
      },
    ],
    [
      landmarks,
      focusableCount,
      handleNavigate,
      handleFocusNext,
      handleFocusPrevious,
      handleOpenCommandPalette,
    ],
  );

  const headingItems: MenuItem[] = useMemo(
    () =>
      headings.map((heading) => ({
        id: heading.id,
        label: heading.text,
        description: `Heading level ${heading.level}`,
        icon: <HeadingIcon className="size-4" aria-hidden />,
        section: "headings" as const,
        action: () => handleNavigate(heading.id, heading.text),
      })),
    [headings, handleNavigate],
  );

  const preferenceItems: MenuItem[] = useMemo(
    () => [
      {
        id: "reduce-motion",
        label: "Reduce motion",
        description: preferences.reduceMotion
          ? "On — animations minimized"
          : "Off — full animations",
        icon: <Zap className="size-4" aria-hidden />,
        section: "preferences",
        action: () => {
          togglePreference("reduceMotion");
          announce(
            `Reduce motion ${preferences.reduceMotion ? "disabled" : "enabled"}`,
          );
        },
      },
      {
        id: "high-contrast",
        label: "High contrast",
        description: preferences.highContrast
          ? "On — stronger contrast"
          : "Off — default contrast",
        icon: <Contrast className="size-4" aria-hidden />,
        section: "preferences",
        action: () => {
          togglePreference("highContrast");
          announce(
            `High contrast ${preferences.highContrast ? "disabled" : "enabled"}`,
          );
        },
      },
      {
        id: "large-text",
        label: "Large text",
        description: preferences.largeText
          ? "On — text enlarged"
          : "Off — default text size",
        icon: <Type className="size-4" aria-hidden />,
        section: "preferences",
        action: () => {
          togglePreference("largeText");
          announce(
            `Large text ${preferences.largeText ? "disabled" : "enabled"}`,
          );
        },
      },
      {
        id: "enhanced-focus",
        label: "Enhanced focus outlines",
        description: preferences.enhancedFocus
          ? "On — visible focus rings"
          : "Off — default focus",
        icon: <Focus className="size-4" aria-hidden />,
        section: "preferences",
        action: () => {
          togglePreference("enhancedFocus");
          announce(
            `Enhanced focus ${preferences.enhancedFocus ? "disabled" : "enabled"}`,
          );
        },
      },
    ],
    [preferences, togglePreference, announce],
  );

  const shortcutItems: MenuItem[] = useMemo(
    () => [
      {
        id: "shortcut-toolkit",
        label: "Open accessibility toolkit",
        description: "Alt + A",
        icon: <Keyboard className="size-4" aria-hidden />,
        section: "shortcuts",
        action: () => {},
        referenceOnly: true,
      },
      {
        id: "shortcut-search",
        label: "Open command palette",
        description: "Ctrl + F, ⌘ + F, Ctrl + K, or ⌘ + K",
        icon: <Search className="size-4" aria-hidden />,
        section: "shortcuts",
        action: handleOpenCommandPalette,
      },
      {
        id: "shortcut-tab",
        label: "Move to next element",
        description: "Tab",
        icon: <MoveHorizontal className="size-4" aria-hidden />,
        section: "shortcuts",
        action: () => {},
        referenceOnly: true,
      },
      {
        id: "shortcut-shift-tab",
        label: "Move to previous element",
        description: "Shift + Tab",
        icon: <MoveHorizontal className="size-4" aria-hidden />,
        section: "shortcuts",
        action: () => {},
        referenceOnly: true,
      },
      {
        id: "shortcut-enter",
        label: "Activate focused element",
        description: "Enter or Space",
        icon: <MousePointerClick className="size-4" aria-hidden />,
        section: "shortcuts",
        action: () => {},
        referenceOnly: true,
      },
      {
        id: "shortcut-escape",
        label: "Close dialogs and menus",
        description: "Escape",
        icon: <Keyboard className="size-4" aria-hidden />,
        section: "shortcuts",
        action: () => {},
        referenceOnly: true,
      },
    ],
    [handleOpenCommandPalette],
  );

  const sectionItems: Record<ToolkitSection, MenuItem[]> = {
    navigate: navigateItems,
    headings: headingItems,
    preferences: preferenceItems,
    shortcuts: shortcutItems,
  };

  const currentItems = sectionItems[activeSection];
  const sections: ToolkitSection[] = [
    "navigate",
    "headings",
    "preferences",
    "shortcuts",
  ];

  useEffect(() => {
    setActiveIndex(0);
  }, [activeSection, toolkitOpen]);

  const handleItemSelect = useCallback((item: MenuItem) => {
    if (item.referenceOnly) return;
    item.action();
  }, []);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, currentItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const item = currentItems[activeIndex];
      if (item) handleItemSelect(item);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const idx = sections.indexOf(activeSection);
      setActiveSection(sections[(idx + 1) % sections.length]);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const idx = sections.indexOf(activeSection);
      setActiveSection(sections[(idx - 1 + sections.length) % sections.length]);
    }
  };

  useEffect(() => {
    const activeEl = listRef.current?.querySelector('[data-active="true"]');
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const isPreferenceActive = (itemId: string) => {
    const map: Record<string, boolean> = {
      "reduce-motion": preferences.reduceMotion,
      "high-contrast": preferences.highContrast,
      "large-text": preferences.largeText,
      "enhanced-focus": preferences.enhancedFocus,
    };
    return map[itemId] ?? false;
  };

  const renderMenuItem = (item: MenuItem, index: number) => {
    const isActive = index === activeIndex;
    const isToggle = activeSection === "preferences";
    const toggled = isToggle && isPreferenceActive(item.id);

    return (
      <button
        key={item.id}
        type="button"
        data-active={isActive}
        role="option"
        aria-selected={isActive}
        onClick={() => handleItemSelect(item)}
        onMouseEnter={() => setActiveIndex(index)}
        className={cn(
          "flex w-full cursor-pointer items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-left transition-colors",
          isActive
            ? "border-[var(--whop-orange)] bg-[var(--whop-orange)]/15 ring-1 ring-[var(--whop-orange)]/30"
            : "border-transparent hover:bg-white/6",
        )}
      >
        <div
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg border",
            isActive || toggled
              ? "border-[var(--whop-orange)]/40 bg-[var(--whop-orange)]/15 text-[var(--whop-orange)]"
              : "border-white/10 bg-[var(--bg-secondary)] text-[var(--text-secondary)]",
          )}
        >
          {item.icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-[var(--text-primary)]">
            {item.label}
            {toggled && (
              <span className="ml-2 rounded-full bg-[var(--whop-orange)]/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--whop-orange)]">
                On
              </span>
            )}
          </p>
          <p className="truncate text-xs leading-relaxed text-[var(--text-secondary)]">
            {item.description}
          </p>
        </div>
      </button>
    );
  };

  const renderListContent = () => {
    if (activeSection === "headings" && headingItems.length === 0) {
      return (
        <div className="px-4 py-10 text-center">
          <HeadingIcon
            className="mx-auto mb-3 size-8 text-[var(--text-muted)]"
            aria-hidden
          />
          <Text size="2" className="text-[var(--text-secondary)]">
            No headings found on this page
          </Text>
        </div>
      );
    }

    const hasGroups = currentItems.some((item) => item.group);
    if (!hasGroups) {
      return (
        <div className="space-y-0.5">
          {currentItems.map((item, index) => renderMenuItem(item, index))}
        </div>
      );
    }

    let runningIndex = 0;
    const groups = [
      ...new Set(currentItems.map((item) => item.group).filter(Boolean)),
    ] as string[];

    return (
      <div className="space-y-3">
        {groups.map((group) => {
          const groupItems = currentItems.filter(
            (item) => item.group === group,
          );
          const startIndex = runningIndex;
          runningIndex += groupItems.length;

          return (
            <div key={group}>
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {group}
              </p>
              <div className="space-y-0.5">
                {groupItems.map((item, groupIndex) =>
                  renderMenuItem(item, startIndex + groupIndex),
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Dialog.Root
      open={toolkitOpen}
      onOpenChange={(open) => !open && closeToolkit()}
    >
      <Dialog.Content
        size="3"
        className="a11y-toolkit max-w-xl overflow-hidden p-0"
        onKeyDown={handleListKeyDown}
      >
        <Dialog.Title className="sr-only">Accessibility Toolkit</Dialog.Title>
        <Dialog.Description className="sr-only">
          Navigate the page and adjust accessibility settings using only the
          keyboard.
        </Dialog.Description>

        <div className="flex items-start gap-3 border-b border-white/12 bg-[var(--bg-secondary)] px-4 py-4">
          <div
            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--whop-orange)]/30 bg-[var(--whop-orange)]/10 text-[var(--whop-orange)]"
            aria-hidden
          >
            <Accessibility className="size-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p
              className="text-base font-semibold text-[var(--text-primary)]"
              id="a11y-toolkit-heading"
            >
              Accessibility Toolkit
            </p>
            <Text size="2" className="mt-0.5 text-[var(--text-secondary)]">
              Navigate and control the page without a mouse
            </Text>
          </div>
          <kbd className="hidden shrink-0 rounded border border-white/12 bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] sm:inline">
            Alt+A
          </kbd>
        </div>

        <div
          className="flex gap-0 overflow-x-auto border-b border-white/12 bg-[var(--bg-primary)] px-2"
          role="tablist"
          aria-label="Toolkit sections"
        >
          {sections.map((section) => (
            <button
              key={section}
              type="button"
              role="tab"
              aria-selected={activeSection === section}
              aria-controls={`a11y-panel-${section}`}
              id={`a11y-tab-${section}`}
              onClick={() => setActiveSection(section)}
              className={cn(
                "relative shrink-0 cursor-pointer px-3 py-3 text-xs font-medium transition-colors sm:px-4 sm:text-sm",
                activeSection === section
                  ? "text-[var(--whop-orange)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
              )}
            >
              {SECTION_LABELS[section]}
              {activeSection === section && (
                <span
                  className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[var(--whop-orange)]"
                  aria-hidden
                />
              )}
            </button>
          ))}
        </div>

        <div
          ref={listRef}
          id={`a11y-panel-${activeSection}`}
          role="tabpanel"
          aria-labelledby={`a11y-tab-${activeSection}`}
          className="a11y-toolkit-list max-h-80 overflow-y-auto bg-[var(--bg-light)] p-2"
        >
          {renderListContent()}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 bg-[var(--bg-secondary)] px-4 py-3">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-white/12 bg-[var(--bg-primary)] px-1 py-0.5 font-mono text-[10px]">
                ↑
              </kbd>
              <kbd className="rounded border border-white/12 bg-[var(--bg-primary)] px-1 py-0.5 font-mono text-[10px]">
                ↓
              </kbd>
              <span>navigate</span>
            </span>
            <span aria-hidden>·</span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-white/12 bg-[var(--bg-primary)] px-1 py-0.5 font-mono text-[10px]">
                ←
              </kbd>
              <kbd className="rounded border border-white/12 bg-[var(--bg-primary)] px-1 py-0.5 font-mono text-[10px]">
                →
              </kbd>
              <span>tabs</span>
            </span>
            <span aria-hidden>·</span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-white/12 bg-[var(--bg-primary)] px-1 py-0.5 font-mono text-[10px]">
                Enter
              </kbd>
              <span>select</span>
            </span>
            <span aria-hidden>·</span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-white/12 bg-[var(--bg-primary)] px-1 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>
              <span>close</span>
            </span>
          </div>
          <button
            type="button"
            onClick={closeToolkit}
            className="cursor-pointer rounded-lg border border-white/10 bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-white/16 hover:bg-white/5 hover:text-[var(--text-primary)]"
          >
            Close
          </button>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
};
