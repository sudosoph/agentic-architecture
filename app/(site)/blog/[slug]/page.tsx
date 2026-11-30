import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts, getPost, type BlogTrack } from '@/lib/mdx'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { EditorialPlate, getPlateForPost } from '@/components/ui/editorial-plate'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { ArticleShareBar } from '@/components/site/article-share-bar'
import { ArticleProseEnhancer } from '@/components/site/article-prose-enhancer'
import { ArticleExplanatoryTool } from '@/components/site/article-explanatory-tool'
import { ReadingProgress } from '@/components/site/reading-progress'
import { SITE_CONFIG } from '@/lib/site-config'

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

  const plate = getPlateForPost(slug, trackKey)
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/blog/${slug}`
  const heroImageUrl = `${SITE_CONFIG.siteUrl}${plate.src}`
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
          '@type': 'Person',
          '@id': `${SITE_CONFIG.siteUrl}/#person`,
          name: SITE_CONFIG.authorName,
          url: `${SITE_CONFIG.siteUrl}/about`,
          sameAs: [SITE_CONFIG.linkedinUrl, SITE_CONFIG.substackUrl],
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
  const briefingBullets =
    Array.isArray(post.frontmatter.briefing) && post.frontmatter.briefing.length > 0
      ? post.frontmatter.briefing
      : [post.frontmatter.description]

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
          {/* Swiss Studio Article Header */}
          <header className="border-b border-border pb-8 space-y-4">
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
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-fg leading-[1.08]">
              {post.frontmatter.title}
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {post.frontmatter.description}
            </p>

            {post.frontmatter.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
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
          </header>

          {/* 30-Second Executive Briefing Box */}
          <div className="briefing-box mt-8 space-y-2.5">
            <p className="text-xs font-semibold text-fg">30-Second Briefing</p>
            <ul className="space-y-1.5 text-sm text-fg/90 leading-relaxed">
              {briefingBullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-muted select-none">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {post.toc.length >= 2 && (
              <p className="text-xs text-muted pt-2 border-t border-border">
                Covers: {post.toc.slice(0, 4).map(t => t.text).join(' · ')}
              </p>
            )}
          </div>

          {/* Editorial Photography Plate Breaking Up Briefing & Prose */}
          <div className="mt-7">
            <EditorialPlate
              {...getPlateForPost(slug, trackKey)}
              aspectClass="aspect-[16/10]"
              priority
            />
          </div>

          {/* Mobile TOC */}
          {showToc && (
            <details className="lg:hidden mt-6 rounded-md border border-border bg-surface p-4">
              <summary className="text-xs font-semibold text-fg cursor-pointer">
                In this essay ({post.toc.length})
              </summary>
              <ul className="mt-3 space-y-1.5">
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

          {/* Calm 65ch Prose Body With Interactive Matrix & Template Toolbars */}
          <ArticleProseEnhancer slug={slug} title={post.frontmatter.title} html={post.html} />

          {/* Contextual Interactive Explanatory Workbench */}
          <ArticleExplanatoryTool slug={slug} track={trackKey} />

          {/* Share & Cross-Surface Reference Strip */}
          <div className="mt-10">
            <ArticleShareBar slug={slug} title={post.frontmatter.title} />
          </div>

          {/* 3-Surface Author & Substack Coherence Card */}
          <div className="mt-6 rounded-md border border-border bg-bg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <p className="font-display text-sm font-semibold text-fg">
                Written by {SITE_CONFIG.authorName} · {SITE_CONFIG.location}
              </p>
              <p className="text-xs text-muted leading-relaxed">
                AI architect specializing in workflow automation and AI engineering: CS at Columbia
                for systems architecture, McKinsey for enterprise software strategy, dozens of
                internal AI workshops led at Google (6+ teams trained), and Women Who Code speaker
                (selected 1 of 80 from 3,000+ submissions on local, offline AI). Read weekly notes
                on{' '}
                <a
                  href={SITE_CONFIG.substackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg"
                >
                  Substack
                </a>{' '}
                or explore hands-on courses inside{' '}
                <Link
                  href="/courses"
                  className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg"
                >
                  The Agentic Architect Lab
                </Link>
                .
              </p>
            </div>
            <Link
              href="/about"
              className="text-xs font-semibold text-fg hover:text-accent shrink-0"
            >
              About the 3 surfaces →
            </Link>
          </div>

          {/* Quiet Track-Aware Practice Bridge */}
          <Card className="mt-14 p-6 md:p-8 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-muted">
                {trackKey === 'small-business'
                  ? 'Courses & Implementation'
                  : 'Architecture & Advisory'}
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.024em] text-fg">
                {trackKey === 'small-business'
                  ? 'Put these workflow patterns into daily operation'
                  : 'Evaluate your stack or explore fractional technical leadership'}
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                {trackKey === 'small-business'
                  ? 'Explore hands-on tracks inside the Agentic Architect Lab, score your recurring chores with the free 20/80 Kit, or book a 20-minute scoping call for custom builds and workshops.'
                  : 'Run the unified-memory sizer in The Sovereign Stack, browse my technical notes, or explore Fractional CAIO and AI CTO partnerships.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="primary"
                size="md"
                href={trackKey === 'small-business' ? '/courses' : '/sovereign-stack'}
              >
                {trackKey === 'small-business'
                  ? 'Explore the Lab & Courses'
                  : 'Open Sovereign Stack'}
              </Button>
              <Button variant="outline" size="md" href="/work-with-me">
                Work With Me
              </Button>
            </div>
          </Card>

          {/* Related Cluster Essays */}
          {relatedPosts.length > 0 && (
            <section className="mt-12 space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.024em] text-fg">
                  Continue in {TRACK_LABELS[trackKey]}
                </h2>
                <Link
                  href={`/blog?track=${trackKey}`}
                  rel="nofollow"
                  className="text-xs font-medium text-muted hover:text-fg"
                >
                  View track
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedPosts.map(rel => {
                  const relPlate = getPlateForPost(rel.slug, rel.track ?? trackKey)
                  return (
                    <Link key={rel.slug} href={`/blog/${rel.slug}`} className="block group">
                      <Card
                        interactive
                        className="overflow-hidden h-full flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg">
                            <img
                              src={relPlate.src}
                              alt={relPlate.alt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </div>
                          <div className="px-4 space-y-1.5">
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

          {/* Single Clean Newsletter Signup */}
          <div className="mt-12 pt-8 border-t border-border">
            <NewsletterSignup source={`post:${slug}`} />
          </div>

          <div className="mt-8 flex items-center justify-between text-xs text-muted">
            <Link href="/blog" className="hover:text-fg">
              All writing
            </Link>
            <Link href="/rss.xml" className="hover:text-fg">
              RSS Feed
            </Link>
          </div>
        </div>

        {/* Desktop Sticky Rail */}
        {showToc && (
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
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

              <div className="pt-4 border-t border-border space-y-2 text-xs">
                <p className="font-semibold text-fg">Reference Hubs</p>
                <ul className="space-y-1.5 text-muted">
                  <li>
                    <Link href="/what-is-an-agentic-architect" className="hover:text-fg">
                      4-Layer Reference Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/courses" className="hover:text-fg">
                      Agentic Architect Lab
                    </Link>
                  </li>
                  <li>
                    <Link href="/starter-kit" className="hover:text-fg">
                      20/80 Task Readiness Kit
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        )}
      </article>
    </>
  )
}
