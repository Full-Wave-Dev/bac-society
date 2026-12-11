import type { MetadataRoute } from 'next'

const BASE = 'https://www.bacchanaliansociety.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/events', '/gallery', '/contact'].map((path) => ({
    url: `${BASE}${path === '/' ? '' : path}`,
  }))
}
