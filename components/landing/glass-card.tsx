import { cn } from '@/lib/utils'
import { glassCardClass } from '@/lib/landing/tokens'

type GlassCardProps = {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
  as?: 'div' | 'article' | 'section'
  hover?: boolean
}

const paddingMap = {
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-8',
}

export const GlassCard = ({
  children,
  className,
  padding = 'md',
  as: Tag = 'div',
  hover = false,
}: GlassCardProps) => (
  <Tag
    className={cn(
      glassCardClass,
      paddingMap[padding],
      hover &&
        'cursor-pointer transition-colors hover:border-[var(--whop-orange)]/25 hover:bg-[#0d0d12]/85',
      className,
    )}
  >
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-80"
      style={{
        background:
          'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 50%, rgba(250,70,22,0.16) 100%)',
        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        maskComposite: 'exclude',
        WebkitMaskComposite: 'xor',
        padding: '1px',
      }}
    />
    <div className="relative z-10">{children}</div>
  </Tag>
)
