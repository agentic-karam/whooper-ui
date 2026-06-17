import type { Profile, SyncProfileInput } from '@/lib/shared'
import { getPrivyClient } from '@/lib/privy'
import { createServerClient } from '@/lib/supabase/server'
import type { ProfileRow } from '@/lib/supabase/types'

export class AuthError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message)
    this.name = 'AuthError'
  }
}

export type VerifiedAuth = {
  privyUserId: string
  walletAddress: string
}

const mapProfileRow = (row: ProfileRow): Profile => ({
  id: row.id,
  privy_user_id: row.privy_user_id,
  wallet_address: row.wallet_address,
  role: row.role,
  display_name: row.display_name,
  avatar_url: row.avatar_url,
  bio: row.bio,
  trust_score: Number(row.trust_score),
  total_earned: Number(row.total_earned),
  total_spent: Number(row.total_spent),
  created_at: row.created_at,
  updated_at: row.updated_at,
})

const extractWalletAddress = (
  linkedAccounts: Array<{ type: string; address?: string }>
): string | null => {
  const walletAccount = linkedAccounts.find((account) => account.type === 'wallet')
  if (!walletAccount?.address) return null
  return walletAccount.address
}

export const verifyAuth = async (request: Request): Promise<VerifiedAuth | null> => {
  const authHeader = request.headers.get('authorization')
  if (!authHeader?.startsWith('Bearer ')) return null

  const token = authHeader.slice('Bearer '.length).trim()
  if (!token) return null

  try {
    const privy = getPrivyClient()
    const claims = await privy.verifyAuthToken(token)
    const user = await privy.getUser(claims.userId)
    const walletAddress = extractWalletAddress(user.linkedAccounts)

    if (!walletAddress) return null

    return {
      privyUserId: claims.userId,
      walletAddress,
    }
  } catch {
    return null
  }
}

export const getOrCreateProfile = async (
  privyUserId: string,
  walletAddress: string,
  syncData?: SyncProfileInput
): Promise<Profile> => {
  const supabase = createServerClient()

  const { data: existing, error: fetchError } = await supabase
    .from('profiles')
    .select('*')
    .eq('privy_user_id', privyUserId)
    .maybeSingle()

  if (fetchError) {
    throw new AuthError(500, fetchError.message)
  }

  if (existing) {
    const updates: Partial<ProfileRow> = {}

    if (syncData?.display_name !== undefined) {
      updates.display_name = syncData.display_name
    }
    if (syncData?.avatar_url !== undefined) {
      updates.avatar_url = syncData.avatar_url
    }
    if (syncData?.bio !== undefined) {
      updates.bio = syncData.bio
    }
    if (syncData?.role !== undefined) {
      updates.role = syncData.role
    }

    if (Object.keys(updates).length === 0) {
      return mapProfileRow(existing)
    }

    const { data: updated, error: updateError } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', existing.id)
      .select('*')
      .single()

    if (updateError || !updated) {
      throw new AuthError(500, updateError?.message ?? 'Failed to update profile')
    }

    return mapProfileRow(updated)
  }

  const role = syncData?.role ?? 'worker'

  const { data: created, error: createError } = await supabase
    .from('profiles')
    .insert({
      privy_user_id: privyUserId,
      wallet_address: walletAddress,
      role,
      display_name: syncData?.display_name ?? null,
      avatar_url: syncData?.avatar_url ?? null,
      bio: syncData?.bio ?? null,
    })
    .select('*')
    .single()

  if (createError || !created) {
    throw new AuthError(500, createError?.message ?? 'Failed to create profile')
  }

  return mapProfileRow(created)
}

export const requireProfile = async (
  request: Request,
  syncData?: SyncProfileInput
): Promise<Profile> => {
  const auth = await verifyAuth(request)
  if (!auth) {
    throw new AuthError(401, 'Unauthorized')
  }

  return getOrCreateProfile(auth.privyUserId, auth.walletAddress, syncData)
}

export const requireBusinessProfile = async (request: Request): Promise<Profile> => {
  const profile = await requireProfile(request)
  if (profile.role !== 'business') {
    throw new AuthError(403, 'Business account required')
  }
  return profile
}

export const requireWorkerProfile = async (request: Request): Promise<Profile> => {
  const profile = await requireProfile(request)
  if (profile.role !== 'worker') {
    throw new AuthError(403, 'Worker account required')
  }
  return profile
}
