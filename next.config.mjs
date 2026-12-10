/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Old Webflow template pages (placeholder content) that are still in Google's index.
  async redirects() {
    return [
      { source: '/about', destination: '/', permanent: true },
      { source: '/blog', destination: '/', permanent: true },
      { source: '/projects', destination: '/', permanent: true },
      { source: '/styleguide', destination: '/', permanent: true },
      { source: '/work/:path*', destination: '/', permanent: true },
      { source: '/tickets', destination: '/events', permanent: true },
      { source: '/tickets/:path*', destination: '/events', permanent: true },
    ]
  },
}

export default nextConfig
