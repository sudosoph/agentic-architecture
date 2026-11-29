import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { EditorialPlate, EDITORIAL_PLATES } from '@/components/ui/editorial-plate'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About Sophia Stein',
  description:
    'AI architect specializing in workflow automation and AI engineering in Boulder, CO. Background in Computer Science at Columbia, enterprise software consulting at McKinsey, and leading internal AI trainings and workshops at Google.',
  alternates: {
    canonical: '/about',
  },
}

const THREE_SURFACES = [
  {
    number: '01 · Guides & Benchmarks',
    title: 'Agentic Architect (This Site)',
    detail:
      'Long-form field guides, model and hardware benchmarks, architecture diagnostics, and reference playbooks for founders, executives, and technical leads.',
    href: '/blog',
    linkLabel: 'Browse essays & guides →',
  },
  {
    number: '02 · Weekly Dispatch',
    title: 'Substack Newsletter',
    detail:
      'One calm weekly read translating new model releases and real workflow tests into plain-English decisions for your work and team.',
    href: SITE_CONFIG.substackUrl,
    linkLabel: 'Read on Substack →',
    external: true,
  },
  {
    number: '03 · Hands-On Courses',
    title: 'The Agentic Architect Lab',
    detail:
      'Practical courses and live labs for operators, founders, and builders setting up Claude workspaces, smart model routing, and reliable workflows.',
    href: '/courses',
    linkLabel: 'Explore the Lab tracks →',
  },
]

const PRINCIPLES = [
  {
    title: 'Workflows over prompt tricks',
    detail:
      'Clever one-line prompts still force AI to guess how your business runs. Dependable results come from shared context folders, clear examples, and a quick human check before anything ships.',
  },
  {
    title: 'Clear unit economics',
    detail:
      'Most teams overpay for overlapping AI seats while skipping quality checks. Routing routine tasks to fast, affordable models keeps bills low and portable.',
  },
  {
    title: 'Owned by your team, never locked in',
    detail:
      'Whether we work together in a course, a workshop, or a workflow build, everything lives in plain-English docs and accounts your own team can run and adapt.',
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-14">
      <PageHeader
        meta="Boulder, Colorado · Workflow Automation, AI Engineering & Courses"
        title="Sophia Stein"
        description="I'm an AI architect specializing in workflow automation and AI engineering, helping founders, operators, and leadership teams turn new AI capabilities into calm, dependable workflows they actually own."
      />

      {/* 2-Column Editorial Narrative + Boulder Studio Photograph */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-5 text-base text-muted leading-relaxed">
          <p className="text-fg text-lg leading-relaxed">
            Whenever a major model drops, I see the same pattern play out inside organizations:
            leadership knows the ground is shifting, teammates sign up for five different chat
            tools, and very few workflows ever become reliable enough to trust on real client work.
          </p>
          <p>
            I started <strong>Agentic Architect</strong> to close that gap without hype or vendor
            lock-in. Each week I test new frontier and open-weight models against real operational
            tasks, write down what breaks, and share repeatable patterns that both non-technical
            operators and engineering teams can put to work right away.
          </p>
          <p>
            My background combines Computer Science at Columbia, enterprise software consulting at
            McKinsey, and leading internal AI trainings and workshops at Google. Based in Boulder,
            Colorado, I have also trained more than 300 founders and operators live at{' '}
            <Link href="/bsw" className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg">
              Boulder Startup Week
            </Link>
            , spoken for Women Who Code, designed applied business and studio courses on{' '}
            <Link href="/teaching" className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg">
              Speaking &amp; Teaching
            </Link>
            , and compiled my open-weight and hardware benchmarks in{' '}
            <Link href="/sovereign-stack" className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg">
              The Sovereign Stack
            </Link>
            .
          </p>
          <p>
            Alongside my writing and courses, I partner directly with leadership and engineering
            teams through bounded{' '}
            <Link href="/work-with-me" className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg">
              2-week stack diagnostics, Forward Deployed workflow sprints, and live team workshops
            </Link>
            , taking on at most two active build sprints per quarter so every engagement stays
            hands-on.
          </p>
        </div>

        <div className="lg:col-span-5">
          <EditorialPlate
            {...EDITORIAL_PLATES.desk}
            aspectClass="aspect-[4/3]"
            priority
          />
        </div>
      </section>

      {/* How the Three Surfaces Fit Together */}
      <section className="space-y-5 pt-4 border-t border-border">
        <div>
          <p className="text-xs font-medium text-muted">Where to Start</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
            Three surfaces, one coherent point of view
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {THREE_SURFACES.map(surface => (
            <Card key={surface.title} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted tabular-nums">{surface.number}</p>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                  {surface.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{surface.detail}</p>
              </div>
              <div className="pt-3 border-t border-border">
                {surface.external ? (
                  <a
                    href={surface.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-fg hover:text-accent transition-colors"
                  >
                    {surface.linkLabel}
                  </a>
                ) : (
                  <Link
                    href={surface.href}
                    className="text-xs font-medium text-fg hover:text-accent transition-colors"
                  >
                    {surface.linkLabel}
                  </Link>
                )}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Operating Principles */}
      <section className="space-y-5 pt-4 border-t border-border">
        <div>
          <p className="text-xs font-medium text-muted">How I Work</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
            Two tracks, one quality bar
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRINCIPLES.map(item => (
            <Card key={item.title} className="p-6 space-y-2">
              <h3 className="text-base font-semibold text-fg">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Inquiry Bridge */}
      <section className="rounded-lg border border-border bg-surface p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1 max-w-xl">
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg">
            Want to learn hands-on or talk through a project?
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Start with a free lesson in{' '}
            <Link href="/courses" className="text-fg underline underline-offset-3 decoration-border">
              Courses
            </Link>
            , browse talk and workshop topics on{' '}
            <Link href="/teaching" className="text-fg underline underline-offset-3 decoration-border">
              Speaking &amp; Teaching
            </Link>
            , or book a 20-minute call to look at a workflow together.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Button variant="primary" size="md" href="/work-with-me">
            Work With Me
          </Button>
          <Button variant="outline" size="md" href="/courses">
            Explore Courses
          </Button>
        </div>
      </section>

      <NewsletterSignup source="about" />
    </div>
  )
}
