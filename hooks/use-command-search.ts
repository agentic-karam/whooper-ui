'use client'

import { useEffect, useState } from 'react'
import type { TaskStatus } from '@/lib/shared'
import { createBrowserClient } from '@/lib/supabase/client'
import { useDebouncedValue } from '@/hooks/use-debounced-value'

const MARKETPLACE_STATUSES: TaskStatus[] = [
  'open',
  'funded',
  'accepted',
  'submitted',
  'reviewed',
  'released',
  'disputed',
]

export type SearchResultItem = {
  id: string
  type: 'task' | 'business'
  label: string
  description: string
  href: string
}

const escapeIlike = (value: string) => value.replace(/[%_\\]/g, '\\$&')

const toPattern = (query: string) => `%${escapeIlike(query)}%`

type TaskSearchRow = {
  id: string
  title: string
  category: string
  business: { display_name: string | null } | null
}

type BusinessSearchRow = {
  id: string
  display_name: string | null
}

export const useCommandSearch = (query: string, enabled: boolean) => {
  const debouncedQuery = useDebouncedValue(query.trim(), 300)
  const [results, setResults] = useState<SearchResultItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isPending = enabled && query.trim().length > 0 && query.trim() !== debouncedQuery

  useEffect(() => {
    if (!enabled || debouncedQuery.length === 0) {
      setResults([])
      setIsLoading(false)
      setError(null)
      return
    }

    let cancelled = false

    const search = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const supabase = createBrowserClient()
        const pattern = toPattern(debouncedQuery)

        const [tasksByTitle, tasksByBusiness, businessesResult] = await Promise.all([
          supabase
            .from('tasks')
            .select(
              'id, title, category, business:profiles!tasks_business_id_fkey(display_name)',
            )
            .in('status', MARKETPLACE_STATUSES)
            .ilike('title', pattern)
            .order('created_at', { ascending: false })
            .limit(8),
          supabase
            .from('tasks')
            .select(
              'id, title, category, business:profiles!tasks_business_id_fkey!inner(display_name)',
            )
            .in('status', MARKETPLACE_STATUSES)
            .ilike('business.display_name', pattern)
            .order('created_at', { ascending: false })
            .limit(8),
          supabase
            .from('profiles')
            .select('id, display_name')
            .eq('role', 'business')
            .ilike('display_name', pattern)
            .order('trust_score', { ascending: false })
            .limit(5),
        ])

        if (cancelled) return

        if (tasksByTitle.error) throw tasksByTitle.error
        if (tasksByBusiness.error) throw tasksByBusiness.error
        if (businessesResult.error) throw businessesResult.error

        const taskItems: SearchResultItem[] = []
        const seenTaskIds = new Set<string>()
        const mergedTasks = [
          ...(tasksByTitle.data ?? []) as TaskSearchRow[],
          ...(tasksByBusiness.data ?? []) as TaskSearchRow[],
        ]

        for (const task of mergedTasks) {
          if (seenTaskIds.has(task.id)) continue
          seenTaskIds.add(task.id)

          const businessName = task.business?.display_name ?? 'Verified Business'

          taskItems.push({
            id: `task-${task.id}`,
            type: 'task',
            label: task.title,
            description: `${task.category} · ${businessName}`,
            href: `/tasks/${task.id}`,
          })
        }

        const businessItems: SearchResultItem[] = (
          (businessesResult.data ?? []) as BusinessSearchRow[]
        ).map((business) => ({
          id: `business-${business.id}`,
          type: 'business',
          label: business.display_name ?? 'Business',
          description: 'View business profile',
          href: `/profile/${business.id}`,
        }))

        setResults([...taskItems, ...businessItems])
      } catch (searchError) {
        if (cancelled) return
        setResults([])
        setError(
          searchError instanceof Error ? searchError.message : 'Search failed',
        )
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void search()

    return () => {
      cancelled = true
    }
  }, [debouncedQuery, enabled])

  return {
    results,
    debouncedQuery,
    isSearching: isPending || isLoading,
    error,
  }
}
