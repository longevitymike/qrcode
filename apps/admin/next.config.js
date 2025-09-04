const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for Cloudflare Pages
  output: process.env.CLOUDFLARE_BUILD === 'true' ? 'export' : 'standalone',
  images: {
    unoptimized: process.env.CLOUDFLARE_BUILD === 'true',
  },
  transpilePackages: ['@yp/shared', '@yp/db', '@yp/qrgen'],
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_CONVEX_URL: process.env.NEXT_PUBLIC_CONVEX_URL,
  },
  experimental: {
    // Fix for Next.js 15 client reference manifest error
    clientRouterFilter: true,
    clientRouterFilterRedirects: true,
  },
  webpack: (config, { isServer }) => {
    // Add alias for Convex generated files
    config.resolve.alias = {
      ...config.resolve.alias,
      '@convex': path.resolve(__dirname, '../../convex'),
    };
    
    // Fix for client reference manifest
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    
    return config;
  },
}

module.exports = nextConfig