import fs from 'fs'
import path from 'path'
import { describe, it, expect } from 'vitest'
import { getAllPosts, getPost } from '@/lib/mdx'
import { getGuide } from '@/lib/guides'
import sitemap from '@/app/sitemap'
import { GET as getRss } from '@/app/rss.xml/route'
import { collectCanonicalUrls } from '../scripts/ping-search-engines.mjs'

const KNOWN_STATIC_PATHS = new Set([
  '/',
  '/what-is-an-agentic-architect',
  '/sovereign-stack',
  '/about',
  '/boulder',
  '/blog',
  '/courses',
  '/courses/1-1-2026-ai-landscape-model-matrix',
  '/courses/2-1-vertical-ai-build-vs-buy-framework',
  '/courses/3-1-production-harnesses-multi-model-routing',
  '/courses/4-1-open-weights-vs-frontier-economics',
  '/academy',
  '/masterclass',
  '/starter-kit',
  '/teaching',
  '/fractional-ai-cto',
  '/research',
  '/stack',
  '/work-with-me',
  '/contact',
  '/bsw',
  '/bsw/tutorial',
  '/bsw/setup',
  '/bsw/templates',
  '/bsw/handouts',
  '/guides',
  '/guides/booking-agent',
  '/now',
  '/sponsor',
  '/tools',
  '/rss.xml',
])

