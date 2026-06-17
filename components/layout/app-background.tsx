'use client'

import { cn } from '@/lib/utils'

type AppBackgroundProps = {
  className?: string
}

export const AppBackground = ({ className }: AppBackgroundProps) => {
  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
    >
      <div className="absolute inset-0 bg-[#06060a]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(250,70,22,0.1),transparent_70%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_40%,rgba(255,92,46,0.07),transparent_65%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_12%_88%,rgba(250,70,22,0.06),transparent_60%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_88%_82%,rgba(250,70,22,0.09),transparent_60%)]" />

      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 25%, black 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 65% at 50% 25%, black 20%, transparent 75%)',
        }}
      />
    </div>
  )
}
