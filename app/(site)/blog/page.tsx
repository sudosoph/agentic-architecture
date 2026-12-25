import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts, type BlogTrack } from '@/lib/mdx'
import { Card } from '@/components/ui/card'
import { getExhibitForPost } from '@/components/ui/editorial-plate'
import { NewsletterSignup } from '@/components/site/newsletter-signup'

export const metadata: Metadata = {
  title: 'Writing · Essays on AI Architecture, Workflows & Strategy',
  description:
    'Independent AI guides, model comparisons, workflow economics, and systems architecture essays from Agentic Architect.',
  alternates: {
    canonical: '/blog',
  },
}

const TRACK_LABELS: Record<BlogTrack, string> = {
  'small-business': 'Strategy & Operations',
  'models-rigs': 'Models & Infrastructure',
  engineering: 'Systems Architecture',
}

type Theme = { slug: string; label: string; tags: string[] }

const LEGACY_THEMES: Theme[] = [
  {
    slug: 'local-models',
    label: 'Local models',
    tags: [
      'local-inference',
      'local-models',
      'local-first',
      'amd',
      'rocm',
      'strix-point',
      'strix-halo',
      'framework',
      'hardware',
      'ollama',
      'benchmarks',
      'cost',
      'cost-benefit',
      'open-weights',
      'tailscale',
      'deepseek',
    ],
  },
  {
    slug: 'agent-architecture',
    label: 'Agent architecture',
    tags: [
      'agents',
      'mcp',
      'protocols',
      'patterns',
      'react',
      'plan-and-execute',
      'design',
      'context-engineering',
      'memory',
      'rag',
      'neo4j',
      'llamaindex',
      'apify',
      'firecrawl',
    ],
  },
  {
    slug: 'production',
    label: 'Production',
    tags: [
      'production',
      'evals',
      'observability',
      'ci-cd',
      'testing',
      'simulation',
      'shadow-testing',
      'devops',
      'infrastructure',
      'codex',
      'linear',
      'graphite',
      'documents',
      'vlm',
    ],
  },
  {
    slug: 'founders-smb',
    label: 'Founders & Principals',
    tags: [
      'smb',
      'founders',
      'ai-native',
      'ai-native-teams',
      'audit',
      'automation',
      'sales',
      'sdr',
      'inbox',
      'outbound',
      'saas',
      'n8n',
      'startups',
      'operations',
      'hiring',
      'ops',
      'careers',
      'monitoring',
      'competitive-intel',
    ],
  },
  {
    slug: 'identity-compliance',
    label: 'Identity & compliance',
    tags: ['identity', 'oauth', 'security', 'privacy', 'hitl', 'ethics', 'ai-act'],
  },
  {
    slug: 'culture',
    label: 'Culture',
    tags: [
      'vibe-coding',
      'claude-code',
      'community',
      'seo',
      'ai-agents',
      'economics',
    ],
  },
]

function postMatchesTheme(postTags: string[], theme: Theme): boolean {
  const themeSet = new Set(theme.tags)
  return postTags.some(t => themeSet.has(t))
}

