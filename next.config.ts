import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  devIndicators: false,
  images: {
    domains: ['lh3.googleusercontent.com', 'localhost'],
  },
};

export default nextConfig;
