import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts, type BlogTrack } from '@/lib/mdx'
import { Card } from '@/components/ui/card'
import { getPlateForPost } from '@/components/ui/editorial-plate'
import { NewsletterSignup } from '@/components/site/newsletter-signup'

export const metadata: Metadata = {
  title: 'Writing · Essays on AI Architecture, Workflows & Strategy',
  description:
    'Essays and technical field notes on AI workflow design, build-vs-buy strategy, model routing, evaluation harnesses, and private compute by Sophia Stein.',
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
      'startup-week',
      'boulder',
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
          href="/sovereign-stack"
          className="text-xs font-semibold text-fg hover:text-accent underline underline-offset-3 decoration-border shrink-0"
        >
          Read The Sovereign Stack (12-Chapter Book) →
        </Link>
      </div>

      {/* Two-Tier Swiss Category & Topic Filter Matrix */}
      {effectiveTrack === 'all' && !activeTheme && !tag && !rawQuery && (
        <section aria-label="Start here essential guides" className="bg-surface">
          <div className="px-6 sm:px-8 py-3 bg-bg border-b border-border flex items-center justify-between text-xs">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
              Start Here · Essential Reference Franchises
            </span>
            <span className="text-muted hidden sm:inline">Updated as frontier capabilities shift</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                badge: '01 · Living Model Guide',
                title: 'Which AI Model and Workspace Setup to Use for Every Job',
                desc: 'Updated quarterly: separate models, chat apps, and harnesses across fast workhorses, deep planners, and private compute.',
                href: '/blog/which-ai-to-use-right-now',
                plateSlug: 'which-ai-to-use-right-now',
                plateTrack: 'small-business' as BlogTrack,
              },
              {
                badge: '02 · Stack Architecture',
                title: 'What Is an Agentic Architect? The 4-Layer Stack',
                desc: 'Why single-model connector chains break, and how shared context folders, routing, checks, and human gates hold up.',
                href: '/what-is-an-agentic-architect',
                plateSlug: 'loop-engineering',
                plateTrack: 'engineering' as BlogTrack,
              },
              {
                badge: '03 · Team Rollout',
                title: 'Why Most Team AI Trainings Fail by Friday (And What Sticks)',
                desc: 'How to roll AI out across non-technical and technical teams using shared workspaces and real Monday bottlenecks.',
                href: '/blog/why-team-ai-trainings-fail-and-what-sticks',
                plateSlug: 'why-team-ai-trainings-fail-and-what-sticks',
                plateTrack: 'small-business' as BlogTrack,
              },
              {
                badge: '04 · Local & Private AI',
                title: 'The Sovereign Stack: Private & Open-Weight Economics',
                desc: 'When zero-retention cloud APIs suffice, and when private local or offline models earn their keep.',
                href: '/sovereign-stack',
                plateSlug: 'local-vs-cloud-inference',
                plateTrack: 'models-rigs' as BlogTrack,
              },
            ].map((guide, idx) => {
              const plate = getPlateForPost(guide.plateSlug, guide.plateTrack)
              const cellBorders =
                idx === 0
                  ? 'border-b sm:border-r lg:border-b-0 border-border'
                  : idx === 1
                    ? 'border-b lg:border-b-0 lg:border-r border-border'
                    : idx === 2
                      ? 'border-b sm:border-b-0 sm:border-r border-border'
                      : ''
              return (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className={`swiss-cell p-5 sm:p-6 flex flex-col justify-between gap-3 group ${cellBorders}`}
                >
                  <div className="space-y-3">
                    <div className="aspect-[16/9] w-full overflow-hidden rounded border border-border bg-bg">
                      <img
                        src={plate.src}
                        alt={plate.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="font-mono text-[11px] text-accent font-medium">
                        {guide.badge}
                      </span>
                      <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-fg group-hover:text-accent transition-colors leading-snug">
                        {guide.title}
                      </h2>
                      <p className="text-xs text-muted leading-relaxed">{guide.desc}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-fg group-hover:text-accent transition-colors">
                    Read guide →
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      <div className="bg-bg px-6 sm:px-8 py-5 space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: 'all', label: `All Writing (${allPosts.length})`, href: '/blog' },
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
                  className={`press-scale rounded px-3.5 py-1.5 text-xs font-medium border tabular-nums ${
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
              placeholder={`Search ${allPosts.length} essays (workflows, MCP, Tailscale, SaaS...)`}
              className="w-full md:w-64 rounded border border-border bg-surface px-3 py-1.5 text-xs text-fg placeholder:text-muted focus:border-fg"
            />
            <button
              type="submit"
              className="press-scale rounded border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer shrink-0"
            >
              Find
            </button>
          </form>
        </div>

        {/* Topic Clusters Bar */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[11px] text-muted mr-1">Topics:</span>
          {LEGACY_THEMES.map(theme => {
            const isThemeActive = activeTheme?.slug === theme.slug
            return (
              <Link
                key={theme.slug}
                href={isThemeActive ? '/blog' : `/blog?theme=${theme.slug}`}
                rel={isThemeActive ? undefined : 'nofollow'}
                className={`rounded border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                  isThemeActive
                    ? 'bg-accent text-white border-accent'
                    : 'bg-surface text-muted border-border hover:text-fg hover:border-fg/40'
                }`}
              >
                {theme.label}
              </Link>
            )
          })}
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
        <div className="divide-y divide-border bg-surface">
          {posts.map(post => {
            const date = new Date(post.publishedDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              timeZone: 'UTC',
            })
            const trackKey: BlogTrack = post.track ?? 'engineering'
            const rowPlate = getPlateForPost(post.slug, trackKey)
            return (
              <article
                key={post.slug}
                className="swiss-cell px-6 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
              >
                <div className="md:col-span-3 text-xs tabular-nums space-y-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    aria-hidden="true"
                    tabIndex={-1}
                    className="block aspect-[16/9] w-36 md:w-full max-w-[180px] overflow-hidden rounded border border-border bg-bg"
                  >
                    <img
                      src={rowPlate.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </Link>
                  <div className="space-y-0.5">
                    <time
                      dateTime={post.publishedDate}
                      className="block font-mono font-medium text-fg/85"
                    >
                      {date}
                    </time>
                    <Link
                      href={`/blog?track=${trackKey}`}
                      rel="nofollow"
                      className="inline-block font-medium text-accent hover:underline"
                    >
                      {TRACK_LABELS[trackKey]}
                    </Link>
                    <span className="block text-muted">{post.readingMinutes ?? 5} min read</span>
                  </div>
                </div>

                <div className="md:col-span-9 space-y-2">
                  <Link href={`/blog/${post.slug}`} className="block group">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.024em] text-fg group-hover:text-accent transition-colors leading-snug">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-muted leading-relaxed max-w-2xl">
                    {post.description}
                  </p>
                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.tags.slice(0, 4).map(t => (
                        <Link
                          key={t}
                          href={`/blog?tag=${encodeURIComponent(t)}`}
                          rel="nofollow"
                          className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-muted hover:text-fg hover:border-fg/40 transition-colors"
                        >
                          #{t}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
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
