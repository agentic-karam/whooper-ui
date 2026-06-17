'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePrivy } from '@privy-io/react-auth'
import { AppShell } from '@/components/layout/app-shell'
import { AppBackground } from '@/components/layout/app-background'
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

  if (!ready) {
    return (
      <div className="relative isolate flex min-h-screen items-center justify-center">
        <AppBackground />
        <div className="size-8 animate-spin rounded-full border-2 border-[var(--whop-orange)] border-t-transparent" />
      </div>
    )
  }

  if (!authenticated) {
    return (
      <AppShell>
        <SignInRequired onConnect={login} variant="worker" />
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="flex flex-1 items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-2 border-[var(--whop-orange)] border-t-transparent" />
      </div>
    </AppShell>
  )
}
