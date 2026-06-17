"use client"

import { PrivyProvider } from "@privy-io/react-auth"

interface PrivyAuthProviderProps {
  children: React.ReactNode
}

export const PrivyAuthProvider = ({ children }: PrivyAuthProviderProps) => {
  const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? ""

  return (
    <PrivyProvider
      appId={privyAppId}
      config={{
        appearance: {
          theme: "dark",
          accentColor: "#FA4616",
        },
        loginMethods: ["wallet", "email"],
        embeddedWallets: {
          createOnLogin: "users-without-wallets",
        },
      }}
    >
      {children}
    </PrivyProvider>
  )
}
