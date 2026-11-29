import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EditorialPlate, EDITORIAL_PLATES } from '@/components/ui/editorial-plate'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Work With Sophia · Bespoke AI Systems, Advisory & Corporate Training',
  description:
    'Inquire about Forward Deployed AI workflow builds, architecture and build-vs-buy diagnostics, Fractional CAIO / AI CTO leadership, or corporate team training.',
  alternates: { canonical: '/work-with-me' },
}

const PROCESS_STEPS = [
  {
    step: '01 · Context',
    title: 'Share One Bottleneck',
    body: 'Answer three quick questions when you book so I can look at your current tools, privacy needs, and goals ahead of time.',
  },
  {
    step: '02 · 20-Min Call',
    title: 'Honest Fit & Trade-Offs',
    body: 'I will give you a straight read on what to buy off the shelf, what to skip, and whether a custom build makes financial sense.',
  },
  {
    step: '03 · Clear Scope',
    title: 'Bounded Milestones',
    body: 'If it makes sense to work together, I scope a short diagnostic, a team workshop, or a focused implementation sprint.',
  },
  {
    step: '04 · Handoff',
    title: 'Owned by Your Team',
    body: 'Every workflow, test check, and plain-English playbook ships inside your own accounts so your team is never stuck waiting on me.',
  },
]

const ENGAGEMENT_PATHS = [
  {
    tag: 'Diagnostic & Roadmap',
    title: 'Stack & Build-vs-Buy Review',
    detail:
      'A candid look at your current software bills, manual bottlenecks, privacy rules, and model options, ending with a clear written plan.',
    standard:
      'You get: Recorded architecture review, build-vs-buy scorecard, and a practical 90-day sequence.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Book a 20-Min Call',
  },
  {
    tag: 'Forward Deployed Sprint',
    title: 'Custom Workflow & Systems Build',
    detail:
      'I work directly alongside your team in a Forward Deployed sprint to connect search, docs, voice, calendar, and CRM tools with safe draft-first approvals and quality checks.',
    standard:
      'Ownership rule: Zero black-box lock-in. Every repo, prompt folder, and playbook lives inside your own accounts.',
    href: SITE_CONFIG.cal.scoping,
    cta: 'Scope a Workflow Sprint',
    secondaryHref: '/downloads/forward-deployed-ai-scoping-guide.md',
    secondaryCta: 'Download Scoping Guide',
  },
  {
    tag: 'Executive & Team Track',
    title: 'Fractional CAIO / AI CTO & Team Workshops',
    detail:
      'Part-time executive AI leadership, vendor and security review, and hands-on workshops tailored for Marketing, Finance, Legal, Operations, and Engineering.',
    standard:
      'Built for leadership teams moving past scattered chat subscriptions into calm, measurable adoption.',
    href: '/fractional-ai-cto',
    cta: 'Explore Fractional Leadership',
    secondaryHref: SITE_CONFIG.cal.speaking,
    secondaryCta: 'Ask About a Team Workshop',
  },
  {
    tag: 'Self-Paced & Cohort Learning',
    title: 'The Agentic Architect Lab & Free Starter Kit',
    detail:
      'Want to build it yourself or train internal champions? Start with my hands-on courses, free unlocked lessons, and the 20/80 workflow scorecard.',
    standard:
      'Start today with free unlocked lessons and copy-paste playbook templates.',
    href: '/courses',
    cta: 'Explore Courses & Lab',
    secondaryHref: '/starter-kit',
    secondaryCta: 'Open Free 20/80 Kit',
  },
]

const WORK_FAQS = [
  {
    q: 'Why start with a 20-minute call instead of fixed packages?',
    a: 'Good AI work depends on the tools you already use, your data boundaries, and how often a task actually runs. Twenty minutes is enough to look at the real bottleneck, check fit honestly, and keep scope tight.',
  },
  {
    q: 'Do we need dedicated AI engineers on staff to maintain what gets built?',
    a: 'No. I avoid over-engineered autonomous loops when a simple, inspectable workflow solves the problem cleanly. Every project ships with plain-English playbooks, test checks, and a live walkthrough for your team.',
  },
  {
    q: 'Where can my technical lead or leadership team read your work first?',
    a: 'Browse my published benchmarks in The Sovereign Stack, essays on Writing, and workshop formats on Speaking & Teaching.',
  },
]

export default function WorkWithMePage() {
  const workLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_CONFIG.siteUrl}/work-with-me#service`,
        name: 'Bespoke AI Workflow Architecture, Corporate Workshops & Fractional Advisory',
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
          meta="Forward Deployed Sprints · Workflow Automation · Team Workshops"
          title="Build AI workflows your team actually owns."
          description="I'm an AI architect specializing in workflow automation and AI engineering. Drawing on Computer Science at Columbia, enterprise software consulting at McKinsey, and leading internal AI trainings and workshops at Google, I help teams turn scattered demos into calm workflows inside their own accounts."
        />

        <EditorialPlate
          {...EDITORIAL_PLATES.seminar}
          aspectClass="aspect-[21/9]"
          priority
        />

        {/* Open 4-Column Swiss Hairline Strip (Zero Nested Card Fatigue) */}
        <section className="space-y-3">
          <p className="text-xs font-medium text-muted">How Working Together Starts</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border border border-border rounded-md bg-surface">
            {PROCESS_STEPS.map(item => (
              <div key={item.step} className="p-5 space-y-2">
                <p className="font-mono text-xs font-medium text-accent tabular-nums">
                  {item.step}
                </p>
                <h2 className="text-base font-semibold text-fg">{item.title}</h2>
                <p className="text-xs text-muted leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2x2 Engagement Grid */}
        <section id="offers" className="space-y-5 scroll-mt-20">
          <div>
            <p className="text-xs font-medium text-muted">Ways to Work Together</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
              Reviews, workflow sprints, fractional leadership, and team training
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENGAGEMENT_PATHS.map(offer => (
              <Card key={offer.title} className="p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <Badge variant="tag">{offer.tag}</Badge>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{offer.detail}</p>
                  <div className="rounded-md border border-border bg-bg p-3 text-xs text-fg/90 leading-relaxed">
                    {offer.standard}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Button variant="primary" size="md" href={offer.href}>
                    {offer.cta}
                  </Button>
                  {'secondaryHref' in offer &&
                    offer.secondaryHref &&
                    (offer.secondaryHref.startsWith('/downloads/') ? (
                      <a
                        href={offer.secondaryHref}
                        download
                        className="press-scale inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-fg hover:border-fg/45"
                      >
                        {offer.secondaryCta}
                      </a>
                    ) : (
                      <Button variant="outline" size="md" href={offer.secondaryHref}>
                        {offer.secondaryCta}
                      </Button>
                    ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Calm Single-Row Scoping & Written Note */}
        <Card className="p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-medium text-muted">Low-Pressure First Step</p>
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg">
              Not sure what fits? Bring one bottleneck to a 20-minute call.
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              You will leave with an honest recommendation on whether to buy a tool, build it
              internally, or scope a short project together. Prefer writing first? Send a note on{' '}
              <Link href="/contact" className="text-fg underline underline-offset-3 decoration-border">
                Contact
              </Link>{' '}
              or read my benchmarks in{' '}
              <Link href="/research" className="text-fg underline underline-offset-3 decoration-border">
                Research
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="primary" size="md" href={SITE_CONFIG.cal.scoping}>
              Book 20-Min Call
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
