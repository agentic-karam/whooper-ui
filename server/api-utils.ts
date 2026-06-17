import { NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { AuthError } from '@/server/auth'
import { AIServiceError } from '@/lib/ai-client'
import { EscrowVerificationError } from '@/server/escrow-verification'

export const handleApiError = (error: unknown) => {
  if (error instanceof AuthError) {
    return NextResponse.json({ error: error.message }, { status: error.status })
  }

  if (error instanceof EscrowVerificationError) {
    return NextResponse.json({ error: error.message }, { status: error.status })
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      { error: 'Validation failed', details: error.flatten() },
      { status: 400 }
    )
  }

  if (error instanceof AIServiceError) {
    return NextResponse.json({ error: error.message }, { status: error.status })
  }

  if (error instanceof Error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
}

export const parseJsonBody = async <T>(request: Request): Promise<T> => {
  try {
    return (await request.json()) as T
  } catch {
    throw new AuthError(400, 'Invalid JSON body')
  }
}