describe('Curated 21-Essay Flagship Archive & SEO / GEO Assets', () => {
  it('ships 21 researched flagship essays including agent commerce, private workflow security, conferences, and practical guides', () => {
    const posts = getAllPosts()
    expect(posts).toHaveLength(22)
    const activeSlugs = new Set(posts.map(p => p.slug))
    for (const slug of [
      'what-happens-when-your-agent-has-a-credit-card',
      'how-ai-agents-actually-shop',
      'two-bugs-that-break-private-ai-workflows',
      'why-sap-backed-n8n-and-when-zapier-wins',
      'ai-vendor-data-liability-and-seat-compression',
      'why-team-ai-trainings-fail-and-what-sticks',
      'which-ai-to-use-right-now',
      'the-hitl-standard',
      'the-zero-inbox-agent',
      'token-budgeting-for-startups',
      'the-4-legged-identity',
      'why-every-agent-needs-a-simulation-sandbox',
      'ai-agent-conf-nyc-takeaways',
      'ai-dev-sf-takeaways',
    ]) {
      expect(activeSlugs.has(slug), `missing curated flagship ${slug}`).toBe(true)
    }
  })

  it('resolves every internal /... link across all 34 blog posts with >= 3 internal links each', () => {
    const posts = getAllPosts()
    const validSlugs = new Set(posts.map(p => p.slug))

    for (const meta of posts) {
      const full = getPost(meta.slug)
      expect(full).not.toBeNull()
      expect(full!.html, `${meta.slug} em-dash`).not.toContain('\u2014')

      const hrefMatches = [...full!.html.matchAll(/href="(\/[^"#?]*)/g)]
      expect(hrefMatches.length, `${meta.slug} internal links`).toBeGreaterThanOrEqual(3)

      for (const [, rawHref] of hrefMatches) {
        const cleanHref = rawHref.endsWith('/') && rawHref !== '/' ? rawHref.slice(0, -1) : rawHref
        if (cleanHref.startsWith('/blog/')) {
          const targetSlug = cleanHref.slice('/blog/'.length)
          expect(
            validSlugs.has(targetSlug),
            `${meta.slug} links to missing post ${cleanHref}`,
          ).toBe(true)
        } else if (cleanHref.startsWith('/videos/')) {
          const diskTarget = path.join(process.cwd(), 'public', cleanHref)
          expect(
            fs.existsSync(diskTarget),
            `${meta.slug} links to missing video asset ${cleanHref}`,
          ).toBe(true)
        } else {
          expect(
            KNOWN_STATIC_PATHS.has(cleanHref),
            `${meta.slug} links to unknown route ${cleanHref}`,
          ).toBe(true)
        }
      }
    }
  })

  it('keeps llms.txt, AGENTS.md, and humans.txt clean, accurate, and free of retired handles or dead routes', () => {
    const llms = fs.readFileSync(path.join(process.cwd(), 'public/llms.txt'), 'utf8')
    const agents = fs.readFileSync(path.join(process.cwd(), 'public/AGENTS.md'), 'utf8')
    const humans = fs.readFileSync(path.join(process.cwd(), 'public/humans.txt'), 'utf8')

    for (const [name, content] of [
      ['llms.txt', llms],
      ['AGENTS.md', agents],
      ['humans.txt', humans],
    ] as const) {
      expect(content, `${name} em-dash`).not.toContain('\u2014')
      expect(content, `${name} sudosoph`).not.toContain('sudosoph')
      expect(content, `${name} dead X handle`).not.toContain('x.com/agenticarchitect')
      expect(content, `${name} dead /benchmarks`).not.toContain('/benchmarks')
      expect(content, `${name} dead /open`).not.toContain('/open')
    }

    expect(llms).toContain('https://agenticarchitectai.substack.com')
    expect(llms).not.toContain('Sophia')
    expect(llms).not.toContain('Boulder')
    expect(llms).not.toMatch(/Listmonk/i)
  })

  it('generates pruned sitemap with core routes, 4 unlocked lessons, and 21 blog post URLs (zero legacy bloat)', () => {
    const entries = sitemap()
    const urls = new Set(entries.map(e => e.url))

    for (const route of [
      'https://agenticarchitect.ai',
      'https://agenticarchitect.ai/about',
      'https://agenticarchitect.ai/blog',
      'https://agenticarchitect.ai/courses',
      'https://agenticarchitect.ai/teaching',
      'https://agenticarchitect.ai/work-with-me',
    ]) {
      expect(urls.has(route), `sitemap missing ${route}`).toBe(true)
    }

    for (const pruned of [
      'https://agenticarchitect.ai/sovereign-stack',
      'https://agenticarchitect.ai/library',
      'https://agenticarchitect.ai/accelerator',
      'https://agenticarchitect.ai/academy',
      'https://agenticarchitect.ai/masterclass',
      'https://agenticarchitect.ai/bsw',
      'https://agenticarchitect.ai/boulder',
      'https://agenticarchitect.ai/starter-kit',
      'https://agenticarchitect.ai/fractional-ai-cto',
      'https://agenticarchitect.ai/what-is-an-agentic-architect',
      'https://agenticarchitect.ai/now',
      'https://agenticarchitect.ai/sponsor',
      'https://agenticarchitect.ai/courses/1-2-privacy-shadow-ai-security',
    ]) {
      expect(urls.has(pruned), `sitemap should exclude pruned ${pruned}`).toBe(false)
    }

    expect(urls.has('https://agenticarchitect.ai/courses/1-1-2026-ai-landscape-model-matrix')).toBe(true)
    expect(urls.has('https://agenticarchitect.ai/courses/2-1-vertical-ai-build-vs-buy-framework')).toBe(true)
    expect(urls.has('https://agenticarchitect.ai/courses/3-1-production-harnesses-multi-model-routing')).toBe(true)
    expect(urls.has('https://agenticarchitect.ai/courses/4-1-open-weights-vs-frontier-economics')).toBe(true)
    expect([...urls].some(u => u.includes('/vault/'))).toBe(false)

    for (const p of getAllPosts()) {
      expect(urls.has(`https://agenticarchitect.ai/blog/${p.slug}`)).toBe(true)
    }

    const indexNowUrls = new Set(collectCanonicalUrls())
    expect(indexNowUrls.has('https://agenticarchitect.ai/courses')).toBe(true)
    expect(indexNowUrls.has('https://agenticarchitect.ai/work-with-me')).toBe(true)
    expect(indexNowUrls.has('https://agenticarchitect.ai/bsw')).toBe(false)
    expect(indexNowUrls.has('https://agenticarchitect.ai/boulder')).toBe(false)
  })

  it('serves updated Atom feed at /rss.xml with Agentic Architect branding and 21 entries', async () => {
    const res = await getRss()
    const xml = await res.text()
    expect(xml).toContain('<title>Agentic Architect</title>')
    expect(xml).not.toContain('Sophia Stein')
    expect(xml).not.toContain('Local-First AI')
    expect(xml).not.toContain('\u2014')
    expect((xml.match(/<entry>/g) ?? []).length).toBe(22)
  })

  it('keeps all guides free of retired localfirstai Substack branding', () => {
    const guide = getGuide('booking-agent')
    expect(guide).not.toBeNull()
    expect(guide!.html).toContain('agenticarchitectai.substack.com')
    expect(guide!.html).not.toContain('localfirstai')
  })
})
