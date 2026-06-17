import { create } from 'zustand'
import type { LiveFeedItem } from '@/lib/shared'

interface FeedState {
  liveFeedItems: LiveFeedItem[]
  addFeedItem: (item: LiveFeedItem) => void
  setFeedItems: (items: LiveFeedItem[]) => void
}

export const useFeedStore = create<FeedState>((set) => ({
  liveFeedItems: [],
  addFeedItem: (item) =>
    set((state) => ({
      liveFeedItems: [item, ...state.liveFeedItems].slice(0, 100),
    })),
  setFeedItems: (items) => set({ liveFeedItems: items }),
}))
