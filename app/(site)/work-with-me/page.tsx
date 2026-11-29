import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EditorialPlate, EDITORIAL_PLATES } from '@/components/ui/editorial-plate'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Work With Sophia · AI Diagnostics, Forward Deployed Sprints & Team Workshops',
  description:
    'Start with a bounded 2-week AI stack and build-vs-buy diagnostic, scope a Forward Deployed workflow sprint, or bring Sophia in for Fractional CAIO / AI CTO leadership and team training.',
  alternates: { canonical: '/work-with-me' },
}

const PROCESS_STEPS = [
  {
    step: '01 · Context',
    title: 'Share One Bottleneck',
    body: 'Answer three brief questions when you book so I can inspect your current tools, data boundaries, and workflow volume ahead of time.',
  },
  {
    step: '02 · 20-Min Fit Check',
    title: 'Scope, Boundaries & Fit',
    body: 'We check your stack constraints, privacy rules, and internal ownership to confirm whether a 2-week diagnostic, team lab, or build sprint fits.',
  },
  {
    step: '03 · Diagnostic Wedge',
    title: 'Diagnose Before Building',
    body: 'Most partnerships start with a bounded 2-week architecture review or live workflow lab so you have a clear written plan before committing to code.',
  },
  {
    step: '04 · Handoff',
    title: 'Owned Inside Your Accounts',
    body: 'Every repo, context folder, eval check, and playbook ships in your own accounts. I take on at most two active team sprints per quarter so every handoff stays hands-on.',
  },
]

const ENGAGEMENT_PATHS = [
  {
    tag: 'Fastest Team Adoption · L&D or Exec Budget',
    title: 'Private Team Cohort & Executive Workflow Lab',
    detail:
      'Hands-on training from an active builder, not management-consulting slide decks. Available as a focused 1-day executive intensive or a tailored 4-week private cohort splitting business leaders and engineers onto role-matched labs.',
    standard:
      'Deliverables: Role-matched live build sessions, shared company model-routing & data-tier charter, and working SKILL.md folders inside the accounts you already own.',
    href: SITE_CONFIG.cal.speaking,
    cta: 'Book Private Cohort Fit Call',
    secondaryHref: '/downloads/sophia-stein-executive-speaking-and-workshops.pdf',
    secondaryCta: 'Download 2-Page Workshop One-Sheet',
  },
  {
    tag: 'Architecture Wedge · 14 Days',
    title: '2-Week Stack Diagnostic & Working Workflow Slice',
    detail:
      'Clarify which model fits each job, audit overlapping AI SaaS seats and Green/Amber/Red vendor data liability before Q1 renewals, and wire one working Draft-First workflow slice on a real Monday bottleneck inside your own accounts by Friday of Week 2.',
    standard:
      'Deliverables: Seat consolidation & ZDR security audit, 1 live Draft-First workflow slice on real inputs, and written build-vs-buy specification.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Book Diagnostic Fit Call',
    secondaryHref: '/downloads/forward-deployed-ai-scoping-guide.md',
    secondaryCta: 'Download Scoping Guide',
  },
  {
    tag: 'Implementation & Executive Oversight',
    title: 'Forward Deployed Sprint & Fractional CAIO / CTO',
    detail:
      'Move past fragile single-model connectors: embedded 2-to-4 week engineering sprints shipping multi-model routing and 25-case binary Golden Evals, or ongoing Fractional CAIO / AI CTO architecture leadership.',
    standard:
      'Ownership rule: Zero black-box lock-in. Every repo, skill folder, and evaluation check ships inside your own cloud and workspace accounts.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Scope a Sprint or Advisory Cadence',
    secondaryHref: '/fractional-ai-cto',
    secondaryCta: 'Explore Fractional CAIO / CTO',
  },
]