function firstParam(val?: string | string[]): string | undefined {
  return Array.isArray(val) ? val[0] : val
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams?: Promise<{
    track?: string | string[]
    theme?: string | string[]
    tag?: string | string[]
    q?: string | string[]
  }>
}) {
  const rawParams = (await searchParams) ?? {}
  const trackParam = firstParam(rawParams.track)
  const themeSlug = firstParam(rawParams.theme)
  const tag = firstParam(rawParams.tag)
  const rawQuery = (firstParam(rawParams.q) ?? '').trim()
  const queryLower = rawQuery.toLowerCase()
  const allPosts = getAllPosts()

  const activeTheme = LEGACY_THEMES.find(t => t.slug === themeSlug) ?? null
  const effectiveTrack: BlogTrack | 'all' =
    trackParam === 'all'
      ? 'all'
      : trackParam === 'models-rigs' ||
          trackParam === 'engineering' ||
          trackParam === 'small-business'
        ? trackParam
        : 'all'

  const posts = allPosts.filter(post => {
    if (effectiveTrack !== 'all' && post.track !== effectiveTrack) return false
    if (tag && !post.tags.includes(tag)) return false
    if (activeTheme && !postMatchesTheme(post.tags, activeTheme)) return false
    if (queryLower) {
      const haystack = `${post.title} ${post.description} ${post.tags.join(' ')} ${(post.briefing ?? []).join(' ')}`.toLowerCase()
      if (!haystack.includes(queryLower)) return false
    }
    return true
  })

  const ownerCount = allPosts.filter(p => p.track === 'small-business').length
  const modelsCount = allPosts.filter(p => p.track === 'models-rigs').length
  const engCount = allPosts.filter(p => p.track === 'engineering').length

  return (
    <div className="-mx-6 sm:-mx-8 -mt-9 sm:-mt-11 -mb-14 sm:-mb-16 divide-y divide-border">
      {/* Swiss Studio Header Block */}
      <div className="px-6 sm:px-8 py-9 sm:py-11 bg-surface flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs text-muted tabular-nums">
            {`${allPosts.length} Essays & Field Notes · Updated Weekly`}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-fg leading-[1.08]">
            Writing
          </h1>
          <p className="text-base sm:text-[17px] text-muted leading-relaxed">
            Practical guides and field notes on AI workflow automation, build-vs-buy decisions,
            smart model routing, and private compute.
          </p>
        </div>

        <Link
          href="/courses"
          className="text-xs font-semibold text-fg hover:text-accent underline underline-offset-3 decoration-border shrink-0"
        >
          Explore free courses &amp; tracks →
        </Link>
      </div>

      <div className="bg-bg px-6 sm:px-8 py-5 space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: 'all', label: `All (${allPosts.length})`, href: '/blog' },
              {
                key: 'small-business',
                label: `Strategy & Operations (${ownerCount})`,
                href: '/blog?track=small-business',
              },
              {
                key: 'models-rigs',
                label: `Models & Infrastructure (${modelsCount})`,
                href: '/blog?track=models-rigs',
              },
              {
                key: 'engineering',
                label: `Systems Architecture (${engCount})`,
                href: '/blog?track=engineering',
              },
            ].map(tab => {
              const active = effectiveTrack === tab.key && !activeTheme && !tag && !rawQuery
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  rel={tab.key === 'all' ? undefined : 'nofollow'}
                  className={`press-scale rounded px-2.5 py-1.5 text-xs font-medium border tabular-nums ${
                    active
                      ? 'bg-fg text-bg border-fg'
                      : 'bg-surface text-muted border-border hover:border-fg/40 hover:text-fg'
                  }`}
                >
                  {tab.label}
                </Link>
              )
            })}
          </div>

          <form action="/blog" method="get" role="search" className="flex items-center gap-1.5">
            {effectiveTrack !== 'all' && (
              <input type="hidden" name="track" value={effectiveTrack} />
            )}
            <input
              type="search"
              name="q"
              defaultValue={rawQuery}
              aria-label="Search essays"
              placeholder={`Search ${allPosts.length} essays...`}
              className="w-full lg:w-48 rounded border border-border bg-surface px-3 py-1.5 text-xs text-fg placeholder:text-muted focus:border-fg"
            />
            <button
              type="submit"
              className="press-scale rounded border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer shrink-0"
            >
              Find
            </button>
          </form>
        </div>

        {(activeTheme || tag || effectiveTrack !== 'all' || rawQuery) && (
          <p className="text-xs text-muted tabular-nums pt-0.5">
            Showing {posts.length} of {allPosts.length} essays
            {rawQuery && (
              <>
                {' '}
                matching <span className="font-mono text-fg font-medium">&ldquo;{rawQuery}&rdquo;</span>
              </>
            )}
            {effectiveTrack !== 'all' && (
              <>
                {' '}
                in <span className="text-fg font-medium">{TRACK_LABELS[effectiveTrack]}</span>
              </>
            )}
            {activeTheme && (
              <>
                {' '}
                under <span className="text-fg font-medium">{activeTheme.label}</span>
              </>
            )}
            {tag && (
              <>
                {' '}
                tagged <span className="font-mono text-fg font-medium">#{tag}</span>
              </>
            )}{' '}
            ·{' '}
            <Link href="/blog" className="text-fg font-medium underline underline-offset-3">
              Clear filter
            </Link>
          </p>
        )}
      </div>

      {/* Swiss Studio Essay Rows with Category Badges & Tag Chips */}
      {posts.length === 0 ? (
        <div className="p-8 sm:p-12 bg-surface">
          <Card className="p-8 text-center space-y-3">
            <p className="text-sm text-muted">No essays matched that filter.</p>
            <Link href="/blog" className="text-sm font-medium text-fg underline underline-offset-3">
              View all writing
            </Link>
          </Card>
        </div>
      ) : (
        <div className="bg-surface px-6 sm:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
          {posts.map(post => {
            const date = new Date(post.publishedDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              timeZone: 'UTC',
            })
            const trackKey: BlogTrack = post.track ?? 'engineering'
            const cardExhibit = getExhibitForPost(post.slug)
            return (
              <article
                key={post.slug}
                className="group flex flex-col justify-between gap-3 border-t border-border pt-5"
              >
                <div className="space-y-2.5">
                  {cardExhibit && (
                    <Link
                      href={`/blog/${post.slug}`}
                      aria-hidden="true"
                      tabIndex={-1}
                      className={`block w-full overflow-hidden border border-border bg-[#F5F1E8] mb-3 ${
                        cardExhibit.src.startsWith('/images/art/') ? 'aspect-[16/9]' : 'aspect-[8/5]'
                      }`}
                    >
                      <img
                        src={cardExhibit.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-center transition-transform duration-300 group-hover:scale-[1.015] ${
                          cardExhibit.src.startsWith('/images/art/') ? 'object-cover' : 'object-contain'
                        }`}
                      />
                    </Link>
                  )}
                  <div className="flex items-center gap-2 text-xs text-muted tabular-nums">
                    <Link
                      href={`/blog?track=${trackKey}`}
                      rel="nofollow"
                      className="font-medium text-accent hover:underline"
                    >
                      {TRACK_LABELS[trackKey]}
                    </Link>
                    <span>·</span>
                    <time dateTime={post.publishedDate}>{date}</time>
                    <span>·</span>
                    <span>{post.readingMinutes ?? 5} min</span>
                  </div>
                  <Link href={`/blog/${post.slug}`} className="block">
                    <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg group-hover:text-accent transition-colors leading-snug text-balance">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-muted leading-relaxed text-pretty">
                    {post.subtitle ?? post.description}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-medium text-fg group-hover:text-accent transition-colors pt-1"
                >
                  Read essay →
                </Link>
              </article>
            )
          })}
        </div>
      )}

      <div className="p-6 sm:p-10 bg-surface">
        <NewsletterSignup source="blog-index" buttonVariant="accent" />
      </div>
    </div>
  )
}
