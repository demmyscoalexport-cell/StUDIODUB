import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@studiodub/database', '@studiodub/shared'],
  serverExternalPackages: [
    'better-auth',
    '@better-auth/core',
    '@better-auth/kysely-adapter',
    'kysely',
    'bullmq',
    'ioredis',
  ],
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
}

export default nextConfig
