import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Advisory & Labs · Two-Week AI Diagnostics, Build Sprints & Fractional AI Leadership',
  description:
    'Two-week AI stack diagnostics, embedded build sprints, and Fractional Chief AI Officer / AI CTO advisory for companies that want guarded AI systems their teams own.',
  alternates: { canonical: '/work-with-me' },
}

const OFFERS = [
  {
    tag: 'Recommended First Step · 2 Weeks · 2 Slots/Mo',
    title: 'Two-Week AI Diagnostic',
    detail:
      'Audit overlapping AI seats, close data and permission leaks, and ship one working workflow inside your own accounts with draft-first review gates and spend caps.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Book a diagnostic call',
    secondaryHref: '/downloads/ai-workflow-audit-checklist.md',
    secondaryCta: 'Audit checklist',
    download: true,
  },
  {
    tag: 'Hands-on · 2 to 4 Weeks',
    title: 'Build Sprint',
    detail:
      'Embedded delivery alongside your team to ship a core production workflow with regression checks, runbooks, and a clean handoff your staff owns.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Scope a sprint',
    secondaryHref: '/teaching',
    secondaryCta: 'See team build labs',
    download: false,
  },
  {
    tag: 'Ongoing · Post-Diagnostic Fit',
    title: 'Fractional AI Leadership',
    detail:
      'Part-time AI direction for leadership teams deciding what to build vs. buy, which subscriptions to cut, and how to roll changes out safely as Fractional Chief AI Officer or Fractional AI CTO.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Discuss fractional fit',
    secondaryHref: '#how-it-works',
    secondaryCta: 'How it works',
    download: false,
  },
]

const OUTCOMES = [
  {
    label: 'Deliverable 01 · Stack & Cost Cut List',
    title: 'A 90-day build-vs-buy and tool consolidation plan',
    detail:
      'Exact clarity on which per-seat wrappers to cancel, which models to route where, and what privacy rules your team can actually follow.',
  },
  {
    label: 'Deliverable 02 · Working System',
    title: 'One tested workflow running inside your own accounts',
    detail:
      'Wired into the tools you already pay for with draft-first human approval gates, scoped permissions, and hard per-run spending limits.',
  },
  {
    label: 'Deliverable 03 · Team Ownership',
    title: 'Clear runbooks and live handoff walkthrough',
    detail:
      'Plain documentation and pass/fail checks so your staff can run, debug, and extend the workflow without vendor lock-in.',
  },
]

const LAB_PATTERNS = [
  {
    pattern: 'Subscription Sprawl & Routing Math',
    problem: 'Teams paying for 4+ overlapping AI seats while routing simple chores to top-tier models.',
    artifactHref: '/tools',
    artifactLabel: 'Inspect the live 36-Month Cost Calculator →',
  },
  {
    pattern: 'Permission & Egress Lockdowns',
    problem: 'Shared admin keys, wide-open outbound network access, and zero step caps on agent loops.',
    artifactHref: '/blog/four-real-ai-agent-breaches',
    artifactLabel: 'Read the 4 real breach postmortems →',
  },
  {
    pattern: 'Draft-First Review & Guardrails',
    problem: 'Unreviewed agent outputs eroding trust or flooding managers with rubber-stamp rework.',
    artifactHref: '/blog/when-ai-agents-held-a-wedding',
    artifactLabel: 'See the 3 setup mistakes breakdown →',
  },
]

const STEPS = [
  {
    title: 'A 20-minute scoping call',
    body: 'Walk through the exact workflow bottleneck and constraints. We confirm fit before writing a single proposal.',
  },
  {
    title: 'Start with a fixed-scope diagnostic',
    body: 'Most teams start with the two-week diagnostic so you get working proof and a clear cut list before any ongoing commitment.',
  },
  {
    title: 'Everything lives in your accounts',
    body: 'Prompts, code, eval checks, and runbooks stay in your own workspace from day one.',
  },
]

const WORK_FAQS = [
  {
    q: 'Why start with the Two-Week AI Diagnostic instead of fractional leadership?',
    a: 'It removes risk on both sides. In two weeks you get a concrete tool cut list, a clear permission model, and one working workflow running in your own accounts before deciding if you want a sprint or ongoing Fractional Chief AI Officer support.',
  },
  {
    q: 'Do we need dedicated AI engineers on staff to maintain what ships?',
    a: 'No. Everything ships with clear runbooks, simple pass/fail checks, and a live walkthrough for the operators or engineers who will own it.',
  },
  {
    q: 'Can we test your approach before booking a call?',
    a: 'Yes. Start with the free courses, the live cost calculator, and the downloadable audit checklist on this site.',
  },
]

