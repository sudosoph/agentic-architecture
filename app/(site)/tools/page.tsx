import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { AiBreakEvenCalculator } from '@/components/site/ai-breakeven-calculator'
import { NewsletterSignup } from '@/components/site/newsletter-signup'

export const metadata: Metadata = {
  title: 'AI Subscription & Local Break-Even Calculator',
  description:
    'Calculate how much your team can save by trimming overlapping AI subscriptions and see the exact 36-month break-even point between cloud APIs and a local workstation.',
  alternates: { canonical: '/tools' },
}

export default function ToolsPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        meta="Free Interactive Tool · Zero Sign-Up Required"
        title="AI Subscription & Local Break-Even Calculator"
        description="Plug in your team size, overlapping AI subscriptions, monthly batch API spend, and privacy rules to see what to cancel today and whether local hardware actually pays back."
      />

      <AiBreakEvenCalculator />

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
            Learn how to organize one workspace
          </h2>
          <p className="text-xs text-muted leading-relaxed">
            Read the free starter lessons or join the waitlist for upcoming live tracks on AI
            management, AI-led companies, and sovereign AI.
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
            Start with a focused two-week AI diagnostic to audit your stack, tighten data
            boundaries, and ship one working workflow inside your own accounts.
          </p>
          <Link
            href="/work-with-me"
            className="inline-block text-xs font-medium text-fg hover:text-accent pt-1"
          >
            See advisory options →
          </Link>
        </div>
      </section>

      <NewsletterSignup source="tools-calculator" />
    </div>
  )
}
