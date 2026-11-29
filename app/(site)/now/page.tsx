import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Now',
  description:
    'What Sophia Stein is writing, teaching, and available for right now in Boulder, CO: living model guides, team workshops, stack diagnostics, and university teaching.',
  alternates: { canonical: '/now' },
}

export default function NowPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        meta="Updated November 2026 · Boulder, Colorado"
        title="What I Am Focused On Right Now"
        description="A snapshot of active writing, courses, workshops, academic teaching, and advisory mandates, following Derek Sivers’ /now page convention."
      />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="p-6 space-y-2">
          <p className="text-xs font-medium text-muted">Living Guides &amp; Weekly Dispatch</p>
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            {SITE_CONFIG.newsletterName}
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Maintaining quarterly living guides on{' '}
            <Link
              href="/blog/which-ai-to-use-right-now"
              className="text-fg underline underline-offset-3 decoration-border"
            >
              which model fits each job
            </Link>{' '}
            and workflow stack architecture on the{' '}
            <Link href="/blog" className="text-fg underline underline-offset-3 decoration-border">
              blog
            </Link>
            , alongside weekly field notes on{' '}
            <a
              href={SITE_CONFIG.substackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg underline underline-offset-3 decoration-border"
            >
              Substack
            </a>
            .
          </p>
        </Card>

        <Card className="p-6 space-y-2">
          <p className="text-xs font-medium text-muted">Courses &amp; Skool Lab</p>
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            The Agentic Architect Lab
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Recording hands-on walkthroughs for non-technical operators and builders across Claude
            Superuser &amp; Cowork OS, smart multi-model routing, and practical workflow design on{' '}
            <Link
              href="/courses"
              className="text-fg underline underline-offset-3 decoration-border"
            >
              /courses
            </Link>
            .
          </p>
        </Card>

        <Card className="p-6 space-y-2">
          <p className="text-xs font-medium text-muted">
            Speaking, Team Workshops &amp; Academic Appointments
          </p>
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            Corporate Labs, Keynotes &amp; Adjunct / Visiting Faculty
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Building on dozens of internal AI workshops led, 6+ teams trained, 3 live public labs
            totaling 300+ participants (including{' '}
            <Link href="/bsw" className="text-fg underline underline-offset-3 decoration-border">
              Boulder Startup Week
            </Link>
            ), and speaking at Women Who Code (selected 1 of 80 talks from 3,000+ submissions on
            local, offline AI). Open to corporate team workshops, conference keynotes, and
            University Adjunct Faculty or Visiting Lecturer appointments via{' '}
            <Link
              href="/teaching"
              className="text-fg underline underline-offset-3 decoration-border"
            >
              /teaching
            </Link>
            .
          </p>
        </Card>

        <Card className="p-6 space-y-2">
          <p className="text-xs font-medium text-muted">Selective Advisory &amp; Sprints</p>
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            2-Week Stack Diagnostics &amp; Fractional CAIO / AI CTO
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Partnering with leadership and engineering teams (up to two active build sprints per
            quarter) to clarify model selection, design durable stacks beyond brittle single-model
            integrations, and transfer capability in-house via{' '}
            <Link
              href="/work-with-me"
              className="text-fg underline underline-offset-3 decoration-border"
            >
              /work-with-me
            </Link>
            .
          </p>
        </Card>
      </section>

      <p className="text-xs text-muted border-t border-border pt-6">
        Inspired by{' '}
        <a
          href="https://nownownow.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-fg underline underline-offset-3 decoration-border"
        >
          nownownow.com
        </a>
        .
      </p>
    </div>
  )
}
