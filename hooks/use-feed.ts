'use client'

import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { LiveFeedItem, TaskEvent } from '@/lib/shared'
import { EVENT_LABELS } from '@/lib/constants'
import { createBrowserClient } from '@/lib/supabase/client'
import { useFeedStore } from '@/stores/feed-store'

const mapEventToFeedItem = (event: TaskEvent): LiveFeedItem => ({
  id: event.id,
  event_type: event.event_type,
  message: EVENT_LABELS[event.event_type] ?? event.event_type.replace(/_/g, ' '),
  timestamp: event.created_at,
  metadata: {
    ...event.metadata,
    task_id: event.task_id,
    actor_id: event.actor_id,
  },
})

export const feedKeys = {
  all: ['live-feed'] as const,
}

export const useLiveFeed = () => {
  const liveFeedItems = useFeedStore((state) => state.liveFeedItems)
  const setFeedItems = useFeedStore((state) => state.setFeedItems)
  const addFeedItem = useFeedStore((state) => state.addFeedItem)

  const query = useQuery({
    queryKey: feedKeys.all,
    queryFn: async () => {
      const supabase = createBrowserClient()
      const { data, error } = await supabase
        .from('task_events')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error

      const items = (data ?? []).map((event) =>
        mapEventToFeedItem(event as TaskEvent)
      )
      setFeedItems(items)
      return items
    },
  })

  useEffect(() => {
    const supabase = createBrowserClient()

    const channel = supabase
      .channel('task-events-live')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'task_events' },
        (payload) => {
          const event = payload.new as TaskEvent
          addFeedItem(mapEventToFeedItem(event))
        }
      )
      .subscribe()

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [addFeedItem])

  return {
    items: liveFeedItems,
    isLoading: query.isLoading,
    error: query.error,
  }
}
