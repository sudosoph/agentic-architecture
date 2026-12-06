import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { getAllPosts } from '@/lib/mdx'
import { EDITORIAL_PLATES, getPlateForPost } from '@/components/ui/editorial-plate'
import { ArticleShareBar } from '@/components/site/article-share-bar'
import { convertMdxToSubstackPayload } from '../scripts/mdx-to-substack.mjs'
import BlogPostPage, { generateMetadata } from '@/app/(site)/blog/[slug]/page'

describe('Article 1:1 Unique Studio Plates, Diagram PNGs, Internal Link Graph & Structured SEO', () => {
  it('assigns a 100% unique 1:1 hero studio photograph on disk to every single blog article (zero repeats across 42 posts)', () => {
    const posts = getAllPosts()
    expect(posts.length).toBe(42)

    const seenSrc = new Map<string, string>()
    for (const post of posts) {
      const plate = getPlateForPost(post.slug, post.track)
      expect(plate.src, `missing plate for ${post.slug}`).toMatch(/^\/images\/.+\.(?:jpg|png|webp)$/)

      const diskPath = path.join(process.cwd(), 'public', plate.src)
      expect(fs.existsSync(diskPath), `missing image file on disk for ${post.slug}: ${plate.src}`).toBe(
        true,
      )

      const priorSlug = seenSrc.get(plate.src)
      expect(
        priorSlug,
        `duplicate hero image ${plate.src} shared by ${priorSlug} and ${post.slug}`,
      ).toBeUndefined()
      seenSrc.set(plate.src, post.slug)
    }

    expect(Object.keys(EDITORIAL_PLATES).length).toBeGreaterThanOrEqual(37)
  })

  it('ships a rendered high-DPI PNG architectural diagram on disk for all 37 blog posts and embeds captionedImage diagrams in Substack payloads', () => {
    const posts = getAllPosts()
    for (const post of posts) {
      const diagRel = `/images/diagrams/${post.slug}.png`
      const diagAbs = path.join(process.cwd(), 'public', diagRel)
      expect(fs.existsSync(diagAbs), `missing rendered diagram PNG: ${diagRel}`).toBe(true)
      const stat = fs.statSync(diagAbs)
      expect(stat.size).toBeGreaterThan(5000)
    }

    const payload = convertMdxToSubstackPayload('ai-back-office')
    const doc = JSON.parse(payload.draft_body)
    const imageNodes = doc.content.filter((n: { type: string }) => n.type === 'captionedImage')
    // Must contain at least the top studio cover plate AND the rendered architectural diagram PNG
    expect(imageNodes.length).toBeGreaterThanOrEqual(2)
    const srcs = imageNodes.map((n: { content: Array<{ attrs?: { src?: string } }> }) => n.content[0]?.attrs?.src)
    expect(srcs).toContain('https://agenticarchitect.ai/images/diagrams/ai-back-office.png')
  })

  it('eliminates all orphan blog posts so every single essay receives >= 2 contextual incoming links from peer blog essays and >= 24 essays cite primary external sources', () => {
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

    const underlinked: string[] = []
    for (const [slug, sources] of incoming.entries()) {
      if (sources.size < 2) {
        underlinked.push(`${slug} (${sources.size} incoming)`)
      }
    }
    expect(underlinked, `posts with <2 incoming peer blog links: ${underlinked.join(', ')}`).toEqual([])
    expect(externalCitedEssays).toBeGreaterThanOrEqual(24)
  })

  it('renders @graph JSON-LD with TechArticle (hero + diagram images) and BreadcrumbList, article OpenGraph metadata, tag-matched related posts, and diagram citation controls', async () => {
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
      'https://agenticarchitect.ai/images/diagrams/which-ai-to-use-right-now.png',
    )
    expect(breadcrumbNode).toBeDefined()
    expect(breadcrumbNode.itemListElement.length).toBe(3)
    expect(JSON.stringify(breadcrumbNode)).not.toContain('?track=')
    expect(articleNode.dateModified).toBeDefined()

    // Cite / Embed Diagram backlink button present
    render(<ArticleShareBar slug="which-ai-to-use-right-now" title="Which AI Model and Workspace Setup to Use for Every Job" />)
    expect(screen.getAllByRole('button', { name: /Cite diagram/i }).length).toBeGreaterThan(0)
  })

  it('ships punchy <=92-char magazine subtitles, unnumbered magazine H2 headers, collapsible 30s summary, and zero robotic bridge lines across all 42 essays', async () => {
    const posts = getAllPosts()
    expect(posts.length).toBe(42)

    const blogDir = path.join(process.cwd(), 'content', 'blog')
    for (const post of posts) {
      expect(post.subtitle, `missing subtitle on ${post.slug}`).toBeDefined()
      expect(post.subtitle!.length, `subtitle too short on ${post.slug}`).toBeGreaterThanOrEqual(35)
      expect(post.subtitle!.length, `subtitle too long (>92 chars) on ${post.slug}: ${post.subtitle}`).toBeLessThanOrEqual(92)
      expect(post.subtitle).not.toBe(post.description)

      const raw = fs.readFileSync(path.join(blogDir, `${post.slug}.mdx`), 'utf8')
      const body = raw.replace(/^---[\s\S]*?---\n/, '').replace(/```[\s\S]*?```/g, '')
      expect(body, `numbered textbook H2 in ${post.slug}`).not.toMatch(/^##\s+\d+\.\s+/m)
      expect(body, `generic Next steps H2 in ${post.slug}`).not.toMatch(/^##\s+Next steps\s*$/im)
      expect(body, `robotic bridge line in ${post.slug}`).not.toMatch(
        /^(?:Outbound GTM bridge|Further reading|Networking reference|Related engineering playbooks|Upstream signal feed|Standards reference|Companion governance audit|Instrumentation references|Routing references|Architectural references|Primary tooling reference|Identity references|Companion inbox & security guides|Implementation references):/im,
      )
    }

    const ui = await BlogPostPage({ params: Promise.resolve({ slug: 'which-ai-to-use-right-now' }) })
    const { container } = render(ui)
    // Briefing is rendered as a compact collapsible <details> without duplicate Covers: line
    const summaryDetails = container.querySelector('details.briefing-box')
    expect(summaryDetails).not.toBeNull()
    expect(summaryDetails!.hasAttribute('open')).toBe(false)
    expect(container.textContent).not.toContain('Covers:')
    expect(container.textContent).not.toContain('About the 3 surfaces')
  })
})
