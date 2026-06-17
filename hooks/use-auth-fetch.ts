'use client'

import { useCallback } from 'react'
import { usePrivy } from '@privy-io/react-auth'

export const useAuthFetch = () => {
  const { getAccessToken } = usePrivy()

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      const token = await getAccessToken()
      if (!token) {
        throw new Error('Not authenticated')
      }

      const headers = new Headers(options.headers)
      if (!headers.has('Content-Type') && options.body) {
        headers.set('Content-Type', 'application/json')
      }
      headers.set('Authorization', `Bearer ${token}`)

      return fetch(url, { ...options, headers })
    },
    [getAccessToken]
  )

  return authFetch
}
