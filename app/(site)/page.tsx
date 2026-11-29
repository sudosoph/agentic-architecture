import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/mdx'
import { Button } from '@/components/ui/button'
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
        'Hands-On AI Workflow Courses & Skool Lab',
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

const HERO_SURFACES = [
  {
    index: '01 · Field Guides',
    meta: 'Free Library',
    title: 'Practical Guides & Benchmarks',
    body: 'Start with my plain-English guide on which AI model to use right now, when to buy software vs. build your own workflow, and the 12-chapter Sovereign Stack.',
    cta: 'Read the model guide →',
    href: '/blog/which-ai-to-use-right-now',
  },
  {
    index: '02 · Advisory & Sprints',
    meta: 'For Teams',
    title: 'Work With Me',
    body: 'Start with a bounded 2-week stack diagnostic, a Forward Deployed workflow sprint, or a hands-on team workshop built inside your own accounts.',
    cta: 'Explore team engagements →',
    href: '/work-with-me',
  },
  {
    index: '03 · Courses',
    meta: 'Self-Paced & Live',
    title: 'The Agentic Architect Lab',
    body: 'Hands-on courses and playbooks for operators and builders designing calm Claude workspaces, smart model routing, and repeatable workflows.',
    cta: 'Start Lesson 1.1 free →',
    href: '/courses',
  },
]

