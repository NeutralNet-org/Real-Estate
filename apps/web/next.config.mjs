/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
    ],
  },
  async redirects() {
    return [
      {
        source: '/wp-content/listings',
        destination: '/tenant/demo/properties',
        permanent: true,
      },
      {
        source: '/old-properties/:slug*',
        destination: '/tenant/demo/properties',
        permanent: true,
      },
      {
        source: '/category/market-updates',
        destination: '/tenant/demo/blog',
        permanent: true,
      },
      {
        source: '/contact-us',
        destination: '/tenant/demo/contact',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
