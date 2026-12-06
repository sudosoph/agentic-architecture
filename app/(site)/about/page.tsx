import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About Agentic Architect',
  description:
    'Independent AI publication, plain-English courses, and executive systems advisory built for non-technical operators, business leaders, and engineering teams.',
  alternates: {
    canonical: '/about',
  },
}

const WHERE_TO_START = [
  {
    title: 'Take the free courses',
    detail: 'Plain-English lessons and a 4-part email course with zero coding required to start.',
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
        description="Plain-English AI guides, practical courses for non-technical teams and builders, and hands-on advisory for organizations that want AI systems they own."
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-4 text-base text-muted leading-relaxed text-pretty">
          <p className="text-fg">
            Agentic Architect focuses on the gap between what new AI can actually do and what teams
            use day to day. Capabilities shift every few weeks, yet most people either stay stuck in
            one-off chat prompts or buy expensive tools that barely change their week.
          </p>
          <p>
            Every week we test models on real tasks, publish plain-English guides and free courses
            built so non-technical professionals can put AI to work immediately, and publish{' '}
            <Link
              href="/sovereign-stack"
              className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg"
            >
              The Sovereign Stack
            </Link>
            , a free 12-chapter book on running AI privately.
          </p>
          <p>
            For advisory, team workshops, and university courses, Agentic Architect is led by an AI
            engineer and systems architect who currently leads AI workshops for engineering and
            business teams at Google, worked earlier on enterprise software strategy at McKinsey,
            studied Computer Science at Columbia, and teaches applied AI as an adjunct and visiting
            lecturer.
          </p>
        </div>

        <Card className="lg:col-span-5 p-6 space-y-4 bg-bg">
          <p className="text-xs font-semibold text-fg">Advisory &amp; Academic Background</p>
          <dl className="space-y-2.5 text-sm leading-relaxed">
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Workshops</dt>
              <dd className="font-medium text-fg text-right">Currently leads AI workshops, Google</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Strategy</dt>
              <dd className="font-medium text-fg text-right">Earlier at McKinsey</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Education</dt>
              <dd className="font-medium text-fg text-right">CS, Columbia University</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">University</dt>
              <dd className="font-medium text-fg text-right">
                <Link href="/teaching" className="hover:text-accent underline underline-offset-3">
                  Adjunct &amp; visiting lecturer
                </Link>
              </dd>
            </div>
          </dl>
        </Card>
      </section>

      <section className="space-y-3 pt-6 border-t border-border max-w-2xl">
        <h2 className="font-display text-xl font-semibold tracking-[-0.024em] text-fg">
          Editorial independence
        </h2>
        <p className="text-sm sm:text-base text-muted leading-relaxed">
          Everything published on Agentic Architect is written independently. We do not take paid
          placements, hidden affiliate links, or vendor sponsorships in essays. When a free or
          low-cost tool like Zapier or Make is the smarter choice over self-hosting, we say so
          plainly.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
          <a
            href={SITE_CONFIG.substackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            Substack →
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            LinkedIn →
          </a>
          <Link
            href="/rss.xml"
            className="text-fg hover:text-accent underline underline-offset-3 decoration-border"
          >
            RSS Feed →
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
