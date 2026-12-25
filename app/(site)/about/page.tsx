import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About Agentic Architect',
  description:
    'Independent AI architecture lab, public test bench, and hands-on build studio built for managers, founders, and technical leads who want owned AI workflows.',
  alternates: {
    canonical: '/about',
  },
}

const WHERE_TO_START = [
  {
    title: 'Free interactive tools',
    detail: 'Run the 36-month AI cost calculator or grade your agent sandbox blast radius in 60 seconds.',
    href: '/tools',
    cta: 'Open tools',
  },
  {
    title: 'Free courses & pilot cohorts',
    detail: 'Four zero-code starter lessons plus upcoming live build-camps built on shared messy case studies.',
    href: '/courses',
    cta: 'Start learning',
  },
  {
    title: 'Advisory & team build labs',
    detail: 'Two-week AI stack diagnostics, 1-day hands-on team labs, and fractional AI leadership.',
    href: '/work-with-me',
    cta: 'Explore advisory',
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        meta="Independent AI Lab & Build Studio"
        title="About Agentic Architect"
        description="Real workstation tests, honest build-vs-buy math, and hands-on labs for teams that want guarded AI workflows they actually own."
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-4 text-base text-muted leading-relaxed text-pretty">
          <p className="text-fg">
            Most AI content falls into two useless buckets: breathless launch recaps written by
            people who haven&apos;t shipped a workflow, or vendor-sponsored comparisons that never
            show what broke.
          </p>
          <p>
            Agentic Architect does the opposite: real tasks run on real hardware, real security
            breaches and billing traps pulled apart line by line, and the exact setup diffs,
            guardrails, and break-even math teams need before spending money on software or
            training.
          </p>
          <p>
            What never makes the cut here: paid tool placements, affiliate listicles, hustle-bro AI
            agency scripts, or 60-slide corporate keynotes nobody uses by Friday.
          </p>
        </div>

        <Card className="lg:col-span-5 p-6 space-y-4 bg-bg">
          <p className="text-xs font-semibold text-fg">Editorial Standards &amp; Open Test Bench</p>
          <dl className="space-y-2.5 text-sm leading-relaxed">
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Independence</dt>
              <dd className="font-medium text-fg text-right">Zero sponsorships or affiliate links</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Local Rig</dt>
              <dd className="font-medium text-fg text-right">91 GB RAM Linux (Ryzen AI 9 HX 370)</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Local Stack</dt>
              <dd className="font-medium text-fg text-right">Ollama 27B-31B, Docker n8n, MCP Inspector</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Core Focus</dt>
              <dd className="font-medium text-fg text-right">AI management, owned workflows &amp; privacy</dd>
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
            When a boring $20 tool beats custom infrastructure, or a local model chokes on a real
            task, the guide shows the exact trace and says so directly.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 border border-border divide-y md:divide-y-0 md:divide-x divide-border bg-surface">
          <div className="p-5 space-y-1.5">
            <p className="font-mono text-[11px] font-medium text-accent">01 · Zero Pay-to-Play</p>
            <p className="text-sm font-semibold text-fg">No sponsors or affiliate links</p>
            <p className="text-xs text-muted leading-relaxed">
              Zero paid placements, hidden referral codes, or vendor-funded reviews in any essay or
              course.
            </p>
          </div>
          <div className="p-5 space-y-1.5">
            <p className="font-mono text-[11px] font-medium text-accent">02 · Primary Receipts</p>
            <p className="text-sm font-semibold text-fg">Real traces, logs, and docs</p>
            <p className="text-xs text-muted leading-relaxed">
              Every flagship links back to primary research, official pricing docs, or real runs on
              the local and cloud test bench.
            </p>
          </div>
          <div className="p-5 space-y-1.5">
            <p className="font-mono text-[11px] font-medium text-accent">03 · Failure Modes First</p>
            <p className="text-sm font-semibold text-fg">Show where setups break</p>
            <p className="text-xs text-muted leading-relaxed">
              Guides call out latency cliffs, egress leaks, and review traps before your team hits
              them in production.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
          <Link
            href="/tools"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            Interactive AI Tools →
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
