import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AppProviders } from '@/components/providers/app-providers'
import { APP_LOGO_SRC, APP_NAME } from '@/lib/constants'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: APP_NAME,
  description:
    'Businesses fund work. Workers complete it. AI reviews it. Crypto settles it. The AI-verified task marketplace.',
  icons: {
    icon: APP_LOGO_SRC,
    apple: APP_LOGO_SRC,
  },
  openGraph: {
    title: APP_NAME,
    description: 'The operating system for earning online.',
    type: 'website',
  },
}

export const dynamic = 'force-dynamic'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} dark h-full antialiased`}
      style={{ colorScheme: 'dark' }}
      suppressHydrationWarning
    >
      <body
        className={`${inter.className} flex min-h-full flex-col bg-[#0a0a0a] font-sans text-[#eeeeee]`}
      >
        <AppProviders>{children}</AppProviders>
        <Analytics />
      </body>
    </html>
  )
}
