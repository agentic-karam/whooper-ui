import Image from 'next/image'
import { cn } from '@/lib/utils'
import { APP_LOGO_SRC, APP_NAME } from '@/lib/constants'

type AppLogoProps = {
  showWordmark?: boolean
  iconClassName?: string
  wordmarkClassName?: string
  className?: string
}

export const AppLogo = ({
  showWordmark = true,
  iconClassName,
  wordmarkClassName,
  className,
}: AppLogoProps) => (
  <span className={cn('flex items-center gap-2.5', className)}>
    <Image
      src={APP_LOGO_SRC}
      alt=""
      width={50}
      height={25}
      className={cn('h-[25px] w-[50px]', iconClassName)}
      priority
      aria-hidden={showWordmark}
    />
    {showWordmark && (
      <span className={cn('text-sm font-semibold text-[#eeeeee] sm:text-base', wordmarkClassName)}>
        {APP_NAME}
      </span>
    )}
  </span>
)
