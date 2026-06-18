"use client";

import { useEffect, useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { Navbar } from "@/components/layout/navbar";
import { AppBackground } from "@/components/layout/app-background";
import { Footer } from "@/components/layout/footer";
import {
  CommandPalette,
  useCommandPalette,
} from "@/components/layout/command-palette";
import { RoleSelector } from "@/components/onboarding/role-selector";
import { LiveActivityTicker } from "@/components/feed/live-activity-ticker";
import { AccessibilityShell } from "@/components/a11y";
import { useProfileStore } from "@/stores/profile-store";
import { useSyncProfile } from "@/hooks/use-profile";
import { useLiveFeed } from "@/hooks/use-feed";
import type { UserRole } from "@/lib/shared";

type AppShellProps = {
  children: React.ReactNode;
};

export const AppShell = ({ children }: AppShellProps) => {
  const { open, setOpen } = useCommandPalette();
  const { authenticated, ready } = usePrivy();
  const { activeProfile, selectedRole, isLoading } = useProfileStore();
  const { syncProfile } = useSyncProfile();
  const { items: feedItems } = useLiveFeed();
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  const role = activeProfile?.role ?? selectedRole;

  useEffect(() => {
    if (!ready || !authenticated) return;
    if (isLoading) return;

    setShowRoleSelector(selectedRole === null);
  }, [ready, authenticated, isLoading, activeProfile, selectedRole]);

  const handleRoleSelect = async (newRole: UserRole) => {
    await syncProfile({ role: newRole });
    setShowRoleSelector(false);
  };

  return (
    <div className="relative isolate flex min-h-screen flex-col text-white">
      <AppBackground />
      <div className="mx-auto w-full max-w-7xl shrink-0 px-4 pt-1 sm:px-6 lg:px-8">
        <LiveActivityTicker items={feedItems} />
      </div>
      <Navbar role={role} onOpenCommandPalette={() => setOpen(true)} />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex w-full min-w-0 flex-1 flex-col outline-none"
      >
        {children}
      </main>
      <Footer />
      <CommandPalette open={open} onOpenChange={setOpen} />
      <AccessibilityShell onOpenCommandPalette={() => setOpen(true)} />

      <RoleSelector
        open={showRoleSelector}
        onOpenChange={setShowRoleSelector}
        onSelect={handleRoleSelect}
      />
    </div>
  );
};
