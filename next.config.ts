import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['frosted-ui', '@privy-io/react-auth'],
  compiler: {
    styledComponents: true,
  },
}

export default nextConfig
