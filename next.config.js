/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/chapter-one',
        destination: '/chapter-one.html',
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/the-map',
        destination: '/civic-noir',
        permanent: false,
      },
    ];
  },
};
module.exports = nextConfig;
