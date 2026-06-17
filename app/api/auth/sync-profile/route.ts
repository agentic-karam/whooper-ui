import { NextResponse } from 'next/server'
import { syncProfileSchema } from '@/lib/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireProfile } from '@/server/auth'

export const POST = async (request: Request) => {
  try {
    const body = await parseJsonBody<unknown>(request)
    const syncData = syncProfileSchema.parse(body)
    const profile = await requireProfile(request, syncData)

    return NextResponse.json({ profile })
  } catch (error) {
    return handleApiError(error)
  }
}