const REFERENCE_BLUEPRINTS = [
  {
    code: 'Blueprint 01 · Operations & GTM',
    title: 'Intake, Research & Proposal Triage',
    before:
      'Leads and client requests sit in inboxes while senior staff spend 60 to 90 minutes pulling context across docs, past scopes, and web tabs before every call.',
    architecture:
      'Shared Markdown operating rules, parallel search and CRM enrichment, right-sized fast model routing, and a staged pre-call dossier with draft scoping options.',
    outcome:
      'Consistent pre-call briefs and first-draft proposals ready for a 2-minute human review inside the team workspace, with zero unattended external emails.',
  },
  {
    code: 'Blueprint 02 · Engineering & Governance',
    title: 'Multi-Model Routing & Data-Boundary Governance',
    before:
      'Departments pay for overlapping chat licenses while routing routine extraction through frontier models without retention controls, spend caps, or regression tests.',
    architecture:
      'Zero-data-retention API boundaries, tiered routing (fast workhorse models for 80% of runs, deep planners for complex synthesis), spend circuit breakers, and binary pass/fail eval suites.',
    outcome:
      'Predictable cost per verified task, clean compliance audit trails, and portable prompts that survive model upgrades without vendor lock-in.',
  },
  {
    code: 'Blueprint 03 · Dozens of Workshops & 6+ Teams',
    title: 'Cross-Functional Team Workflow Rollout',
    before:
      'Generic prompt-engineering slide decks generate a day of excitement, then non-technical and technical teammates alike revert to manual copy-paste habits by Monday morning.',
    architecture:
      'Hands-on working lab built on real Monday bottlenecks: clear rules for picking the right model per job, shared three-file context folders, and domain-expert verification checklists.',
    outcome:
      'Business functions and engineering leads leave with working, tested playbooks running inside their own accounts rather than static workshop slides.',
  },
]

const ALTERNATIVES_ROWS = [
  {
    option: 'Internal DIY Chat Tabs',
    typical: 'Every employee prompts from scratch in isolated browser tabs; context disappears when tabs close.',
    tradeoff: 'Fast to start, but inconsistent quality makes outputs unsafe for real client or operational work.',
  },
  {
    option: 'Slide-Deck Strategy Firms',
    typical: 'Multi-week stakeholder interviews ending in a 60-slide use-case PDF disconnected from actual code.',
    tradeoff: 'High advisory overhead while your internal team still has to figure out routing, permissions, and evals.',
  },
  {
    option: 'Black-Box Automation Agencies',
    typical: 'Fragile webhook chains hosted inside the agency accounts without documentation or eval gates.',
    tradeoff: 'Creates permanent maintenance lock-in whenever an upstream API or model version changes.',
  },
  {
    option: 'Agentic Architect (In-Repo & Team-Owned)',
    typical: 'Start with a bounded 2-week diagnostic, then ship plain-text context folders, eval checks, and clean workflows inside your accounts.',
    tradeoff: 'Selective quarterly sprint capacity, designed so your own team owns and runs everything after handoff.',
  },
]

const WORK_FAQS = [
  {
    q: 'Why begin with a 2-week diagnostic or workshop before a build sprint?',
    a: 'Half of the workflows teams initially ask to automate are better solved by cutting overlapping software or tightening a single context folder. A bounded 2-week diagnostic protects your budget, maps data boundaries cleanly, and produces a fixed spec if a sprint makes sense.',
  },
  {
    q: 'Do we need dedicated AI engineers on staff to maintain what gets built?',
    a: 'No. I avoid brittle autonomous loops when an inspectable four-layer workflow solves the problem cleanly. Every engagement ships with plain-English playbooks, pass/fail test checks, and live team training.',
  },
  {
    q: 'What happens on the initial 20-minute call?',
    a: 'It is a focused fit and scope conversation, not a sales pitch. We look at the bottleneck you shared, check data and timeline constraints, and confirm whether a 2-week diagnostic, workshop, or fractional cadence is the right next step.',
  },
]

