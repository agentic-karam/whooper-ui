'use client'

import { useQuery } from '@tanstack/react-query'
import type { Profile, SkillScore } from '@/lib/shared'
import { createBrowserClient } from '@/lib/supabase/client'

export const profileKeys = {
  all: ['profiles'] as const,
  detail: (id: string) => [...profileKeys.all, id] as const,
  skills: (profileId: string) =>
    [...profileKeys.all, profileId, 'skills'] as const,
}

export const useProfile = (id: string | undefined) => {
  return useQuery({
    queryKey: profileKeys.detail(id ?? ''),
    enabled: Boolean(id),
    queryFn: async () => {
      const supabase = createBrowserClient()
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', id!)
        .single()

      if (error) throw error
      return data as Profile
    },
  })
}

export const useSkillScores = (profileId: string | undefined) => {
  return useQuery({
    queryKey: profileKeys.skills(profileId ?? ''),
    enabled: Boolean(profileId),
    queryFn: async () => {
      const supabase = createBrowserClient()
      const { data, error } = await supabase
        .from('skill_scores')
        .select('*')
        .eq('profile_id', profileId!)
        .order('score', { ascending: false })

      if (error) throw error
      return (data ?? []) as SkillScore[]
    },
  })
}
