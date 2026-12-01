import type { Metadata } from 'next'
import NextLink from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Fractional Chief AI Officer (CAIO) & Fractional AI CTO · Sophia Stein',
  description:
    'Part-time executive AI leadership, production architecture oversight, and governance for mid-market organizations, regulated groups, and engineering teams.',
  alternates: { canonical: '/fractional-ai-cto' },
}

const FRACTIONAL_ROLES = [
  {
    badge: 'Business & operations',
    title: 'Fractional Chief AI Officer (CAIO)',
    audience: 'For CEOs, COOs, and multi-department companies',
    body: 'I help leadership decide where AI should change the business, which tools to keep or cut, what data rules to set, and who internally should own each workflow.',
    deliverables: [
      'Department-by-department build vs. buy decisions',
      'Data and privacy rules, with human approval where it matters',
      'Trained internal owners and simple progress tracking',
    ],
    ctaLabel: 'Scope Fractional CAIO Fit',
  },
  {
    badge: 'Engineering & product',
    title: 'Fractional AI CTO & Architecture Advisor',
    audience: 'For CTOs, engineering leaders, and investors',
    body: 'I review your AI architecture, set up evaluation and cost controls, tighten permissions, and help your engineers ship AI features that hold up in production.',
    deliverables: [
      'Architecture and security reviews',
      'Evaluation suites and cost limits per run',
      'Vendor-neutral model choices and technical due diligence',
    ],
    ctaLabel: 'Scope Fractional AI CTO Fit',
  },
  {
    badge: 'Starting point',
    title: 'Two-Week AI Diagnostic',
    audience: 'A defined deliverable before any ongoing commitment',
    body: 'A contained review of your stack, risks, and best opportunities, with a written plan. Many fractional engagements start here.',
    deliverables: [
      'A written 90-day plan and a review of AI tool spend',
      'A data and permissions audit across your tools',
      'Optional move into monthly fractional support',
    ],
    ctaLabel: 'Book 2-Week Diagnostic Call',
  },
]

const FRACTIONAL_FAQS = [
  {
    q: 'Should our company engage a Fractional Chief AI Officer (CAIO) or a Fractional AI CTO?',
    a: 'Choose Fractional CAIO when your priority is operational execution across business functions (Operations, GTM, Intake, Finance, Compliance). Choose Fractional AI CTO when your engineering team is shipping AI product features or internal agent pipelines that require architecture, evaluation, security, and inference-cost oversight.',
  },
  {
    q: 'How does this relate to your self-paced courses and single-workflow sprints?',
    a: 'Individual operators and founders upskilling hands-on start in the Agentic Architect Lab (/courses), while focused project builds live on /work-with-me. Fractional CAIO and Fractional AI CTO engagements are dedicated executive partnerships for multi-department and scaling organizations.',
  },
  {
    q: 'How do we explore fit without an open-ended commitment?',
    a: 'Schedule a 20-minute Executive Scoping Call. We review your stack, team structure, and governance requirements, and typically begin with a bounded 2-week diagnostic or leadership intensive.',
  },
]

export default function FractionalAiCtoPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_CONFIG.siteUrl}/fractional-ai-cto#service`,
        name: 'Fractional Chief AI Officer (CAIO), Fractional AI CTO & Enterprise AI Advisory',
        serviceType: [
          'Fractional Chief AI Officer',
          'Fractional AI CTO',
          'AI Architecture & Governance Advisory',
          'Corporate AI Enablement Workshops',
        ],
        provider: {
          '@type': 'Organization',
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
          name: SITE_CONFIG.siteName,
        },
        areaServed: ['Boulder, CO', 'Denver, CO', 'United States'],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FRACTIONAL_FAQS.map(f => ({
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
          __html: JSON.stringify(ld).replace(/</g, '\\u003c'),
        }}
      />
      <div className="space-y-16">
        <div className="space-y-4">
          <PageHeader
            meta="Part-time AI leadership"
            title="Fractional Chief AI Officer & Fractional AI CTO"
            description="An experienced AI lead for your leadership team, a few days a month: direction, architecture, and governance without a full-time hire."
          />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="primary" size="lg" href={SITE_CONFIG.cal.scoping}>
              Book a scoping call
            </Button>
            <NextLink
              href="/work-with-me"
              className="text-sm font-medium text-muted hover:text-fg underline underline-offset-3"
            >
              All ways to work together
            </NextLink>
          </div>
        </div>

        {/* 3 Mandates */}
        <section className="space-y-5">
          <div>
            
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
              Three ways to work together
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {FRACTIONAL_ROLES.map(role => (
              <Card key={role.title} className="p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <Badge variant="tag">{role.badge}</Badge>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg leading-snug">
                    {role.title}
                  </h3>
                  <p className="text-xs font-medium text-fg/80">{role.audience}</p>
                  <p className="text-sm text-muted leading-relaxed">{role.body}</p>
                  <ul className="space-y-1.5 pt-3 border-t border-border text-xs text-fg/90">
                    {role.deliverables.map(d => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="text-muted select-none">·</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button variant="outline" size="sm" href={SITE_CONFIG.cal.scoping}>
                  {role.ctaLabel}
                </Button>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
            Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FRACTIONAL_FAQS.map(faq => (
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
