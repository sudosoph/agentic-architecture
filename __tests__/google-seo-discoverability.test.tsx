import fs from 'fs'
import path from 'path'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'

vi.mock('next/font/google', () => ({
  Inter: () => ({ variable: '--font-inter' }),
  JetBrains_Mono: () => ({ variable: '--font-jetbrains-mono' }),
  Plus_Jakarta_Sans: () => ({ variable: '--font-plus-jakarta' }),
}))
vi.mock('geist/font/sans', () => ({
  GeistSans: { variable: '--font-geist-sans' },
}))

import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import nextConfig from '@/next.config'
import { metadata as rootMetadata } from '@/app/layout'
import HomePage, { metadata as homeMetadata } from '@/app/(site)/page'
import { metadata as blogMetadata } from '@/app/(site)/blog/page'
import { generateMetadata as generateBlogPostMetadata } from '@/app/(site)/blog/[slug]/page'
import { metadata as coursesMetadata } from '@/app/(site)/courses/page'
import { buildSeoGeoOpportunity } from '../scripts/brand-radar.mjs'
import { draftHumanReply } from '../scripts/comment-copilot.mjs'
import SovereignStackPage from '@/app/(site)/sovereign-stack/page'
import AboutPage from '@/app/(site)/about/page'
import StudioPage from '@/app/(site)/studio/page'
import MasterclassPage from '@/app/(site)/masterclass/page'
import WorkWithMePage from '@/app/(site)/work-with-me/page'
import { GET as getKeystaticApi } from '@/app/api/keystatic/[...params]/route'
import { SOVEREIGN_STACK_PARTS } from '../scripts/compile-book-and-freebies.mjs'
import { getAllPosts } from '@/lib/mdx'

