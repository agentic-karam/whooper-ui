'use client'

import { cn } from '@/lib/utils'

type LandingBackgroundProps = {
  className?: string
  variant?: 'default' | 'subtle'
}

export const LandingBackground = ({
  className,
  variant = 'default',
}: LandingBackgroundProps) => {
  const intensity = variant === 'subtle' ? 0.65 : 1

  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
    >
      <div className="absolute inset-0 bg-[#06060a]" />

      <div
        className="absolute inset-0"
        style={{
          opacity: intensity,
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(250,70,22,0.11), transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          opacity: intensity,
          background:
            'radial-gradient(ellipse 55% 45% at 50% 40%, rgba(255,92,46,0.07), transparent 65%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          opacity: intensity * 0.8,
          background:
            'radial-gradient(ellipse 50% 40% at 88% 82%, rgba(250,70,22,0.08), transparent 60%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 25%, black 20%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 65% at 50% 25%, black 20%, transparent 75%)',
        }}
      />
    </div>
  )
}
