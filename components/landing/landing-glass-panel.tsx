'use client'

import { cn } from '@/lib/utils'
import { glassPanelClass } from '@/lib/landing/tokens'

type LandingGlassPanelProps = {
  children: React.ReactNode
  className?: string
}

export const LandingGlassPanel = ({ children, className }: LandingGlassPanelProps) => (
  <div className={cn(glassPanelClass, className)}>
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] p-px"
      style={{
        background:
          'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 50%, rgba(250,70,22,0.2) 100%)',
      }}
    >
      <div className="size-full rounded-[calc(1.5rem-1px)] bg-[#0d0d12]/75 backdrop-blur-2xl" />
    </div>
    <div className="relative z-10">{children}</div>
  </div>
)