export default function WorkWithMePage() {
  const workLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_CONFIG.siteUrl}/work-with-me#service`,
        name: 'Two-Week AI Diagnostics, Build Sprints & Fractional AI Leadership',
        provider: {
          '@type': 'Organization',
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
          name: SITE_CONFIG.siteName,
        },
        areaServed: 'Worldwide',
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
      <div className="space-y-12">
        <PageHeader
          meta="Advisory & Labs · Capped at 2 Client Slots per Month"
          title="Advisory & Labs"
          description="Fixed-scope AI stack diagnostics, embedded build sprints, and fractional AI leadership for teams that want guarded systems they own outright."
        />

        <section id="offers" className="grid grid-cols-1 lg:grid-cols-3 gap-5 scroll-mt-20">
          {OFFERS.map((offer, index) => (
            <Card
              key={offer.title}
              className={`p-6 flex flex-col justify-between gap-6 ${
                index === 0 ? 'border-accent/55' : ''
              }`}
            >
              <div className="space-y-3">
                <div>
                  <Badge variant={index === 0 ? 'accent' : 'tag'}>{offer.tag}</Badge>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
                  {offer.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{offer.detail}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button variant={index === 0 ? 'primary' : 'outline'} size="sm" href={offer.href}>
                  {offer.cta}
                </Button>
                {offer.download ? (
                  <a
                    href={offer.secondaryHref}
                    download
                    className="bg-transparent text-xs font-medium text-muted hover:text-fg underline underline-offset-3"
                  >
                    {offer.secondaryCta}
                  </a>
                ) : (
                  <Link
                    href={offer.secondaryHref}
                    className="bg-transparent text-xs font-medium text-muted hover:text-fg underline underline-offset-3"
                  >
                    {offer.secondaryCta}
                  </Link>
                )}
              </div>
            </Card>
          ))}
        </section>

        {/* Fit Filter + Zero-Slide-Deck Guarantee */}
        <section className="grid grid-cols-1 md:grid-cols-2 border border-border divide-y md:divide-y-0 md:divide-x divide-border bg-bg">
          <div className="p-5 sm:p-6 space-y-2">
            <p className="font-mono text-[11px] font-medium text-accent">Built For</p>
            <p className="text-sm text-fg leading-relaxed">
              Founders, VPs, and engineering or ops leads with recurring workflows who want working
              systems inside their own accounts and zero vendor lock-in.
            </p>
          </div>
          <div className="p-5 sm:p-6 space-y-2">
            <p className="font-mono text-[11px] font-medium text-muted">
              Not a Fit · Zero-Slide-Deck Guarantee
            </p>
            <p className="text-sm text-muted leading-relaxed">
              Not built for 60-slide trend keynotes or hype demos. If a diagnostic doesn&apos;t
              deliver a concrete cut list and one live workflow in your accounts, we keep working at
              no extra charge until it ships.
            </p>
          </div>
        </section>

        <p className="text-sm text-muted -mt-4">
          Want a hands-on 1-day workshop or portfolio build lab instead?{' '}
          <Link href="/teaching" className="text-fg font-medium underline underline-offset-3">
            See workshops &amp; build labs
          </Link>
          . Want to learn on your own?{' '}
          <Link href="/courses" className="text-fg font-medium underline underline-offset-3">
            See courses
          </Link>
          .
        </p>

        <section className="space-y-5">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            What actually ships
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OUTCOMES.map(item => (
              <div
                key={item.title}
                className="rounded-lg border border-border bg-bg p-5 space-y-2"
              >
                <p className="font-mono text-[11px] font-medium text-accent">{item.label}</p>
                <h3 className="text-base font-semibold text-fg leading-snug">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
              Public lab proof behind every audit
            </h2>
            <p className="text-sm text-muted">
              Inspect the exact public models, security postmortems, and calculators we use inside
              client diagnostics.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 border border-border divide-y md:divide-y-0 md:divide-x divide-border bg-surface">
            {LAB_PATTERNS.map(item => (
              <div
                key={item.pattern}
                className="p-5 flex flex-col justify-between gap-3 text-sm leading-relaxed"
              >
                <div className="space-y-2">
                  <p className="font-mono text-[11px] font-medium text-accent">{item.pattern}</p>
                  <p className="text-muted">{item.problem}</p>
                </div>
                <Link
                  href={item.artifactHref}
                  className="text-xs font-semibold text-fg hover:text-accent underline underline-offset-3"
                >
                  {item.artifactLabel}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="space-y-5 scroll-mt-20">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            How it works
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="space-y-1.5 border-t border-border pt-4">
                <p className="text-xs font-medium text-accent">Step {i + 1}</p>
                <h3 className="text-base font-semibold text-fg">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Questions
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {WORK_FAQS.map(faq => (
              <div key={faq.q} className="py-4 space-y-1">
                <h3 className="text-base font-semibold text-fg">{faq.q}</h3>
                <p className="text-sm text-muted leading-relaxed max-w-3xl">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
            <a
              href="/downloads/ai-workflow-audit-checklist.md"
              download
              className="inline-block text-sm font-medium text-fg hover:text-accent underline underline-offset-3"
            >
              Download the 1-page AI Workflow Audit Checklist →
            </a>
            <Link
              href="/courses"
              className="inline-block text-sm font-medium text-muted hover:text-fg underline underline-offset-3"
            >
              Explore free courses &amp; upcoming tracks
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
