import { PrivyClient } from '@privy-io/server-auth'

let privyClient: PrivyClient | null = null

export const getPrivyClient = (): PrivyClient => {
  if (privyClient) return privyClient

  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID
  const appSecret = process.env.PRIVY_APP_SECRET

  if (!appId || !appSecret) {
    throw new Error('Missing NEXT_PUBLIC_PRIVY_APP_ID or PRIVY_APP_SECRET')
  }

  privyClient = new PrivyClient(appId, appSecret)
  return privyClient
}
