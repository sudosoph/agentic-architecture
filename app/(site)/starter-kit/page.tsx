import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Button } from '@/components/ui/button'
import { StarterKitBuilder } from '@/components/site/starter-kit-builder'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Free Workflow Readiness Scorecard & Workflow Starter Kit',
  description:
    'Score your weekly operational bottlenecks live and download 5 ready-to-use templates, including the Claude Project & SKILL.md Starter Pack, Task Audit CSV, and Lead Dossier workflow.',
  alternates: { canonical: '/starter-kit' },
}

export default function StarterKitPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        meta="Unlocked Toolkit · 5 Starter Files + Interactive Readiness Scorer"
        title="The Workflow Readiness Scorecard & Workflow Kit"
        description="Score which recurring process in your organization to automate first, and download five ready-to-use Claude Project, SOP, qualification, scorecard, and dossier templates."
      />

      <StarterKitBuilder />

      {/* Next Steps Bridge */}
      <section className="rounded-lg border border-border bg-surface p-6 md:p-8 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted">Next Step</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
            Build your top-scoring workflow on your own or scope it together
          </h2>
          <p className="text-sm text-muted max-w-2xl leading-relaxed">
            Read the four free lessons and sign up for the short email course, or book a 20-minute
            scoping call for fractional AI leadership, a diagnostic, or a build sprint.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant="primary" size="md" href="/courses">
            Free Lessons &amp; Email Course
          </Button>
          <Button variant="outline" size="md" href="/work-with-me">
            Fractional AI &amp; Sprints
          </Button>
          <Button variant="ghost" size="md" href={SITE_CONFIG.cal.scoping}>
            20-Min Scoping Call
          </Button>
        </div>
      </section>

      <NewsletterSignup source="starter-kit" />
    </div>
  )
}