export default function WorkWithMePage() {
  const workLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_CONFIG.siteUrl}/work-with-me#service`,
        name: '2-Week AI Stack Diagnostics, Forward Deployed Workflow Sprints & Team Workshops',
        provider: {
          '@type': 'Organization',
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
          name: SITE_CONFIG.siteName,
        },
        areaServed: ['Boulder, CO', 'Denver, CO', 'United States'],
      },
      {
        '@type': 'FAQPage',
        mainEntity: WORK_FAQS.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(workLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="space-y-14">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>Advisory, Diagnostics &amp; Forward Deployed Sprints · Boulder, CO &amp; Remote</span>
            <Link href="/courses" className="hover:text-fg underline underline-offset-3">
              Looking for self-paced courses instead? Visit the Lab
            </Link>
          </div>

          <PageHeader
            title="Clear AI decisions and durable workflows your team actually owns."
            description="I'm an AI architect specializing in workflow automation and AI engineering: combining Computer Science at Columbia (systems design), enterprise software consulting at McKinsey (build-vs-buy strategy), and dozens of internal AI workshops led at Google (team adoption) to help leaders pick the right models, align non-technical and technical teams, and build reliable stacks past fragile single-model integrations."
          />
        </div>

        <EditorialPlate
          {...EDITORIAL_PLATES.seminar}
          aspectClass="aspect-[21/9]"
          priority
        />

        {/* Open 4-Column Swiss Hairline Strip */}
        <section className="space-y-3">
          <p className="text-xs font-medium text-muted">How Working Together Works</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-md bg-surface">
            {PROCESS_STEPS.map((item, idx) => {
              const cellBorders =
                idx === 0
                  ? 'border-b sm:border-r lg:border-b-0 border-border'
                  : idx === 1
                    ? 'border-b lg:border-b-0 lg:border-r border-border'
                    : idx === 2
                      ? 'border-b sm:border-b-0 sm:border-r border-border'
                      : ''
              return (
                <div key={item.step} className={`p-5 space-y-2 ${cellBorders}`}>
                  <p className="font-mono text-xs font-medium text-accent tabular-nums">
                    {item.step}
                  </p>
                  <h2 className="text-base font-semibold text-fg">{item.title}</h2>
                  <p className="text-xs text-muted leading-relaxed">{item.body}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Focused 3-Card Specialist Team Grid */}
        <section id="offers" className="space-y-5 scroll-mt-20">
          <div>
            <p className="text-xs font-medium text-muted">Team Engagements</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
              Start with a 2-week diagnostic, then build or enable what earns its keep
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENGAGEMENT_PATHS.map((offer, index) => (
              <Card
                key={offer.title}
                className={`p-6 flex flex-col justify-between space-y-5 ${
                  index === 0 ? 'border-accent/55' : ''
                }`}
              >
                <div className="space-y-3">
                  <Badge variant={index === 0 ? 'accent' : 'tag'}>{offer.tag}</Badge>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{offer.detail}</p>
                  <div className="rounded-md border border-border bg-bg p-3 text-xs text-fg/90 leading-relaxed">
                    {offer.standard}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Button variant={index === 0 ? 'primary' : 'outline'} size="md" href={offer.href}>
                    {offer.cta}
                  </Button>
                  {'secondaryHref' in offer &&
                    offer.secondaryHref &&
                    (offer.secondaryHref.startsWith('/downloads/') ? (
                      <a
                        href={offer.secondaryHref}
                        download
                        className="press-scale inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium text-muted bg-transparent hover:text-fg hover:bg-surface-elevated"
                      >
                        {offer.secondaryCta}
                      </a>
                    ) : (
                      <Button variant="ghost" size="md" href={offer.secondaryHref}>
                        {offer.secondaryCta}
                      </Button>
                    ))}
                </div>
              </Card>
            ))}
          </div>

          <p className="text-xs text-muted pt-1">
            Building solo or training internal champions at your own pace? Explore unlocked lessons in{' '}
            <Link href="/courses" className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg">
              The Agentic Architect Lab
            </Link>{' '}
            or score one workflow free in the{' '}
            <Link href="/starter-kit" className="text-fg font-medium underline underline-offset-3 decoration-border hover:decoration-fg">
              20/80 Starter Kit
            </Link>
            .
          </p>
        </section>

        {/* 3 Concrete Reference Architecture Blueprints (Before -> Architecture -> Outcome) */}
        <section className="space-y-5">
          <div>
            <p className="text-xs font-medium text-muted">Reference Architecture Blueprints</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
              What changes between scattered chat tabs and an owned workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {REFERENCE_BLUEPRINTS.map(item => (
              <Card key={item.title} className="p-6 flex flex-col space-y-4">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] font-medium text-accent">{item.code}</p>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg leading-snug">
                    {item.title}
                  </h3>
                </div>

                <dl className="space-y-3 text-xs leading-relaxed border-t border-border pt-3">
                  <div>
                    <dt className="font-mono text-[11px] font-medium text-fg">Before</dt>
                    <dd className="text-muted mt-0.5">{item.before}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] font-medium text-accent">
                      4-Layer Architecture
                    </dt>
                    <dd className="text-fg/90 mt-0.5">{item.architecture}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] font-medium text-fg">Outcome</dt>
                    <dd className="text-muted mt-0.5">{item.outcome}</dd>
                  </div>
                </dl>
              </Card>
            ))}
          </div>
        </section>

        {/* Competitive Alternatives Table (April Dunford Positioning Matrix) */}
        <section className="space-y-4">
          <div>
            <p className="text-xs font-medium text-muted">Why Teams Bring Me In</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
              How in-repo workflow architecture compares to common alternatives
            </h2>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-surface-elevated border-b border-border text-xs text-muted">
                <tr>
                  <th scope="col" className="p-4 font-semibold text-fg">
                    Path
                  </th>
                  <th scope="col" className="p-4 font-semibold text-fg">
                    What Usually Happens
                  </th>
                  <th scope="col" className="p-4 font-semibold text-fg">
                    Operational Trade-Off
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ALTERNATIVES_ROWS.map((row, idx) => (
                  <tr
                    key={row.option}
                    className={`align-top ${
                      idx === ALTERNATIVES_ROWS.length - 1 ? 'bg-surface-elevated/60 font-medium' : ''
                    }`}
                  >
                    <td className="p-4 min-w-[11rem] sm:w-56 font-medium text-fg">{row.option}</td>
                    <td className="p-4 min-w-[14rem] text-xs sm:text-sm text-muted leading-relaxed">
                      {row.typical}
                    </td>
                    <td className="p-4 min-w-[14rem] text-xs sm:text-sm text-muted leading-relaxed">
                      {row.tradeoff}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Calm Single-Row Fit Check & Written Note */}
        <Card className="p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-medium text-muted">First Step</p>
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg">
              Bring one recurring bottleneck to a 20-minute fit check.
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              We will review your current stack boundaries, privacy requirements, and team goals to
              see whether a 2-week diagnostic, workshop, or workflow sprint makes sense. Prefer
              writing first? Send a note on{' '}
              <Link href="/contact" className="text-fg underline underline-offset-3 decoration-border">
                Contact
              </Link>{' '}
              or inspect my benchmarks in{' '}
              <Link href="/research" className="text-fg underline underline-offset-3 decoration-border">
                Research
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="primary" size="md" href={SITE_CONFIG.cal.scoping}>
              Book 20-Min Fit Call
            </Button>
            <Button variant="outline" size="md" href="/contact">
              Send a Note
            </Button>
          </div>
        </Card>

        <section className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
            Common questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {WORK_FAQS.map(faq => (
              <Card key={faq.q} className="p-6 space-y-2">
                <h3 className="text-sm font-semibold text-fg leading-snug">{faq.q}</h3>
                <p className="text-xs text-muted leading-relaxed">{faq.a}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
