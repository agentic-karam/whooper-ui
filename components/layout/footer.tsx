import Link from 'next/link'
import { Separator, Text } from 'frosted-ui'
import { Github, Twitter } from 'lucide-react'
import { APP_NAME } from '@/lib/constants'

export const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer id="site-footer" className="mt-auto border-t border-white/5 bg-[#08080c]/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Text size="2" color="gray">
          © {year} {APP_NAME}. Escrow-powered task marketplace.
        </Text>

        <div className="flex items-center gap-6">
          <Link href="/marketplace" className="cursor-pointer text-sm text-white/50 transition-colors hover:text-white">
            Marketplace
          </Link>
          <Link href="/dashboard" className="cursor-pointer text-sm text-white/50 transition-colors hover:text-white">
            Dashboard
          </Link>
          <Separator orientation="vertical" className="h-4" />
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer text-white/40 transition-colors hover:text-white"
            aria-label="Twitter"
          >
            <Twitter className="size-4" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer text-white/40 transition-colors hover:text-white"
            aria-label="GitHub"
          >
            <Github className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