describe('Google Discoverability, Technical SEO & Exact-Match Brand Authority', () => {
  it('allows Next.js static assets in robots.txt and only disallows /api/ and /keystatic/', () => {
    const config = robots()
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules]
    for (const rule of rules) {
      const disallowed = Array.isArray(rule.disallow)
        ? rule.disallow
        : rule.disallow
          ? [rule.disallow]
          : []
      expect(disallowed).not.toContain('/_next/')
      expect(disallowed).toContain('/api/')
    }
    expect(config.sitemap).toBe('https://agenticarchitect.ai/sitemap.xml')
    expect(config.host).toBe('https://agenticarchitect.ai')
  })

  it('permanently redirects www to apex and maps all retired blog & funnel slugs cleanly in next.config.ts', async () => {
    expect(typeof nextConfig.redirects).toBe('function')
    const redirects = await nextConfig.redirects!()
    const wwwRoot = redirects.find(
      r =>
        r.source === '/' &&
        r.has?.some(h => h.type === 'host' && h.value === 'www.agenticarchitect.ai'),
    )
    const wwwSubpath = redirects.find(
      r =>
        r.source === '/:path+' &&
        r.has?.some(h => h.type === 'host' && h.value === 'www.agenticarchitect.ai'),
    )
    expect(wwwRoot?.permanent).toBe(true)
    expect(wwwRoot?.destination).toBe('https://agenticarchitect.ai')
    expect(wwwSubpath?.permanent).toBe(true)
    expect(wwwSubpath?.destination).toBe('https://agenticarchitect.ai/:path+')

    for (const [oldSlug, newDest] of [
      ['ai-org-chart-for-small-business-founders', '/blog/which-ai-to-use-right-now'],
      ['ai-org-chart', '/blog/which-ai-to-use-right-now'],
      ['how-to-build-an-ai-chief-of-staff-2026', '/blog/the-zero-inbox-agent'],
      ['ai-implementation-program-vs-agency-vs-diy-guide', '/blog/why-team-ai-trainings-fail-and-what-sticks'],
      ['512gb-unified-memory-mini-pcs-local-llm-2026', '/blog/which-ai-to-use-right-now'],
      ['loop-engineering-production-guide-2026', '/blog/two-bugs-that-break-private-ai-workflows'],
      ['google-latest-models-vs-deepseek-4-1-business-guide', '/blog/which-ai-to-use-right-now'],
      ['productive-friction-interview-ai', '/blog/which-ai-to-use-right-now'],
      ['personal-ai-agent-weekend', '/blog/the-zero-inbox-agent'],
      ['boulders-ai-frontier', '/blog/ai-agent-conf-nyc-takeaways'],
      ['self-hosting-ai-stack-hetzner', '/blog/two-bugs-that-break-private-ai-workflows'],
      ['hackathon-demo-failure', '/blog/why-every-agent-needs-a-simulation-sandbox'],
      ['marathon-month-recap', '/blog/ai-dev-sf-takeaways'],
      ['pre-release-vs-prod-doc-agent', '/blog/two-bugs-that-break-private-ai-workflows'],
      ['self-fixing-docs-agent', '/blog/two-bugs-that-break-private-ai-workflows'],
      ['seven-conversations', '/blog/why-team-ai-trainings-fail-and-what-sticks'],
      ['three-things-i-got-wrong', '/blog/ai-dev-sf-takeaways'],
      ['mcp-security-audit', '/blog/two-bugs-that-break-private-ai-workflows'],
      ['agent-oauth', '/blog/the-4-legged-identity'],
      ['eval-harness', '/blog/why-every-agent-needs-a-simulation-sandbox'],
      ['gemini-4-neon-vs-deepseek-v4', '/blog/which-ai-to-use-right-now'],
      ['document-ocr-for-agents', '/blog/ai-dev-sf-takeaways'],
      ['cold-email-agent', '/blog/the-zero-inbox-agent'],
      ['solo-founder-1m-arr', '/blog/which-ai-to-use-right-now'],
    ]) {
      const rule = redirects.find(r => r.source === `/blog/${oldSlug}`)
      expect(rule?.permanent, `${oldSlug} 308 redirect`).toBe(true)
      expect(rule?.destination).toBe(newDest)
    }

    for (const [oldAsset, dest] of [
      ['/book', '/work-with-me'],
      ['/library', '/courses'],
      ['/boulder', '/teaching'],
      ['/bsw', '/courses'],
      ['/starter-kit', '/courses'],
      ['/what-is-an-agentic-architect', '/about'],
      ['/fractional-ai-cto', '/work-with-me'],
      ['/now', '/about'],
      ['/sponsor', '/work-with-me'],
      ['/stack', '/blog/which-ai-to-use-right-now'],
      ['/research', '/blog'],
      ['/home/me/agent-workspace', '/courses'],
      ['/downloads/icp-and-offer-positioning.md', '/courses'],
      ['/downloads/voice-md-brand-brain-template.md', '/courses'],
    ]) {
      const rule = redirects.find(r => r.source === oldAsset)
      expect(rule?.permanent, `${oldAsset} 308 redirect`).toBe(true)
      expect(rule?.destination).toBe(dest)
    }

    const faviconPath = path.join(process.cwd(), 'public/favicon.ico')
    expect(fs.existsSync(faviconPath)).toBe(true)
    expect(fs.statSync(faviconPath).size).toBeGreaterThan(200)
  })

  it('includes Google Search Console verification tag, HTML verification file, and IndexNow key', () => {
    expect(rootMetadata.verification?.google).toBe(
      'sxLhGeSJ39fP2CLT8JatFpqv9mKIZHfODoeGb24ocK8',
    )
    expect(rootMetadata.applicationName).toBe('Agentic Architect')

    const gscHtmlPath = path.join(process.cwd(), 'public/google845ad7e32bbc62e5.html')
    expect(fs.existsSync(gscHtmlPath)).toBe(true)
    expect(fs.readFileSync(gscHtmlPath, 'utf8')).toContain(
      'google-site-verification: google845ad7e32bbc62e5.html',
    )

    const indexNowPath = path.join(
      process.cwd(),
      'public/aa8f4d2e9c1b7e6a5d3f0c8b4e2a1d9f.txt',
    )
    expect(fs.existsSync(indexNowPath)).toBe(true)
    expect(fs.readFileSync(indexNowPath, 'utf8').trim()).toBe(
      'aa8f4d2e9c1b7e6a5d3f0c8b4e2a1d9f',
    )

    const openNextRaw = fs.readFileSync(path.join(process.cwd(), 'open-next.config.ts'), 'utf8')
    expect(openNextRaw).toContain('static-assets-incremental-cache')
    expect(openNextRaw).toContain('enableCacheInterception: true')

    const wranglerRaw = fs.readFileSync(path.join(process.cwd(), 'wrangler.jsonc'), 'utf8')
    expect(wranglerRaw).toContain('"binding": "ASSETS"')
  })

  it('declares canonical URLs across homepage, blog hub, courses hub, and blog posts without root canonical override', async () => {
    expect(rootMetadata.alternates?.canonical).toBeUndefined()
    expect(homeMetadata.alternates?.canonical).toBe('https://agenticarchitect.ai')
    expect(blogMetadata.alternates?.canonical).toBe('/blog')
    expect(coursesMetadata.alternates?.canonical).toBe('/courses')

    const postMeta = await generateBlogPostMetadata({
      params: Promise.resolve({ slug: 'which-ai-to-use-right-now' }),
    })
    expect(postMeta.alternates?.canonical).toBe('/blog/which-ai-to-use-right-now')
  })

  it('renders Homepage with linked @graph JSON-LD and zero sudosoph handles', () => {
    const { container } = render(<HomePage />)
    expect(container.textContent).not.toContain('\u2014')

    const ldScript = container.querySelector('script[type="application/ld+json"]')
    expect(ldScript).not.toBeNull()
    const parsed = JSON.parse(ldScript!.innerHTML)
    expect(Array.isArray(parsed['@graph'])).toBe(true)

    const types = parsed['@graph'].map((node: { '@type': string }) => node['@type'])
    expect(types).toContain('WebSite')
    expect(types).toContain('Organization')
    expect(types).not.toContain('Person')

    const org = parsed['@graph'].find(
      (node: { '@type': string }) => node['@type'] === 'Organization',
    )
    expect(org.sameAs).toContain('https://agenticarchitectai.substack.com')
    expect(JSON.stringify(parsed)).not.toContain('sudosoph')
    expect(JSON.stringify(parsed)).not.toContain('Sophia Stein')
  })

  it('keeps pruned legacy pillar route out of sitemap', () => {
    const urls = new Set(sitemap().map(e => e.url))
    expect(urls.has('https://agenticarchitect.ai/what-is-an-agentic-architect')).toBe(false)
    expect(urls.has('https://agenticarchitect.ai/courses')).toBe(true)
  })

  it('builds anti-cannibalization SEO/GEO briefs and human-in-the-loop comment replies free of em-dashes', () => {
    const opp = buildSeoGeoOpportunity({
      title: 'MCP Browser Connectors vs API Workflows',
      points: 150,
    })
    expect(opp.seoBlogTitle).not.toBe(opp.substackStoryTitle)
    expect(opp.mediumDevtoFrontmatter).toContain(`canonical_url: "${opp.canonicalUrl}"`)
    expect(opp.seoBlogTitle).not.toContain('\u2014')
    expect(opp.substackStoryTitle).not.toContain('\u2014')
    expect(opp.linkedinHook).not.toContain('\u2014')

    const reply = draftHumanReply({
      commenterName: 'Joshua Miller',
      commentBody: 'People stop reading what they approve when volume is high.',
    })
    expect(reply).toContain('Joshua')
    expect(reply).not.toContain('\u2014')
  })

  it('compiles all 12 Sovereign Stack chapters and 3 OSS/hardware freebies cleanly and renders interactive 512GB sizer', () => {
    const validSlugs = new Set(getAllPosts().map(p => p.slug))
    const allChapters = SOVEREIGN_STACK_PARTS.flatMap(p => p.chapters)
    expect(allChapters).toHaveLength(12)
    for (const ch of allChapters) {
      expect(validSlugs.has(ch.slug), `missing chapter post ${ch.slug}`).toBe(true)
    }

    const { container } = render(<SovereignStackPage />)
    expect(container.textContent).not.toContain('\u2014')
    expect(screen.getByTestId('oss-annual-savings').textContent).toBe('$1,392/yr')

    fireEvent.click(screen.getByRole('tab', { name: /512GB Unified Memory/i }))
    expect(screen.getByTestId('oss-annual-savings').textContent).toBe('$25,200/yr')

    for (const rel of [
      'content/book/the-sovereign-stack-manuscript.md',
      'public/downloads/cut-your-ai-bill-84-percent-manual.md',
      'public/downloads/private-hardware-and-tailscale-rig-guide.md',
      'public/downloads/trusted-mcp-and-eval-checklist.md',
    ]) {
      const full = path.join(process.cwd(), rel)
      expect(fs.existsSync(full), `${rel} should exist`).toBe(true)
      const text = fs.readFileSync(full, 'utf8')
      expect(text.length).toBeGreaterThan(400)
      expect(text, `${rel} em-dash`).not.toContain('\u2014')
    }
  })

  it('renders concise peer-voice AboutPage, Course/Service/FAQ JSON-LD across funnel pages, and restricted Owner Studio', async () => {
    const { container: aboutContainer } = render(<AboutPage />)
    expect(aboutContainer.textContent).toContain('Google')
    expect(aboutContainer.textContent).toContain('McKinsey')
    expect(aboutContainer.textContent).toContain('Columbia')
    expect(aboutContainer.textContent).not.toContain('(systems')
    expect(aboutContainer.textContent?.toLowerCase()).not.toContain('ai org chart')
    expect(aboutContainer.textContent).not.toContain('\u2014')

    for (const [label, Comp, expectedType] of [
      ['WorkWithMePage', WorkWithMePage, 'Service'],
    ] as const) {
      const { container: fContainer, unmount } = render(<Comp />)
      const ld = fContainer.querySelector('script[type="application/ld+json"]')
      expect(ld, `${label} missing JSON-LD`).not.toBeNull()
      const parsed = JSON.parse(ld!.innerHTML)
      const types = parsed['@graph'].map((n: { '@type': string }) => n['@type'])
      expect(types).toContain(expectedType)
      expect(types).toContain('FAQPage')
      expect(fContainer.textContent).not.toContain('\u2014')
      unmount()
    }

    const { container: studioContainer } = render(<StudioPage />)
    expect(studioContainer.textContent).toContain('Agentic Architect Owner Studio')
    expect(studioContainer.textContent?.toLowerCase()).not.toContain('voice.md')
    expect(studioContainer.textContent).not.toContain('\u2014')

    const ksRes = await getKeystaticApi(
      new Request('https://agenticarchitect.ai/api/keystatic/github/login'),
    )
    expect(ksRes.status).toBe(503)
    const ksHtml = await ksRes.text()
    expect(ksHtml).toContain('/studio')
    expect(ksHtml).toContain('KEYSTATIC_GITHUB_CLIENT_ID')
  })

  it('includes only unlocked curriculum lessons and fresh lastModified dates in sitemap, sets X-Robots-Tag noindex on raw downloads/feeds/OG routes, and links core pages internally', async () => {
    const entries = sitemap()
    const urlMap = new Map(entries.map(e => [e.url, e]))
    expect(urlMap.has('https://agenticarchitect.ai/courses/1-1-2026-ai-landscape-model-matrix')).toBe(true)
    expect(urlMap.has('https://agenticarchitect.ai/courses/2-3-finance-fpa-deterministic-harnesses')).toBe(false)
    expect(urlMap.has('https://agenticarchitect.ai/courses/4-4-zero-port-tailscale-mesh-networking')).toBe(false)

    const augPost = urlMap.get('https://agenticarchitect.ai/blog/the-zero-inbox-agent')
    expect(augPost).toBeDefined()
    expect(new Date(augPost!.lastModified!).getTime()).toBeGreaterThanOrEqual(
      new Date('2026-11-28T00:00:00Z').getTime(),
    )

    const headersRaw = fs.readFileSync(path.join(process.cwd(), 'public/_headers'), 'utf8')
    expect(headersRaw).toContain('X-Robots-Tag: noindex')

    const nextHeaders = await nextConfig.headers!()
    const hasOgNoindex = nextHeaders.some(
      h =>
        h.source.includes('opengraph-image') &&
        h.headers.some(kv => kv.key === 'X-Robots-Tag' && kv.value.includes('noindex')),
    )
    expect(hasOgNoindex).toBe(true)

    const footerRaw = fs.readFileSync(path.join(process.cwd(), 'components/footer.tsx'), 'utf8')
    for (const r of ['/blog', '/sovereign-stack', '/courses', '/about', '/work-with-me', '/teaching', '/rss.xml']) {
      expect(footerRaw).toContain(`'${r}'`)
    }
  })
})
