import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts, getPost, type BlogTrack } from '@/lib/mdx'
import { Card } from '@/components/ui/card'
import { EditorialPlate, getExhibitForPost } from '@/components/ui/editorial-plate'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { ArticleShareBar } from '@/components/site/article-share-bar'
import { ArticleProseEnhancer } from '@/components/site/article-prose-enhancer'
import { ReadingProgress } from '@/components/site/reading-progress'
import { SITE_CONFIG } from '@/lib/site-config'
import { getFreeKitForPost } from '@/lib/free-kits'

type Props = { params: Promise<{ slug: string }> }

const TRACK_LABELS: Record<BlogTrack, string> = {
  'small-business': 'Strategy & Operations',
  'models-rigs': 'Models & Infrastructure',
  engineering: 'Systems Architecture',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const modifiedDate =
    post.frontmatter.publishedDate > '2026-11-30'
      ? post.frontmatter.publishedDate
      : '2026-11-30'
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    keywords: post.frontmatter.tags,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      type: 'article',
      url: `/blog/${slug}`,
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      publishedTime: post.frontmatter.publishedDate,
      modifiedTime: modifiedDate,
      authors: [SITE_CONFIG.authorName],
      tags: post.frontmatter.tags,
    },
  }
}

export function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const dateFormatted = new Date(post.frontmatter.publishedDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

  const trackKey: BlogTrack = post.frontmatter.track ?? 'engineering'
  const readingMinutes = post.frontmatter.readingMinutes ?? 6
  const currentTags = new Set(post.frontmatter.tags ?? [])

  const relatedPosts = getAllPosts()
    .filter(p => p.slug !== slug)
    .map(candidate => {
      const sharedTags = (candidate.tags ?? []).reduce(
        (acc, tag) => (currentTags.has(tag) ? acc + 1 : acc),
        0,
      )
      const sameTrackBonus = (candidate.track ?? 'engineering') === trackKey ? 2 : 0
      return {
        candidate,
        score: sharedTags * 3 + sameTrackBonus,
      }
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return (
        new Date(b.candidate.publishedDate).getTime() -
        new Date(a.candidate.publishedDate).getTime()
      )
    })
    .slice(0, 3)
    .map(entry => entry.candidate)

  const exhibit = getExhibitForPost(slug)
  const freeKit = getFreeKitForPost(slug, trackKey, post.frontmatter.tags ?? [])
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/blog/${slug}`
  const ogImageUrl = `${SITE_CONFIG.siteUrl}/blog/${slug}/opengraph-image`
  const heroImageUrl = exhibit ? `${SITE_CONFIG.siteUrl}${exhibit.src}` : ogImageUrl
  const diagramImageUrl = `${SITE_CONFIG.siteUrl}/images/diagrams/${slug}.png`
  const modifiedDate =
    post.frontmatter.publishedDate > '2026-11-30'
      ? post.frontmatter.publishedDate
      : '2026-11-30'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${canonicalUrl}#article`,
        headline: post.frontmatter.title,
        description: post.frontmatter.description,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        datePublished: post.frontmatter.publishedDate,
        dateModified: modifiedDate,
        inLanguage: 'en-US',
        articleSection: TRACK_LABELS[trackKey],
        keywords: post.frontmatter.tags.join(', '),
        image: [heroImageUrl, diagramImageUrl],
        author: {
          '@type': 'Organization',
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
          name: SITE_CONFIG.siteName,
          url: `${SITE_CONFIG.siteUrl}/about`,
          sameAs: [SITE_CONFIG.substackUrl],
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
          name: SITE_CONFIG.siteName,
          url: SITE_CONFIG.siteUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Writing',
            item: `${SITE_CONFIG.siteUrl}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.frontmatter.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  }

  const showToc = post.toc.length >= 2
  const displaySubtitle = post.frontmatter.subtitle ?? post.frontmatter.description

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <article
        data-article-slug={slug}
        data-reading-minutes={readingMinutes}
        className="lg:grid lg:grid-cols-[minmax(0,680px)_220px] lg:justify-between lg:gap-12"
      >
        <div className="min-w-0">
          {/* Editorial Header: Story Starts Immediately Above the Fold (Peer Standard) */}
          <header className="pb-6 border-b border-border/70 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted tabular-nums">
              <Link
                href={`/blog?track=${trackKey}`}
                rel="nofollow"
                className="font-semibold text-accent hover:underline"
              >
                {TRACK_LABELS[trackKey]}
              </Link>
              <span>·</span>
              <time dateTime={post.frontmatter.publishedDate} className="font-mono">
                {dateFormatted}
              </time>
              <span>·</span>
              <span className="font-mono">{readingMinutes} min read</span>
              <span>·</span>
              <span>By {SITE_CONFIG.authorName}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-[40px] font-semibold tracking-[-0.03em] text-fg leading-[1.1]">
              {post.frontmatter.title}
            </h1>

            <p className="text-base sm:text-[18px] text-muted leading-snug">
              {displaySubtitle}
            </p>
          </header>

          {/* Halftone Editorial Magazine Cover (skip only when post opens with embedded video or embeds the exact same cover inline) */}
          {exhibit &&
            !post.html.includes('article-video') &&
            !post.html.includes(exhibit.src) && (
              <div className="mt-6 mb-6">
                <EditorialPlate
                  src={exhibit.src}
                  alt={exhibit.alt}
                  aspectClass={
                    exhibit.src.startsWith('/images/art/') ? 'aspect-[16/9]' : 'aspect-[8/5]'
                  }
                  priority
                />
              </div>
            )}

          {/* Mobile TOC */}
          {showToc && (
            <details className="lg:hidden mt-5 mb-6 rounded-md border border-border bg-surface px-4 py-3">
              <summary className="text-xs font-semibold text-fg cursor-pointer">
                Jump to section ({post.toc.length})
              </summary>
              <ul className="mt-2.5 space-y-1.5">
                {post.toc.map(item => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-xs text-muted hover:text-fg leading-snug"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}

          {/* Calm 65ch Prose Body */}
          <div className="mt-6">
            <ArticleProseEnhancer slug={slug} title={post.frontmatter.title} html={post.html} />
          </div>

          {/* Reader Conversation & Lab Receipts Prompt */}
          <div className="mt-10 rounded-md border border-border bg-bg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-medium text-accent">
                Field Notes &amp; Reader Replies
              </p>
              <p className="text-sm text-fg leading-relaxed">
                Hit a weirder failure mode or have numbers from your own setup? Join the thread on
                Substack or send a note. Best field stories get featured (anonymously if preferred)
                in future deep dives.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 text-xs font-semibold">
              <a
                href={SITE_CONFIG.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-fg bg-fg text-bg px-3.5 py-2 hover:opacity-90 transition-opacity"
              >
                Discuss on Substack →
              </a>
              <Link
                href="/contact"
                className="text-muted hover:text-fg underline underline-offset-3"
              >
                Send a receipt
              </Link>
            </div>
          </div>

          {/* Quiet Tags & Share Utility Row */}
          <div className="mt-8 space-y-3">
            {post.frontmatter.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[11px] text-muted mr-1">Filed under:</span>
                {post.frontmatter.tags.map(t => (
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
            <ArticleShareBar slug={slug} title={post.frontmatter.title} />
          </div>

          {/* 2. Single Unified Contextual Free-Kit Subscribe Card */}
          <div id="free-kit" className="mt-8 pt-8 border-t border-border space-y-4 scroll-mt-24">
            <NewsletterSignup
              source={`post:${slug}`}
              variant="stacked"
              badge={freeKit.badge}
              headline={freeKit.headline}
              sub={freeKit.sub}
              buttonLabel={freeKit.buttonLabel}
              kitId={freeKit.id}
              kitTitle={freeKit.title}
              kitDownloadUrl={freeKit.downloadUrl}
              kitHighlights={freeKit.highlights}
              successMessage={`Sent to your inbox. You can also download ${freeKit.title} immediately below.`}
            />
            <p className="text-xs text-muted leading-relaxed px-1">
              Published by{' '}
              <Link href="/about" className="font-medium text-fg hover:text-accent underline underline-offset-3 decoration-border">
                {SITE_CONFIG.siteName}
              </Link>
              . Want practical guides or hands-on help for your team? Explore the{' '}
              <Link href="/courses" className="font-medium text-fg hover:text-accent underline underline-offset-3 decoration-border">
                free no-code courses &amp; upcoming tracks
              </Link>
              {' '}or{' '}
              <Link href="/work-with-me" className="font-medium text-fg hover:text-accent underline underline-offset-3 decoration-border">
                team advisory &amp; builds
              </Link>
              .
            </p>
          </div>

          {/* 3. Related Cluster Essays */}
          {relatedPosts.length > 0 && (
            <section className="mt-12 space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-xl font-semibold tracking-[-0.024em] text-fg">
                  Read next in {TRACK_LABELS[trackKey]}
                </h2>
                <Link
                  href={`/blog?track=${trackKey}`}
                  rel="nofollow"
                  className="text-xs font-medium text-muted hover:text-fg"
                >
                  View track →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedPosts.map(rel => {
                  const relExhibit = getExhibitForPost(rel.slug)
                  return (
                    <Link key={rel.slug} href={`/blog/${rel.slug}`} className="block group">
                      <Card
                        interactive
                        className="overflow-hidden h-full flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          {relExhibit && (
                            <div
                              className={`w-full overflow-hidden border-b border-border bg-[#F5F1E8] ${
                                relExhibit.src.startsWith('/images/art/')
                                  ? 'aspect-[16/9]'
                                  : 'aspect-[8/5]'
                              }`}
                            >
                              <img
                                src={relExhibit.src}
                                alt={relExhibit.alt}
                                loading="lazy"
                                decoding="async"
                                className={`h-full w-full object-center transition-transform duration-300 group-hover:scale-[1.015] ${
                                  relExhibit.src.startsWith('/images/art/')
                                    ? 'object-cover'
                                    : 'object-contain'
                                }`}
                              />
                            </div>
                          )}
                          <div className={`px-4 space-y-1.5 ${relExhibit ? '' : 'pt-4'}`}>
                            <h3 className="text-sm font-semibold text-fg group-hover:text-accent transition-colors leading-snug">
                              {rel.title}
                            </h3>
                          </div>
                        </div>
                        <span className="px-4 pb-4 pt-2 text-xs text-muted tabular-nums">
                          {rel.readingMinutes ?? 5} min read →
                        </span>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}

          <div className="mt-8 flex items-center justify-between text-xs text-muted">
            <Link href="/blog" className="hover:text-fg">
              ← All writing
            </Link>
            <Link href="/rss.xml" className="hover:text-fg">
              RSS Feed
            </Link>
          </div>
        </div>

        {/* Desktop Sticky Rail: TOC + Quiet Lab Notes Conversion Card */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            {showToc && (
              <div>
                <p className="text-xs font-semibold text-fg mb-3">On this page</p>
                <ul className="space-y-2 border-l border-border">
                  {post.toc.map(item => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block pl-3.5 -ml-px border-l border-transparent hover:border-fg text-xs text-muted hover:text-fg leading-snug py-0.5 transition-colors"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border border-border bg-bg p-4 space-y-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-accent">
                Weekly Lab Notes
              </p>
              <p className="text-xs text-fg font-medium leading-snug">
                Real rig benchmarks, honest model verdicts, and zero-hype workflows.
              </p>
              <div className="space-y-2 pt-0.5">
                <a
                  href="#free-kit"
                  className="block w-full text-center rounded bg-accent text-white px-3 py-2 text-xs font-semibold hover:opacity-92 transition-opacity"
                >
                  Get free kit &amp; subscribe
                </a>
                <Link
                  href="/tools"
                  className="block text-center text-[11px] font-medium text-muted hover:text-fg underline underline-offset-3"
                >
                  Try the AI Cost &amp; Safety Tools →
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </article>
    </>
  )
}
