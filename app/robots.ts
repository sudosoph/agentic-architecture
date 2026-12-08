import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/keystatic/', '/studio/', '/ingest', '/blog?*'],
      },
    ],
    sitemap: 'https://agenticarchitect.ai/sitemap.xml',
    host: 'https://agenticarchitect.ai',
  }
}
