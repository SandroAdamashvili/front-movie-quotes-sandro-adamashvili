import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  devIndicators: false,
  images: {
    domains: [
      'lh3.googleusercontent.com',
      'localhost',
      'dummyimage.com',
      'movie-quotes.sandro-adamashvili.redberryinternship.ge',
    ],
  },
  i18n: {
    locales: ['en', 'ka'],
    defaultLocale: 'en',
  },
};

export default nextConfig;
