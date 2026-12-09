import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About Agentic Architect',
  description:
    'Independent AI publication, practical courses, and workflow advisory built for operators, managers, founders, and engineering teams.',
  alternates: {
    canonical: '/about',
  },
}

const WHERE_TO_START = [
  {
    title: 'Take the free courses',
    detail: 'Practical starter lessons and a 4-part email course with zero coding required.',
    href: '/courses',
    cta: 'Start learning',
  },
  {
    title: 'Read the guides',
    detail: 'Independent breakdowns on choosing models, workflow economics, and safe AI adoption.',
    href: '/blog',
    cta: 'Browse guides',
  },
  {
    title: 'Advisory & team builds',
    detail: 'Fractional AI leadership, two-week stack diagnostics, and hands-on team workshops.',
    href: '/work-with-me',
    cta: 'Explore advisory',
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        meta="Independent Publication & Advisory"
        title="About Agentic Architect"
        description="Independent AI guides, practical courses for non-technical teams and builders, and hands-on advisory for organizations that want AI systems they own."
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-4 text-base text-muted leading-relaxed text-pretty">
          <p className="text-fg">
            Agentic Architect focuses on the gap between what new AI can actually do and what teams
            use day to day. Capabilities shift every few weeks, yet most people either stay stuck in
            one-off chat tabs or buy expensive wrappers that barely change their week.
          </p>
          <p>
            Every issue translates live model changes, real unit economics, and security boundaries
            into clear, usable takeaways. The goal is simple: help readers act like sharp AI
            managers, build cross-domain leverage without hiring five extra layers, and keep
            ownership of their own workflows and data.
          </p>
          <p>
            Alongside the publication, Agentic Architect runs free starter lessons, hands-on
            corporate workshops, and focused advisory engagements for teams moving from scattered
            experiments to reliable daily systems.
          </p>
        </div>

        <Card className="lg:col-span-5 p-6 space-y-4 bg-bg">
          <p className="text-xs font-semibold text-fg">Editorial Standards</p>
          <dl className="space-y-2.5 text-sm leading-relaxed">
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Independence</dt>
              <dd className="font-medium text-fg text-right">Zero sponsorships or affiliate links</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Sources</dt>
              <dd className="font-medium text-fg text-right">Primary docs, filings, and real tests</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Audience</dt>
              <dd className="font-medium text-fg text-right">Operators, managers, founders, builders</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Core Focus</dt>
              <dd className="font-medium text-fg text-right">AI management, breadth &amp; sovereign AI</dd>
            </div>
          </dl>
        </Card>
      </section>

      <section className="space-y-4 pt-6 border-t border-border">
        <div className="space-y-1.5 max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
            Testing &amp; Independence Standard
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.024em] text-fg">
            Editorial independence
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Everything published on Agentic Architect is written independently. When a simple
            off-the-shelf tool beats custom infrastructure, the guide says so directly.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 border border-border divide-y md:divide-y-0 md:divide-x divide-border bg-surface">
          <div className="p-5 space-y-1.5">
            <p className="font-mono text-[11px] font-medium text-accent">01 · Zero Pay-to-Play</p>
            <p className="text-sm font-semibold text-fg">No sponsors or affiliate links</p>
            <p className="text-xs text-muted leading-relaxed">
              Zero paid tool placements, hidden referrals, or vendor-funded reviews in essays or
              courses.
            </p>
          </div>
          <div className="p-5 space-y-1.5">
            <p className="font-mono text-[11px] font-medium text-accent">02 · Primary Sources</p>
            <p className="text-sm font-semibold text-fg">Docs, pricing sheets, and live tests</p>
            <p className="text-xs text-muted leading-relaxed">
              Every claim links back to official docs, published research, or real workflow runs on
              current models.
            </p>
          </div>
          <div className="p-5 space-y-1.5">
            <p className="font-mono text-[11px] font-medium text-accent">03 · Practical Honesty</p>
            <p className="text-sm font-semibold text-fg">Failure modes first</p>
            <p className="text-xs text-muted leading-relaxed">
              Guides call out where tools break, when to skip AI completely, and how to test before
              team rollout.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
          <Link
            href="/tools"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            AI Cost &amp; Break-Even Calculator →
          </Link>
          <a
            href={SITE_CONFIG.substackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            Substack →
          </a>
          <Link
            href="/rss.xml"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            RSS Feed →
          </Link>
          <Link
            href="/contact"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            Contact →
          </Link>
        </div>
      </section>

      <section className="space-y-4 pt-6 border-t border-border">
        <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.024em] text-fg">
          Where to start
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WHERE_TO_START.map(item => (
            <Link key={item.title} href={item.href} className="group block">
              <Card interactive className="p-5 h-full flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-semibold tracking-[-0.018em] text-fg group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
                <span className="text-xs font-medium text-fg group-hover:text-accent">
                  {item.cta} →
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <NewsletterSignup source="about-page" />
    </div>
  )
}
