import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/mdx'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { HomeWritingExplorer } from '@/components/site/home-writing-explorer'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
}

const ENTITY_PROFILES = [SITE_CONFIG.substackUrl]

const HOME_ENTITY_GRAPH_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_CONFIG.siteUrl}/#website`,
      url: `${SITE_CONFIG.siteUrl}/`,
      name: SITE_CONFIG.siteName,
      alternateName: ['agenticarchitect.ai', 'Agentic Architecture', SITE_CONFIG.legalName],
      description: SITE_CONFIG.tagline,
      inLanguage: 'en-US',
      publisher: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.siteName,
      legalName: SITE_CONFIG.legalName,
      description: SITE_CONFIG.tagline,
      url: SITE_CONFIG.siteUrl,
      logo: `${SITE_CONFIG.siteUrl}/icon.svg`,
      image: `${SITE_CONFIG.siteUrl}/opengraph-image`,
      serviceType: [
        'AI Systems Architecture & Executive Advisory',
        'Applied AI Courses & Team Workshops',
        'Fractional Chief AI Officer & Fractional AI CTO',
        'Corporate AI Workshops & Executive Seminars',
      ],
      sameAs: ENTITY_PROFILES,
    },
  ],
}

const START_HERE_ESSAYS = [
  {
    code: '01 · Courses & Pilot',
    question: 'Free lessons & upcoming live build-camps',
    detail:
      'Start four zero-code lessons today or claim early access to our flagship live cohorts.',
    href: '/courses',
    cta: 'Start free courses →',
  },
  {
    code: '02 · Interactive Tool',
    question: '36-Month AI Cost & Break-Even Calculator',
    detail:
      'Compare overlapping SaaS seats, API routing, and private local rigs using your real team numbers.',
    href: '/tools',
    cta: 'Run the math →',
  },
  {
    code: '03 · Stack Guide',
    question: 'Stop paying for 4 overlapping AI subscriptions',
    detail:
      'A clear breakdown of which models fit which daily job, and what you can cancel right now.',
    href: '/blog/which-ai-to-use-right-now',
    cta: 'Read guide →',
  },
  {
    code: '04 · Live Build Labs',
    question: 'Team workshops built to ship, not 60-slide keynotes',
    detail:
      'Inspect our 1-day Workshop Skeleton, 20-builder cap, and 60-minute portfolio build labs.',
    href: '/teaching',
    cta: 'See the skeleton →',
  },
]

export default function HomePage() {
  const allPosts = getAllPosts()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HOME_ENTITY_GRAPH_LD).replace(/</g, '\\u003c'),
        }}
      />

      <div className="-mx-6 sm:-mx-8 -mt-9 sm:-mt-11 -mb-14 sm:-mb-16 divide-y divide-border">
        {/* 01. Clean Brand-First Publication & Courses Hero */}
        <section
          data-testid="hero-section"
          className="p-6 sm:p-10 lg:p-12 bg-surface space-y-6 reveal-up"
        >
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs text-accent font-medium">
              {SITE_CONFIG.siteName} · AI Management, Owned Workflows &amp; Sovereign Stacks
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.032em] text-fg leading-[1.06]">
              Own your AI workflows. Cut the wrapper tax and brittle demos.
            </h1>

            <p className="text-base sm:text-[17px] text-muted leading-relaxed max-w-2xl">
              Independent field notes, real workstation benchmarks, and hands-on build labs for
              managers, founders, and technical leads who want private, guarded AI systems their
              teams actually run.
            </p>
          </div>

          <div className="space-y-2.5 max-w-xl">
            <NewsletterSignup
              source="homepage-hero"
              variant="inline"
              buttonVariant="accent"
              placeholder="Enter your email for weekly lab notes..."
              buttonLabel="Subscribe"
            />
            <p className="text-xs text-muted leading-relaxed">
              Two independent dispatches a week on Substack. Zero sponsorships, zero affiliate
              filler.{' '}
              <Link
                href="/courses"
                className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg"
              >
                Start free courses →
              </Link>
              {' · '}
              <Link
                href="/work-with-me"
                className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg"
              >
                Advisory &amp; labs
              </Link>
            </p>
          </div>
        </section>

        {/* 02. Compact Essential Reading & Courses Strip */}
        <section data-testid="start-here-strip" className="bg-surface">
          <div className="px-6 sm:px-8 py-2.5 bg-bg border-b border-border flex items-center justify-between text-xs">
            <span className="font-mono text-[11px] font-medium text-accent">
              Start Here · Greatest Hits &amp; Free Tools
            </span>
            <Link href="/blog" className="text-muted hover:text-fg">
              All {allPosts.length} essays →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {START_HERE_ESSAYS.map((item, idx) => {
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
                  key={item.href}
                  href={item.href}
                  className={`swiss-cell p-5 sm:p-6 flex flex-col justify-between gap-3 group ${cellBorders}`}
                >
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] font-medium text-accent">
                      {item.code}
                    </span>
                    <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-fg group-hover:text-accent transition-colors leading-snug">
                      {item.question}
                    </h2>
                    <p className="text-xs text-muted leading-relaxed">{item.detail}</p>
                  </div>
                  <span className="text-xs font-medium text-fg group-hover:text-accent transition-colors">
                    {item.cta}
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* 03. Latest Writing & Archive Explorer */}
        <HomeWritingExplorer posts={allPosts} />

        {/* 04. Bottom Subscribe Band */}
        <div className="p-6 sm:p-10 bg-surface">
          <NewsletterSignup source="homepage" buttonVariant="accent" />
        </div>
      </div>
    </>
  )
}
