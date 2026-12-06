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

const ENTITY_PROFILES = [SITE_CONFIG.substackUrl, SITE_CONFIG.linkedinUrl]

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
      '@type': 'ProfessionalService',
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.siteName,
      legalName: SITE_CONFIG.legalName,
      description: SITE_CONFIG.tagline,
      url: SITE_CONFIG.siteUrl,
      logo: `${SITE_CONFIG.siteUrl}/icon.svg`,
      image: `${SITE_CONFIG.siteUrl}/opengraph-image`,
      founder: { '@id': `${SITE_CONFIG.siteUrl}/#person` },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Boulder',
        addressRegion: 'CO',
        addressCountry: 'US',
      },
      serviceType: [
        'AI Systems Architecture & Executive Advisory',
        'Applied AI Courses & Team Workshops',
        'Fractional Chief AI Officer & Fractional AI CTO',
        'Corporate AI Workshops & Executive Seminars',
      ],
      sameAs: ENTITY_PROFILES,
    },
    {
      '@type': 'Person',
      '@id': `${SITE_CONFIG.siteUrl}/#person`,
      name: SITE_CONFIG.authorName,
      jobTitle: 'AI Architect specializing in Workflow Automation & AI Engineering',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Columbia University',
      },
      url: `${SITE_CONFIG.siteUrl}/about`,
      worksFor: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
      sameAs: ENTITY_PROFILES,
    },
  ],
}

const START_HERE_ESSAYS = [
  {
    code: 'Workflows',
    question: 'Why SAP just backed n8n at $5.2B',
    detail:
      'What Zapier and Make still nail for $0 to $20, and where per-step AI billing breaks.',
    href: '/blog/why-sap-backed-n8n-and-when-zapier-wins',
  },
  {
    code: 'Security',
    question: 'Two bugs that break private AI workflows',
    detail:
      'How a single PDF hijacks naive MCP fetch tools, and the simple guardrails that stop it.',
    href: '/blog/two-bugs-that-break-private-ai-workflows',
  },
  {
    code: 'Model Guide',
    question: 'Which AI model fits which job right now',
    detail:
      'Honest breakdowns across fast everyday models, deep planners, and private open weights.',
    href: '/blog/which-ai-to-use-right-now',
  },
  {
    code: 'Free Book',
    question: 'The Sovereign Stack (12 chapters)',
    detail:
      'Private compute economics, data boundaries, and local hardware vs. cloud break-even math.',
    href: '/sovereign-stack',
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
        {/* 01. Clean Single-Focus Publication Hero */}
        <section
          data-testid="hero-section"
          className="p-6 sm:p-10 lg:p-12 bg-surface space-y-6 reveal-up"
        >
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs text-muted">
              {SITE_CONFIG.authorName} · {SITE_CONFIG.location}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.032em] text-fg leading-[1.06]">
              Sovereign AI, workflow automation, and systems your team can actually run.
            </h1>

            <p className="text-base sm:text-[17px] text-muted leading-relaxed max-w-2xl">
              I&apos;m Sophia Stein. Every week I unpack how AI news, benchmarks, and research
              reshape real workflows and private stacks. I currently lead AI workshops at Google,
              worked earlier at McKinsey, and studied CS at Columbia.
            </p>
          </div>

          <div className="space-y-2.5 max-w-xl">
            <NewsletterSignup
              source="homepage-hero"
              variant="inline"
              buttonVariant="accent"
              placeholder="Enter your email for weekly essays..."
              buttonLabel="Subscribe"
            />
            <p className="text-xs text-muted leading-relaxed">
              Two independent dispatches a week on Substack (Tuesday deep dive + Friday live
              signal). Vendor-neutral, zero hype.{' '}
              <Link
                href="/about"
                className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg"
              >
                About Sophia
              </Link>
              {' · '}
              <Link
                href="/work-with-me"
                className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg"
              >
                Need help with your team&apos;s AI stack? Work with me →
              </Link>
            </p>
          </div>
        </section>

        {/* 02. Compact Essential Essays Strip */}
        <section data-testid="start-here-strip" className="bg-surface">
          <div className="px-6 sm:px-8 py-2.5 bg-bg border-b border-border flex items-center justify-between text-xs">
            <span className="font-mono text-[11px] font-medium text-accent">
              Start Here · Essential Reading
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
                    Read essay →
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
