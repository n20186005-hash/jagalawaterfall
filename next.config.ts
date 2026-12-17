import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  // This site uses JSON catalogs without extraction. Resolve the request
  // module directly so loading the config needs no extraction compiler.
  webpack(config) {
    config.resolve.alias['next-intl/config'] = path.resolve(config.context, 'src/i18n/request.ts');
    return config;
  },
  images: {
    remotePatterns: [
      { protocol: 'https' as const, hostname: 'images.unsplash.com' },
    ],
  },
};

export default nextConfig;
