import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  devIndicators: false,
  images: {
    domains: process.env.NEXT_PUBLIC_IMAGE_DOMAINS?.split(',') || [],
  },
  i18n: {
    locales: ['en', 'ka'],
    defaultLocale: 'en',
  },
};

export default nextConfig;
