import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About Sophia Stein',
  description:
    'AI engineer and systems architect in Boulder, CO. Previously at Google and McKinsey; CS at Columbia.',
  alternates: {
    canonical: '/about',
  },
}

const WHERE_TO_START = [
  {
    label: '01 · Writing',
    title: 'Essays & Benchmarks',
    detail:
      'Weekly field notes on model selection, workflow design, evaluation checks, and private open-weight hardware.',
    href: '/blog',
    cta: 'Browse essays →',
  },
  {
    label: '02 · Courses',
    title: 'The Agentic Architect Lab',
    detail:
      '4-week live cohorts and self-paced tracks for operators, PMs, and technical leads building on real work.',
    href: '/courses',
    cta: 'Explore courses →',
  },
  {
    label: '03 · Teams & Universities',
    title: 'Diagnostics, Workshops & Teaching',
    detail:
      '2-week stack diagnostics, team build sprints, corporate workshops, and Adjunct or Visiting Lecturer courses.',
    href: '/work-with-me',
    cta: 'Work with me →',
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        meta="Boulder, Colorado"
        title="Sophia Stein"
        description="I'm an AI engineer and systems architect helping leadership, operations, and engineering teams build workflows they actually own."
      />

      {/* Focused First-Person Bio + At-a-Glance Sidebar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-4 text-base text-muted leading-relaxed">
          <p className="text-fg">
            Before going independent, I led internal AI workshops across engineering and business
            teams at Google, advised software and enterprise leaders at McKinsey, and studied
            Computer Science at Columbia.
          </p>
          <p>
            Most teams I meet are stuck between two frustrating defaults: everyone prompting from
            scratch in isolated chat tabs, or an outside vendor wiring a brittle automation nobody
            in-house knows how to maintain. My work sits in the middle: shared Markdown operating
            rules, right-sized model routing, simple pass/fail checks, and human approval gates.
          </p>
          <p>
            Each week I test new frontier and open-weight releases on real operational tasks,
            publish the benchmarks in{' '}
            <Link
              href="/sovereign-stack"
              className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg"
            >
              The Sovereign Stack
            </Link>
            , and teach hands-on labs, including open-source sessions at{' '}
            <Link
              href="/bsw"
              className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg"
            >
              Boulder Startup Week
            </Link>{' '}
            and technical talks on private, local AI at Women Who Code.
          </p>
        </div>

        <Card className="lg:col-span-5 p-6 space-y-4 bg-bg">
          <p className="font-mono text-xs font-medium text-fg">At a glance</p>
          <dl className="space-y-2.5 text-xs leading-relaxed">
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Based in</dt>
              <dd className="font-medium text-fg text-right">Boulder, CO</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Previously</dt>
              <dd className="font-medium text-fg text-right">Google, McKinsey</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Education</dt>
              <dd className="font-medium text-fg text-right">CS, Columbia University</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-muted">Open book</dt>
              <dd className="font-medium text-fg text-right">
                <Link href="/sovereign-stack" className="hover:text-accent underline underline-offset-3">
                  The Sovereign Stack (12 ch.)
                </Link>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Academic</dt>
              <dd className="font-medium text-fg text-right">
                <Link href="/teaching#university" className="hover:text-accent underline underline-offset-3">
                  Adjunct &amp; Visiting Lecturer
                </Link>
              </dd>
            </div>
          </dl>
        </Card>
      </section>

      {/* Single Clean 3-Card Orientation */}
      <section className="space-y-4 pt-4 border-t border-border">
        <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.024em] text-fg">
          Where to start
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WHERE_TO_START.map(item => (
            <Card key={item.title} className="p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="font-mono text-[11px] font-medium text-accent">{item.label}</p>
                <h3 className="font-display text-base font-semibold tracking-[-0.018em] text-fg">
                  {item.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">{item.detail}</p>
              </div>
              <Link
                href={item.href}
                className="text-xs font-medium text-fg hover:text-accent transition-colors"
              >
                {item.cta}
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <div className="pt-2">
        <NewsletterSignup source="about-page" />
      </div>
    </div>
  )
}
