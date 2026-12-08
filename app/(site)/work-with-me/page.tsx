import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Advisory & Team Builds · Fractional AI Leadership, Diagnostics & Build Sprints',
  description:
    'Fractional Chief AI Officer and Fractional AI CTO support, two-week AI diagnostics, and embedded build sprints for companies that want AI systems their teams own.',
  alternates: { canonical: '/work-with-me' },
}

const OFFERS = [
  {
    tag: 'Ongoing · Part-time',
    title: 'Fractional AI Leadership',
    detail:
      'A part-time AI lead for your leadership team. We decide where AI should change the business, which tools to keep or cut, and how to roll changes out safely. Available as Fractional Chief AI Officer or Fractional AI CTO.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Discuss fractional fit',
    secondaryHref: '#how-it-works',
    secondaryCta: 'How it works',
    download: false,
  },
  {
    tag: 'Fixed scope · 2 weeks',
    title: 'Two-Week AI Diagnostic',
    detail:
      'A focused review of your tools, data risks, and highest-value workflows. You get a written plan and one working workflow inside your own accounts.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Book a diagnostic call',
    secondaryHref: '/downloads/forward-deployed-ai-scoping-guide.md',
    secondaryCta: 'Scoping guide',
    download: true,
  },
  {
    tag: 'Hands-on · 2 to 4 weeks',
    title: 'Build Sprint',
    detail:
      'We work inside your team to ship one production workflow with tests, documentation, and a clean handoff, so your people can run and change it.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Scope a sprint',
    secondaryHref: '/blog/why-team-ai-trainings-fail-and-what-sticks',
    secondaryCta: 'Read the approach',
    download: false,
  },
]

const OUTCOMES = [
  {
    label: 'Diagnostic · Ops & Finance',
    title: 'Cut overlapping AI seats and ship one reference workflow',
    detail:
      'Replaced six scattered subscriptions and manual document triage with a written 90-day build-vs-buy plan and one tested workflow running inside the client cloud.',
  },
  {
    label: 'Build Sprint · Engineering & Product',
    title: 'Production workflow with guardrails and pass/fail evals',
    detail:
      'Shipped a human-approved research and ticket-triage pipeline with prompt-injection boundaries, idempotent retries, and a plain-English runbook the team owns.',
  },
  {
    label: 'Fractional Lead · Scaling Team',
    title: 'Architecture governance plus live team workshops',
    detail:
      'Set zero-data-retention rules, cut unnecessary tool renewals, ran hands-on workshops for functional leads, and handed over cleanly to an internal AI hire.',
  },
]

const STEPS = [
  {
    title: 'A 20-minute call',
    body: 'You describe the goal and constraints. We decide together whether this is the right fit.',
  },
  {
    title: 'A clear starting scope',
    body: 'Most work starts with the diagnostic, so there is a written plan before larger commitments.',
  },
  {
    title: 'Everything stays yours',
    body: 'Code, prompts, tests, and documentation live in your accounts from day one.',
  },
]

const WORK_FAQS = [
  {
    q: 'How do I choose between fractional leadership and a diagnostic?',
    a: 'If you need someone accountable for AI direction over several months, start with fractional leadership. If you want a defined answer and a working example first, start with the two-week diagnostic.',
  },
  {
    q: 'Do we need AI engineers on staff to maintain what gets built?',
    a: 'No. Everything ships with plain-language documentation and simple tests, and we train the people who will own it.',
  },
  {
    q: 'Can we try the approach before talking?',
    a: 'Yes. The free courses and guides on this site use the exact same methods used with advisory teams.',
  },
]

export default function WorkWithMePage() {
  const workLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_CONFIG.siteUrl}/work-with-me#service`,
        name: 'Fractional AI Leadership, Two-Week AI Diagnostics & Build Sprints',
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
        <PageHeader
          meta="Advisory · Diagnostics · Team Builds"
          title="Work with Agentic Architect"
          description="We partner with a small number of companies as a part-time AI lead, through focused diagnostics, and on hands-on build sprints."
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

        <p className="text-sm text-muted -mt-6">
          Looking for a team workshop or a talk instead?{' '}
          <Link href="/teaching" className="text-fg font-medium underline underline-offset-3">
            See speaking and teaching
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
