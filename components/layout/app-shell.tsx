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
  showTicker?: boolean;
};

export const AppShell = ({ children, showTicker = false }: AppShellProps) => {
  const { open, setOpen } = useCommandPalette();
  const { authenticated, ready } = usePrivy();
  const { activeProfile, selectedRole, isLoading } = useProfileStore();
  const { syncProfile } = useSyncProfile();
  const { items: feedItems } = useLiveFeed();
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  const role = activeProfile?.role ?? selectedRole;

  console.log("showing role selector", activeProfile, selectedRole, isLoading);
  useEffect(() => {
    if (!ready || !authenticated) return;
    if (isLoading) return;
    if (activeProfile?.role) return;
    if (selectedRole) return;

    setShowRoleSelector(true);
  }, [ready, authenticated, isLoading, activeProfile, selectedRole]);

  const handleRoleSelect = async (newRole: UserRole) => {
    await syncProfile({ role: newRole });
    setShowRoleSelector(false);
  };

  return (
    <div className="relative isolate flex min-h-screen flex-col text-white">
      <AppBackground />
      {showTicker && <LiveActivityTicker items={feedItems} />}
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
