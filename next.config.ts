import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  experimental: {
    // Avoid reusing stale CSS across development server restarts.
    turbopackFileSystemCacheForDev: false,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
