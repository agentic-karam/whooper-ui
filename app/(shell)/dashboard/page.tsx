'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePrivy } from '@privy-io/react-auth'
import { SignInRequired } from '@/components/auth/sign-in-required'
import { useProfileStore } from '@/stores/profile-store'

export default function DashboardRedirectPage() {
  const router = useRouter()
  const { authenticated, ready, login } = usePrivy()
  const { activeProfile, selectedRole } = useProfileStore()

  const role = activeProfile?.role ?? selectedRole

  useEffect(() => {
    if (!ready || !authenticated) return
    if (role === 'business') {
      router.replace('/dashboard/business')
    } else if (role === 'worker') {
      router.replace('/dashboard/worker')
    }
  }, [ready, authenticated, role, router])

  if (!ready || (authenticated && role)) {
    return (
      <div className="flex flex-1 items-center justify-center py-24">
        <div className="size-8 animate-spin rounded-full border-2 border-[var(--whop-orange)] border-t-transparent" />
      </div>
    )
  }

  if (!authenticated) {
    return <SignInRequired onConnect={login} variant="worker" />
  }

  return (
    <div className="flex flex-1 items-center justify-center py-24">
      <div className="size-8 animate-spin rounded-full border-2 border-[var(--whop-orange)] border-t-transparent" />
    </div>
  )
}
