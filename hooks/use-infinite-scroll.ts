'use client'

import { useCallback, useEffect, useRef } from 'react'

type UseInfiniteScrollOptions = {
  canLoadMore: boolean
  isLoadingMore: boolean
  itemCount: number
}

export const useInfiniteScroll = (
  loadMore: () => void,
  { canLoadMore, isLoadingMore, itemCount }: UseInfiniteScrollOptions,
) => {
  const sentinelRef = useRef<HTMLDivElement>(null)
  const loadMoreRef = useRef(loadMore)
  const canLoadMoreRef = useRef(canLoadMore)
  const isLoadingMoreRef = useRef(isLoadingMore)

  loadMoreRef.current = loadMore
  canLoadMoreRef.current = canLoadMore
  isLoadingMoreRef.current = isLoadingMore

  const tryLoadMore = useCallback(() => {
    if (!canLoadMoreRef.current || isLoadingMoreRef.current) return
    loadMoreRef.current()
  }, [])

  const isSentinelNearViewport = useCallback(() => {
    const node = sentinelRef.current
    if (!node) return false
    const rect = node.getBoundingClientRect()
    return rect.top <= window.innerHeight + 320
  }, [])

  useEffect(() => {
    const node = sentinelRef.current
    if (!node || !canLoadMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          tryLoadMore()
        }
      },
      { root: null, rootMargin: '320px 0px', threshold: 0 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [tryLoadMore, canLoadMore, itemCount])

  useEffect(() => {
    if (isLoadingMore || !canLoadMore) return
    if (!isSentinelNearViewport()) return
    tryLoadMore()
  }, [isLoadingMore, canLoadMore, itemCount, tryLoadMore, isSentinelNearViewport])

  return sentinelRef
}
