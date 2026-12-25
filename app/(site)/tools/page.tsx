import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { AiBreakEvenCalculator } from '@/components/site/ai-breakeven-calculator'
import { AgentBlastRadiusGrader } from '@/components/site/agent-blast-radius-grader'
import { NewsletterSignup } from '@/components/site/newsletter-signup'

export const metadata: Metadata = {
  title: 'Free AI Architecture Tools · Cost Calculator & Agent Blast-Radius Grader',
  description:
    'Calculate 36-month AI subscription vs. local workstation economics with a shareable CFO cut-list, and grade your AI agent sandbox blast radius in 60 seconds.',
  alternates: { canonical: '/tools' },
}

export default function ToolsPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        meta="Free Interactive Lab Tools · Zero Sign-Up Required"
        title="AI Cost Calculator & Agent Blast-Radius Grader"
        description="Two fast diagnostic tools built from real team audits: model your 36-month wrapper vs. local workstation math, and grade how much damage an autonomous agent can do before you leave it unattended."
      />

      <div className="flex flex-wrap items-center gap-3 text-xs font-medium -mt-6">
        <a
          href="#cost-calculator"
          className="rounded border border-border bg-bg px-3 py-1.5 text-fg hover:border-fg/50 transition-colors"
        >
          01 · 36-Month Cost &amp; Break-Even Calculator
        </a>
        <a
          href="#blast-radius-grader"
          className="rounded border border-border bg-bg px-3 py-1.5 text-fg hover:border-fg/50 transition-colors"
        >
          02 · 60-Second Agent Blast-Radius Grader
        </a>
      </div>

      <div id="cost-calculator" className="scroll-mt-24">
        <AiBreakEvenCalculator />
      </div>

      <AgentBlastRadiusGrader />

      <section className="grid grid-cols-1 md:grid-cols-3 border border-border divide-y md:divide-y-0 md:divide-x divide-border bg-bg">
        <div className="p-6 space-y-2">
          <p className="font-mono text-[11px] font-medium text-accent">METHODOLOGY</p>
          <h2 className="font-display text-base font-semibold text-fg">
            Based on public 2026 pricing
          </h2>
          <p className="text-xs text-muted leading-relaxed">
            Assumes an average of $22/mo per overlapping SaaS wrapper, $25/mo per consolidated team
            workspace seat, and $3,800 upfront for a 128GB unified-memory desktop node.
          </p>
        </div>
        <div className="p-6 space-y-2">
          <p className="font-mono text-[11px] font-medium text-accent">NEXT STEP · FREE COURSES</p>
          <h2 className="font-display text-base font-semibold text-fg">
            Learn how to own one workspace
          </h2>
          <p className="text-xs text-muted leading-relaxed">
            Start the four free starter lessons or inspect our upcoming live cohorts on AI
            management, full-stack AI operations, and sovereign stacks.
          </p>
          <Link
            href="/courses"
            className="inline-block text-xs font-medium text-fg hover:text-accent pt-1"
          >
            Explore courses →
          </Link>
        </div>
        <div className="p-6 space-y-2">
          <p className="font-mono text-[11px] font-medium text-accent">TEAM DIAGNOSTIC</p>
          <h2 className="font-display text-base font-semibold text-fg">
            Need a written build-vs-buy plan?
          </h2>
          <p className="text-xs text-muted leading-relaxed">
            Start with a focused two-week AI diagnostic to audit your stack, lock down permissions,
            and ship one working workflow inside your own accounts.
          </p>
          <Link
            href="/work-with-me"
            className="inline-block text-xs font-medium text-fg hover:text-accent pt-1"
          >
            See advisory &amp; labs →
          </Link>
        </div>
      </section>

      <NewsletterSignup source="tools-calculator" />
    </div>
  )
}
