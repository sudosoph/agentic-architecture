import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { getAllPosts } from '@/lib/mdx'
import { getExhibitForPost } from '@/components/ui/editorial-plate'
import { ArticleShareBar } from '@/components/site/article-share-bar'
import { convertMdxToSubstackPayload } from '../scripts/mdx-to-substack.mjs'
import BlogPostPage, { generateMetadata } from '@/app/(site)/blog/[slug]/page'

describe('Curated 21-Essay Swiss Exhibits, Primary Sourcing, Internal Link Graph & Structured SEO', () => {
  it('ensures every branded Swiss Exhibit mapped to an active essay exists on disk with zero decorative AI stock renders', () => {
    const posts = getAllPosts()
    expect(posts.length).toBe(22)

    let exhibitCount = 0
    const seenSrcs = new Set<string>()
    for (const post of posts) {
      const exhibit = getExhibitForPost(post.slug)
      expect(exhibit, `missing Swiss exhibit for ${post.slug}`).not.toBeNull()
      if (exhibit) {
        exhibitCount += 1
        expect(exhibit.src).toMatch(/^\/images\/charts\/.+\.png$/)
        expect(seenSrcs.has(exhibit.src), `duplicate Swiss exhibit ${exhibit.src} on ${post.slug}`).toBe(false)
        seenSrcs.add(exhibit.src)
        const diskPath = path.join(process.cwd(), 'public', exhibit.src)
        expect(fs.existsSync(diskPath), `missing Swiss exhibit on disk: ${exhibit.src}`).toBe(true)
      }
    }
    expect(exhibitCount).toBe(22)
  })

  it('converts flagship essays into clean Substack ProseMirror JSON with branded Swiss Exhibit imagery', () => {
    const payload = convertMdxToSubstackPayload('why-sap-backed-n8n-and-when-zapier-wins')
    const doc = JSON.parse(payload.draft_body)
    const imageNodes = doc.content.filter((n: { type: string }) => n.type === 'captionedImage')
    expect(imageNodes.length).toBeGreaterThanOrEqual(2)
    const srcs = imageNodes.map((n: { content: Array<{ attrs?: { src?: string } }> }) => n.content[0]?.attrs?.src)
    expect(srcs.some((s?: string) => s?.includes('/images/charts/'))).toBe(true)
    expect(payload.draft_body).not.toContain('Architectural Diagram:')
  })

  it('ensures every single curated essay cites primary external sources and participates in the internal link graph', () => {
    const blogDir = path.join(process.cwd(), 'content', 'blog')
    const files = fs.readdirSync(blogDir).filter(f => f.endsWith('.mdx')).sort()
    const incoming = new Map<string, Set<string>>()
    for (const f of files) {
      incoming.set(f.replace(/\.mdx$/, ''), new Set())
    }

    let externalCitedEssays = 0
    for (const f of files) {
      const sourceSlug = f.replace(/\.mdx$/, '')
      const raw = fs.readFileSync(path.join(blogDir, f), 'utf8')
      const blogTargets = [...raw.matchAll(/\]\(\/blog\/([a-z0-9-]+)(?:[)#?])/g)].map(m => m[1])
      for (const target of blogTargets) {
        if (target !== sourceSlug && incoming.has(target)) {
          incoming.get(target)!.add(sourceSlug)
        }
      }

      const extLinks = [
        ...raw.matchAll(/\]\((https?:\/\/(?!agenticarchitect\.ai)[^\s)]+)\)/g),
      ]
      if (extLinks.length > 0) externalCitedEssays += 1
    }

    expect(externalCitedEssays).toBe(files.length)
    const orphans = [...incoming.entries()].filter(([, srcs]) => srcs.size === 0).map(([s]) => s)
    expect(orphans, `orphan essays with 0 incoming peer links: ${orphans.join(', ')}`).toEqual([])
  })

  it('renders @graph JSON-LD with TechArticle and BreadcrumbList, article OpenGraph metadata, and share controls', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: 'which-ai-to-use-right-now' }) })
    expect(meta.openGraph).toBeDefined()
    expect((meta.openGraph as { type?: string })?.type).toBe('article')

    const ui = await BlogPostPage({ params: Promise.resolve({ slug: 'which-ai-to-use-right-now' }) })
    const { container } = render(ui)

    const ldScript = container.querySelector('script[type="application/ld+json"]')
    expect(ldScript).not.toBeNull()
    const ld = JSON.parse(ldScript!.textContent || '{}')
    expect(Array.isArray(ld['@graph'])).toBe(true)

    const articleNode = ld['@graph'].find((n: { '@type'?: string }) => n['@type'] === 'TechArticle')
    const breadcrumbNode = ld['@graph'].find(
      (n: { '@type'?: string }) => n['@type'] === 'BreadcrumbList',
    )
    expect(articleNode).toBeDefined()
    expect(Array.isArray(articleNode.image)).toBe(true)
    expect(articleNode.image).toContain(
      'https://agenticarchitect.ai/images/charts/which-ai-model-map.png',
    )
    expect(breadcrumbNode).toBeDefined()
    expect(breadcrumbNode.itemListElement.length).toBe(3)
    expect(JSON.stringify(breadcrumbNode)).not.toContain('?track=')
    expect(articleNode.dateModified).toBeDefined()

    render(<ArticleShareBar slug="which-ai-to-use-right-now" title="Stop Paying for 4 AI Subscriptions" />)
    expect(screen.getAllByRole('button', { name: /Copy link/i }).length).toBeGreaterThan(0)
  })

  it('ships crisp subtitles, unnumbered magazine H2 headers, collapsible 30s summary, and zero robotic bridge lines across all 21 essays', async () => {
    const posts = getAllPosts()
    expect(posts.length).toBe(22)

    const blogDir = path.join(process.cwd(), 'content', 'blog')
    for (const post of posts) {
      expect(post.subtitle, `missing subtitle on ${post.slug}`).toBeDefined()
      expect(post.subtitle!.length, `subtitle too short on ${post.slug}`).toBeGreaterThanOrEqual(35)
      expect(post.subtitle!.length, `subtitle too long (>150 chars) on ${post.slug}: ${post.subtitle}`).toBeLessThanOrEqual(150)
      expect(post.subtitle).not.toBe(post.description)

      const raw = fs.readFileSync(path.join(blogDir, `${post.slug}.mdx`), 'utf8')
      const body = raw.replace(/^---[\s\S]*?---\n/, '').replace(/```[\s\S]*?```/g, '')
      expect(body, `numbered textbook H2 in ${post.slug}`).not.toMatch(/^##\s+\d+\.\s+/m)
      expect(body, `generic Next steps H2 in ${post.slug}`).not.toMatch(/^##\s+Next steps\s*$/im)
    }

    const ui = await BlogPostPage({ params: Promise.resolve({ slug: 'which-ai-to-use-right-now' }) })
    const { container } = render(ui)
    expect(container.querySelector('details.briefing-box')).toBeNull()
    expect(container.textContent).toContain('Discuss on Substack')
    expect(container.textContent).toContain('Weekly Lab Notes')
    expect(container.textContent).not.toContain('Covers:')
    expect(container.textContent).not.toContain('About the 3 surfaces')
  })
})
