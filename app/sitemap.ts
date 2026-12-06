import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/mdx'
import { getAllCurriculumModules } from '@/lib/curriculum'
import { SITE_CONFIG } from '@/lib/site-config'

const BASE = SITE_CONFIG.siteUrl
const LAST_CONTENT_OVERHAUL = new Date('2026-12-06T00:00:00Z')

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const unlockedModules = getAllCurriculumModules().filter(m => m.frontmatter.unlocked)

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: LAST_CONTENT_OVERHAUL, changeFrequency: 'weekly', priority: 1 },
    {
      url: `${BASE}/courses`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE}/blog`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'weekly',
      priority: 0.92,
    },
    {
      url: `${BASE}/work-with-me`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/teaching`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'monthly',
      priority: 0.88,
    },
    {
      url: `${BASE}/sovereign-stack`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/about`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/contact`,
      lastModified: new Date('2026-11-01T00:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ]

  const postRoutes: MetadataRoute.Sitemap = posts.map(post => {
    const pubTime = new Date(post.publishedDate).getTime()
    const modDate =
      pubTime > LAST_CONTENT_OVERHAUL.getTime() ? new Date(post.publishedDate) : LAST_CONTENT_OVERHAUL
    return {
      url: `${BASE}/blog/${post.slug}`,
      lastModified: modDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    }
  })

  const curriculumRoutes: MetadataRoute.Sitemap = unlockedModules.map(mod => ({
    url: `${BASE}/courses/${mod.slug}`,
    lastModified: LAST_CONTENT_OVERHAUL,
    changeFrequency: 'weekly',
    priority: 0.88,
  }))

  return [...staticRoutes, ...curriculumRoutes, ...postRoutes]
}
