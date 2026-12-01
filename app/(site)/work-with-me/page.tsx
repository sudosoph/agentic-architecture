import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Work With Sophia · AI Diagnostics, Sprints & Team Workshops',
  description:
    '2-week AI stack diagnostics, Forward Deployed workflow sprints, Fractional CAIO / AI CTO advisory, and private team cohorts.',
  alternates: { canonical: '/work-with-me' },
}

const ENGAGEMENT_PATHS = [
  {
    tag: 'Team Training · 1 Day or 4 Weeks',
    title: 'Private Team Cohort & Executive Workflow Lab',
    detail:
      'Hands-on training built around your real Monday bottlenecks. Run as a 1-day intensive or a 4-week private cohort with separate tracks for business leads and engineers.',
    deliverable: 'Leaves your team with shared model-routing rules and working folder workflows.',
    href: SITE_CONFIG.cal.speaking,
    cta: 'Book Team Lab Call',
    secondaryHref: '/downloads/sophia-stein-executive-speaking-and-workshops.pdf',
    secondaryCta: 'Workshop PDF →',
    download: true,
  },
  {
    tag: 'Diagnostic · 2 Weeks',
    title: '2-Week Stack Diagnostic & Working Workflow Slice',
    detail:
      'Audit overlapping AI SaaS seats and vendor data retention, clarify which model fits each job, and wire one working workflow slice inside your own accounts by Friday of Week 2.',
    deliverable: 'Includes seat & privacy audit, 1 live workflow slice, and build-vs-buy spec.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Book Diagnostic Call',
    secondaryHref: '/downloads/forward-deployed-ai-scoping-guide.md',
    secondaryCta: 'Scoping Guide →',
    download: true,
  },
  {
    tag: 'Implementation & Advisory',
    title: 'Forward Deployed Sprint & Fractional CAIO / CTO',
    detail:
      '2-to-4 week engineering sprints shipping multi-model routing and pass/fail evaluation suites, or ongoing Fractional CAIO / AI CTO architecture leadership.',
    deliverable: 'Every repo, skill folder, and test suite ships inside your own accounts.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Scope a Sprint',
    secondaryHref: '/fractional-ai-cto',
    secondaryCta: 'Fractional CAIO / CTO →',
    download: false,
  },
]

const PROCESS_STEPS = [
  {
    step: '01 · Intake',
    title: 'Share One Bottleneck',
    body: 'Answer three brief questions when booking so I can review your stack ahead of time.',
  },
  {
    step: '02 · 20-Min Call',
    title: 'Check Scope & Fit',
    body: 'Confirm privacy constraints and whether a team lab, 2-week diagnostic, or sprint fits.',
  },
  {
    step: '03 · Diagnose',
    title: 'Map Before Building',
    body: 'Start with a bounded review or working slice before committing to larger engineering work.',
  },
  {
    step: '04 · Handoff',
    title: 'Owned by Your Team',
    body: 'Everything ships in your accounts with plain-English docs and pass/fail test checks.',
  },
]

const ALTERNATIVES_ROWS = [
  {
    option: 'Internal DIY Chat Tabs',
    typical: 'Everyone prompts from scratch in isolated tabs; context vanishes when tabs close.',
    tradeoff: 'Fast to try, inconsistent for real client or operational work.',
  },
  {
    option: 'Slide-Deck Strategy Firms',
    typical: 'Weeks of interviews ending in a 60-slide PDF disconnected from your tools.',
    tradeoff: 'Your internal team still has to figure out permissions, routing, and evals.',
  },
  {
    option: 'Black-Box Automation Agencies',
    typical: 'Webhook chains hosted in agency accounts without documentation or eval gates.',
    tradeoff: 'Permanent lock-in whenever an upstream API or model changes.',
  },
  {
    option: 'Agentic Architect (In-Repo & Team-Owned)',
    typical: 'Bounded diagnostic plus plain-text context folders and evals inside your accounts.',
    tradeoff: 'Focused quarterly sprint capacity so every handoff stays hands-on.',
  },
]

const WORK_FAQS = [
  {
    q: 'Why start with a 2-week diagnostic or workshop before a sprint?',
    a: 'Half of the workflows teams ask to automate are solved faster by cutting overlapping tools or tightening one shared context folder. Two weeks gives you a working slice and a clear spec first.',
  },
  {
    q: 'Do we need dedicated AI engineers on staff to maintain what gets built?',
    a: 'No. Every engagement ships inside your existing accounts with plain-English runbooks, pass/fail checks, and live team handoff.',
  },
  {
    q: 'Can we test your approach on our own before booking?',
    a: 'Yes. Score a recurring bottleneck free with the 20/80 Starter Kit or read the open guides on /blog.',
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
      <div className="space-y-12">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>Boulder, CO &amp; Remote</span>
            <Link href="/courses" className="hover:text-fg underline underline-offset-3">
              Looking for individual courses? Visit the Lab →
            </Link>
          </div>

          <PageHeader
            title="Work with me"
            description="I help leadership, operations, and engineering teams cut overlapping AI tools, set clean data boundaries, and ship workflows their own staff can run."
          />
        </div>

        {/* 3 Engagement Cards: Immediately Above the Fold */}
        <section id="offers" className="grid grid-cols-1 lg:grid-cols-3 gap-5 scroll-mt-20">
          {ENGAGEMENT_PATHS.map((offer, index) => (
            <Card
              key={offer.title}
              className={`p-6 flex flex-col justify-between space-y-5 ${
                index === 0 ? 'border-accent/55' : ''
              }`}
            >
              <div className="space-y-3">
                <div>
                  <Badge variant={index === 0 ? 'accent' : 'tag'}>{offer.tag}</Badge>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-fg leading-snug">
                  {offer.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{offer.detail}</p>
                <p className="pt-2.5 border-t border-border text-xs text-fg/85 leading-relaxed">
                  {offer.deliverable}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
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

        {/* Compact 4-Step Process Strip */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
            How we work together
          </h2>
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
                <div key={item.step} className={`p-4 sm:p-5 space-y-1.5 ${cellBorders}`}>
                  <p className="font-mono text-xs font-medium text-accent tabular-nums">
                    {item.step}
                  </p>
                  <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{item.body}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Clean Qualitative Comparison Table */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
            How this compares to common alternatives
          </h2>
          <div className="overflow-x-auto rounded-md border border-border bg-surface">
            <table className="w-full min-w-[600px] text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border bg-bg text-fg">
                  <th scope="col" className="p-3.5 font-semibold">
                    Option
                  </th>
                  <th scope="col" className="p-3.5 font-semibold">
                    What Usually Happens
                  </th>
                  <th scope="col" className="p-3.5 font-semibold">
                    Trade-Off
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ALTERNATIVES_ROWS.map(row => (
                  <tr key={row.option} className="align-top">
                    <td className="p-3.5 font-semibold text-fg">{row.option}</td>
                    <td className="p-3.5 text-muted leading-relaxed">{row.typical}</td>
                    <td className="p-3.5 text-muted leading-relaxed">{row.tradeoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Concise FAQs + Self-Serve Starter Kit Link */}
        <section className="space-y-4 pt-2 border-t border-border">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
              Common questions
            </h2>
            <Link
              href="/starter-kit"
              className="text-xs font-medium text-muted hover:text-fg underline underline-offset-3"
            >
              Score one workflow yourself first with the 20/80 Starter Kit →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WORK_FAQS.map(faq => (
              <Card key={faq.q} className="p-5 space-y-2">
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
