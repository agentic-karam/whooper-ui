"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Theme } from "frosted-ui";
import { Toaster } from "sonner";
import { ProfileSync } from "@/hooks/use-profile";
import {
  AccessibilityProvider,
  LiveAnnouncerProvider,
  RouteAnnouncer,
  SkipLink,
} from "@/components/a11y";

const PrivyAuthProvider = dynamic(
  () =>
    import("@/components/providers/privy-auth-provider").then(
      (mod) => mod.PrivyAuthProvider,
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex min-h-[50vh] flex-1 items-center justify-center"
        aria-busy="true"
        aria-label="Loading authentication"
      />
    ),
  },
)

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <Theme appearance="dark" accentColor="orange" grayColor="gray" hasBackground={false}>
        <LiveAnnouncerProvider>
          <AccessibilityProvider>
            <SkipLink />
            <RouteAnnouncer />
            <PrivyAuthProvider>
              <ProfileSync />
              {children}
            </PrivyAuthProvider>
          </AccessibilityProvider>
        </LiveAnnouncerProvider>
        <Toaster theme="dark" position="bottom-right" richColors closeButton />
      </Theme>
    </QueryClientProvider>
  );
};
