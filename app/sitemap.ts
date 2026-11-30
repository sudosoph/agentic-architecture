import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/mdx'
import { getAllGuides } from '@/lib/guides'
import { getAllCurriculumModules } from '@/lib/curriculum'
import { getBswHandouts } from '@/lib/bsw-manifest.generated'
import { SITE_CONFIG } from '@/lib/site-config'

const BASE = SITE_CONFIG.siteUrl
const LAST_CONTENT_OVERHAUL = new Date('2026-11-30T00:00:00Z')
const STATIC_BASELINE = new Date('2026-11-28T00:00:00Z')

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const guides = getAllGuides()
  const allModules = getAllCurriculumModules()
  const bswHandouts = getBswHandouts()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: LAST_CONTENT_OVERHAUL, changeFrequency: 'weekly', priority: 1 },
    {
      url: `${BASE}/what-is-an-agentic-architect`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE}/sovereign-stack`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'weekly',
      priority: 0.92,
    },
    {
      url: `${BASE}/courses`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'weekly',
      priority: 0.92,
    },
    {
      url: `${BASE}/academy`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${BASE}/masterclass`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${BASE}/starter-kit`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'monthly',
      priority: 0.88,
    },
    {
      url: `${BASE}/work-with-me`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/fractional-ai-cto`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE}/research`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${BASE}/teaching`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'monthly',
      priority: 0.88,
    },
    {
      url: `${BASE}/boulder`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/blog`,
      lastModified: LAST_CONTENT_OVERHAUL,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE}/stack`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/guides`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE}/bsw`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE}/bsw/tutorial`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/bsw/setup`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.65,
    },
    {
      url: `${BASE}/bsw/templates`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.65,
    },
    {
      url: `${BASE}/bsw/handouts`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.65,
    },
    {
      url: `${BASE}/about`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/now`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/sponsor`,
      lastModified: STATIC_BASELINE,
      changeFrequency: 'monthly',
      priority: 0.65,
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

  const guideRoutes: MetadataRoute.Sitemap = guides.map(guide => ({
    url: `${BASE}/guides/${guide.slug}`,
    lastModified: STATIC_BASELINE,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const curriculumRoutes: MetadataRoute.Sitemap = allModules.map(mod => ({
    url: `${BASE}/courses/${mod.slug}`,
    lastModified: LAST_CONTENT_OVERHAUL,
    changeFrequency: 'weekly',
    priority: mod.frontmatter.unlocked ? 0.88 : 0.8,
  }))

  const handoutRoutes: MetadataRoute.Sitemap = bswHandouts.map(handout => ({
    url: `${BASE}/bsw/handouts/${handout.slug}`,
    lastModified: STATIC_BASELINE,
    changeFrequency: 'monthly',
    priority: 0.65,
  }))

  return [...staticRoutes, ...curriculumRoutes, ...postRoutes, ...guideRoutes, ...handoutRoutes]
}