const START_HERE_QUESTIONS = [
  {
    code: '01 · Living Model Guide',
    question: 'Which model fits which job right now?',
    detail:
      'Separate models, chat apps, and workspace harnesses across fast workhorses, deep planners, and private compute.',
    href: '/blog/which-ai-to-use-right-now',
  },
  {
    code: '02 · Stack Architecture',
    question: 'How do real stacks work past fragile integrations?',
    detail:
      'Why wiring one model straight to raw SaaS connectors breaks, and how the 4-layer workflow stack holds up.',
    href: '/what-is-an-agentic-architect',
  },
  {
    code: '03 · Team Rollout',
    question: 'How do we bring AI to non-technical & technical teams?',
    detail:
      'Why slide-heavy prompt seminars fade by Friday, and how shared folders and domain checks make adoption stick.',
    href: '/blog/why-team-ai-trainings-fail-and-what-sticks',
  },
  {
    code: '04 · Local & Private AI',
    question: 'When does private local or offline AI make sense?',
    detail:
      'Unit economics, data boundaries, and hardware sizing across zero-retention cloud APIs and local open weights.',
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

      {/* Edge-to-edge Swiss Studio Structural Grid inside the framed sheet */}
      <div className="-mx-6 sm:-mx-8 -mt-9 sm:-mt-11 -mb-14 sm:-mb-16 divide-y divide-border">
        {/* 01. Asymmetric 12-Column Swiss Studio Blueprint Hero */}
        <section
          data-testid="hero-section"
          className="grid grid-cols-1 lg:grid-cols-12 bg-surface"
        >
          <div className="lg:col-span-8 p-6 sm:p-10 lg:p-12 lg:border-r border-border flex flex-col justify-between gap-6 reveal-up">
            <div className="space-y-5">
              <p className="font-mono text-xs text-muted">
                {SITE_CONFIG.authorName} · {SITE_CONFIG.location}
              </p>

              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.032em] text-fg leading-[1.06]">
                Practical AI workflows and systems your team can actually run.
              </h1>

              <p className="text-base sm:text-[17px] text-muted leading-relaxed max-w-xl">
                Hi, I&apos;m Sophia, an AI architect specializing in workflow automation and AI
                engineering. Drawing on Computer Science at Columbia for systems design, enterprise
                software consulting at McKinsey for build-vs-buy strategy, and dozens of internal AI
                workshops led at Google for team adoption, I help leaders and teams navigate fast
                model shifts, pick the right model per job, and build durable workflows past brittle
                single-model integrations.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <NewsletterSignup
                source="homepage-hero"
                variant="inline"
                buttonVariant="accent"
                placeholder="Enter your email for weekly field notes..."
                buttonLabel="Subscribe"
              />
              <p className="text-xs text-muted">
                One practical dispatch a week on Substack, plus the Start-Here Field Guide right away.{' '}
                <Link
                  href="/what-is-an-agentic-architect"
                  className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg"
                >
                  New here? Read how the 4 layers fit together
                </Link>
              </p>
            </div>
          </div>

          {/* Right-hand "Pick Where to Start" 3-Path Stack */}
          <div className="lg:col-span-4 divide-y divide-border border-t lg:border-t-0 border-border flex flex-col justify-between bg-surface reveal-up reveal-delay-1">
            <div className="px-6 sm:px-7 py-2.5 bg-bg font-mono text-[11px] font-medium text-muted">
              Pick where to start
            </div>
            {HERO_SURFACES.map(surface => (
              <Link
                key={surface.index}
                href={surface.href}
                className="swiss-cell p-6 sm:px-7 sm:py-5 flex-1 flex flex-col justify-between gap-2 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted tabular-nums">
                    <span className="text-accent font-medium">{surface.index}</span>
                    <span>{surface.meta}</span>
                  </div>
                  <h2 className="font-display text-base sm:text-[17px] font-semibold tracking-[-0.02em] text-fg group-hover:text-accent transition-colors leading-snug">
                    {surface.title}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-muted leading-relaxed">
                    {surface.body}
                  </p>
                </div>
                <span className="text-xs font-medium text-fg group-hover:text-accent transition-colors pt-1">
                  {surface.cta}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 01b. Curated "Start Here by Question" Canonical Strip */}
        <section data-testid="start-here-strip" className="bg-surface">
          <div className="px-6 sm:px-8 py-2.5 bg-bg border-b border-border flex items-center justify-between text-xs">
            <span className="font-mono text-[11px] font-medium text-accent">
              Start Here · Four Core Decisions
            </span>
            <span className="text-muted hidden sm:inline">
              Written in plain English for business leaders, operators, and engineering leads
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {START_HERE_QUESTIONS.map((item, idx) => {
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
                    Read guide →
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* 02. Interactive Blog Categories, Topic Clusters, Featured Grid & Tabular Index */}
        <HomeWritingExplorer posts={allPosts} />

        {/* 03. Cornerstone 4-Layer Architecture Split Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 bg-surface">
          <div className="lg:col-span-6 p-6 sm:p-10 lg:border-r border-border flex flex-col justify-center space-y-4">
            <p className="font-mono text-xs font-medium text-accent">How I Build</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.028em] text-fg leading-[1.14]">
              Why shared folders and a quick human check beat browser chat tabs.
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Teams rarely get stuck because the model isn&apos;t smart enough. They get stuck
              because everyone re-types context in isolated chat windows, or an outside agency hands
              over a black box nobody in-house can fix. Every workflow I teach and build separates
              four simple layers your team owns end to end.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button variant="primary" size="md" href="/what-is-an-agentic-architect">
                Read the 4-Layer Guide
              </Button>
              <Button variant="outline" size="md" href="/starter-kit">
                Score One Workflow Free
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 bg-bg/65 border-t lg:border-t-0 border-border flex flex-col justify-center">
            <figure className="m-0 bg-surface border border-border rounded-md p-4 sm:p-5">
              <svg
                viewBox="0 0 520 264"
                role="img"
                aria-label="Four-layer workflow architecture from shared context folders to human sign-off"
              >
                <rect x="16" y="14" width="488" height="46" rx="5" fill="#F7F8FA" stroke="#DCE0E6" />
                <text x="32" y="34" fill="#15181E" fontSize="12" fontWeight="600">
                  Layer 01 · Shared Context Folders
                </text>
                <text x="32" y="50" fill="#5D6472" fontSize="11">
                  Plain-text rules, good examples, and checklists your team can edit
                </text>

                <line x1="260" y1="60" x2="260" y2="76" stroke="#15181E" strokeWidth="1.4" />

                <rect
                  x="16"
                  y="76"
                  width="488"
                  height="46"
                  rx="5"
                  fill="#FFFFFF"
                  stroke="#106952"
                  strokeWidth="1.5"
                />
                <text x="32" y="96" fill="#106952" fontSize="12" fontWeight="600">
                  Layer 02 · Right-Sized Tools &amp; Models
                </text>
                <text x="32" y="112" fill="#5D6472" fontSize="11">
                  Fast everyday models for 80% of tasks, deeper reasoning when it counts
                </text>

                <line x1="260" y1="122" x2="260" y2="138" stroke="#15181E" strokeWidth="1.4" />

                <rect x="16" y="138" width="488" height="46" rx="5" fill="#F7F8FA" stroke="#DCE0E6" />
                <text x="32" y="158" fill="#15181E" fontSize="12" fontWeight="600">
                  Layer 03 · Simple Checks &amp; Spend Caps
                </text>
                <text x="32" y="174" fill="#5D6472" fontSize="11">
                  Real test cases, format checks, and clear budget limits per run
                </text>

                <line x1="260" y1="184" x2="260" y2="200" stroke="#15181E" strokeWidth="1.4" />

                <rect x="16" y="200" width="488" height="46" rx="5" fill="#F7F8FA" stroke="#DCE0E6" />
                <text x="32" y="220" fill="#15181E" fontSize="12" fontWeight="600">
                  Layer 04 · Draft First, Human Approves
                </text>
                <text x="32" y="236" fill="#5D6472" fontSize="11">
                  Staged drafts before client actions, with a clean history of every decision
                </text>
              </svg>
              <figcaption className="mt-3 pt-2.5 border-t border-border text-xs text-muted leading-relaxed">
                Figure 1 · Four simple layers that keep AI workflows reliable, affordable, and owned
                by your team.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 04. Swiss Studio Dispatch Footer Band */}
        <div className="p-6 sm:p-10 bg-surface">
          <NewsletterSignup source="homepage" buttonVariant="accent" />
        </div>
      </div>
    </>
  )
}
