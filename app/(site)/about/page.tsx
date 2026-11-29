import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EditorialPlate, EDITORIAL_PLATES } from '@/components/ui/editorial-plate'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About Sophia Stein',
  description:
    'AI architect specializing in workflow automation and AI engineering in Boulder, CO. Computer Science at Columbia, enterprise software consulting at McKinsey, dozens of internal AI workshops led at Google, and Women Who Code speaker.',
  alternates: {
    canonical: '/about',
  },
}

const DOMAIN_PILLARS = [
  {
    label: '01 · Systems & Architecture Rigor',
    title: 'Computer Science at Columbia & Sovereign Benchmarks',
    body: 'Grounded in Computer Science at Columbia, author of the 12-chapter Sovereign Stack benchmark guide, and selected as 1 of 80 talks from 3,000+ submissions at Women Who Code for a technical session on running private, local, offline AI.',
  },
  {
    label: '02 · Enterprise Strategy & Economics',
    title: 'Enterprise Software Consulting at McKinsey',
    body: 'Translating rapid model shifts into sober build-vs-buy decisions, software seat rationalization, data-privacy boundaries, and measurable cost per completed task.',
  },
  {
    label: '03 · Team Adoption & Live Enablement',
    title: 'Dozens of Internal Workshops & 3 Live Public Labs',
    body: 'Led dozens of internal AI trainings and workshops at Google, trained 6+ cross-functional and engineering teams hands-on, and delivered 3 live public workshops totaling 300+ participants, including Boulder Startup Week.',
  },
]

const OPEN_INVITATIONS = [
  {
    badge: 'Non-Technical & Technical Teams',
    title: 'Corporate Workshops & Team Enablement',
    detail:
      'Half-day and full-day working labs helping business functions and engineering teams understand how capabilities are shifting, choose which model fits each job, and roll out shared workflows everyone can run.',
    href: '/teaching',
    cta: 'Explore Workshop Tracks →',
  },
  {
    badge: 'Bounded Advisory & Builds',
    title: '2-Week Stack Diagnostics, Sprints & Fractional Leadership',
    detail:
      'Practical stack reviews, Forward Deployed workflow builds that move past fragile single-model integrations, and Fractional CAIO / AI CTO oversight (capped at two active build sprints per quarter).',
    href: '/work-with-me',
    cta: 'View Team Engagements →',
  },
  {
    badge: 'Universities & Executive Ed',
    title: 'Adjunct Faculty, Visiting Lecturer & Guest Seminars',
    detail:
      'Available for semester-length Adjunct Professor or Visiting Lecturer appointments, studio labs, and executive education courses across Business Schools and Computer Science programs.',
    href: '/teaching#university',
    cta: 'Inspect 15-Week Syllabi →',
  },
  {
    badge: 'Conferences & Leadership Offsites',
    title: 'Keynotes & Invited Technical Talks',
    detail:
      'Evidence-backed stage talks on practical workflow architecture, model routing unit economics, team rollout patterns, and private local or offline AI.',
    href: SITE_CONFIG.cal.speaking,
    cta: 'Inquire About Speaking →',
    external: true,
  },
]

const THREE_SURFACES = [
  {
    number: '01 · Guides & Benchmarks',
    title: 'Agentic Architect (This Site)',
    detail:
      'Long-form field guides, living model selection matrices, hardware benchmarks, architecture diagnostics, and reference playbooks for leaders, operators, and technical leads.',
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
    title: 'Harnesses and shared context over connector glue',
    detail:
      'Wiring a single expensive model straight into raw SaaS connectors breaks as soon as inputs get messy. Dependable workflows combine shared context folders, right-sized routing, domain quality checks, and human sign-off.',
  },
  {
    title: 'Clear model judgment for every role',
    detail:
      'You should not need an ML background to pick the right tool. I separate fast everyday workhorses, deep reasoning planners, and private local models in plain English so every department moves together.',
  },
  {
    title: 'Owned by your team, never locked in',
    detail:
      'Whether we work together in a course, a workshop, or a workflow build, everything ships in plain-English docs and accounts your own team can inspect, run, and adapt.',
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-14">
      <PageHeader
        meta="Boulder, Colorado · Workflow Architecture, Team Enablement & Teaching"
        title="Sophia Stein"
        description="I'm an AI architect specializing in workflow automation and AI engineering, helping leaders, non-technical teams, and engineering organizations turn fast-moving AI shifts into durable workflows they actually own."
      />

      {/* 2-Column Editorial Narrative + Studio Photograph */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-5 text-base text-muted leading-relaxed">
          <p className="text-fg text-lg leading-relaxed">
            Most AI advice splits in half: high-level trend commentary that leaves teams staring at
            blank chat boxes, or brittle automations that wire one frontier model straight into a
            tangle of SaaS integrations without shared context, model routing, or verification.
          </p>
          <p>
            I started <strong>Agentic Architect</strong> to bridge those two halves in plain
            English. Each week I benchmark new frontier and open-weight releases against real
            operational tasks, explain how the landscape is evolving and which model fits each job,
            and publish inspectable workflow architectures that business teams and engineers can run
            side by side.
          </p>
          <p>
            Based in Boulder, Colorado, I divide my time between writing, teaching inside{' '}
            <Link
              href="/courses"
              className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg"
            >
              The Agentic Architect Lab
            </Link>
            , open-source benchmarking in{' '}
            <Link
              href="/sovereign-stack"
              className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg"
            >
              The Sovereign Stack
            </Link>{' '}
            and{' '}
            <Link
              href="/bsw"
              className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg"
            >
              Boulder Startup Week
            </Link>
            , and partnering directly with organizations through{' '}
            <Link
              href="/work-with-me"
              className="text-fg underline underline-offset-3 decoration-border hover:decoration-fg"
            >
              bounded 2-week stack diagnostics, Forward Deployed workflow sprints, and live team
              workshops
            </Link>
            .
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

      {/* Domain-Separated Background Pillars */}
      <section className="space-y-5 pt-4 border-t border-border">
        <div>
          <p className="text-xs font-medium text-muted">Background by Domain</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
            Systems engineering, enterprise strategy, and hands-on team adoption
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DOMAIN_PILLARS.map(pillar => (
            <Card key={pillar.title} className="p-6 space-y-2.5">
              <p className="font-mono text-[11px] font-medium text-accent">{pillar.label}</p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg leading-snug">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{pillar.body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Open Invitations & Mandates */}
      <section className="space-y-5 pt-4 border-t border-border">
        <div>
          <p className="text-xs font-medium text-muted">Collaborate</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
            Open Invitations &amp; Mandates
          </h2>
          <p className="text-sm text-muted mt-1.5 max-w-3xl leading-relaxed">
            Alongside my weekly writing and courses, I welcome inquiries across four areas:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {OPEN_INVITATIONS.map(item => (
            <Card key={item.title} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <Badge variant="tag">{item.badge}</Badge>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
              </div>
              <div className="pt-3 border-t border-border">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-fg hover:text-accent transition-colors"
                  >
                    {item.cta}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="text-xs font-medium text-fg hover:text-accent transition-colors"
                  >
                    {item.cta}
                  </Link>
                )}
              </div>
            </Card>
          ))}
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
            Want to bring a workshop to your team, discuss a course, or scope a diagnostic?
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Start with a free lesson in{' '}
            <Link href="/courses" className="text-fg underline underline-offset-3 decoration-border">
              Courses
            </Link>
            , inspect workshop tracks and syllabi on{' '}
            <Link href="/teaching" className="text-fg underline underline-offset-3 decoration-border">
              Speaking &amp; Teaching
            </Link>
            , or book a 20-minute fit call on{' '}
            <Link
              href="/work-with-me"
              className="text-fg underline underline-offset-3 decoration-border"
            >
              Work With Me
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Button variant="primary" size="md" href="/work-with-me">
            Work With Me
          </Button>
          <Button variant="outline" size="md" href="/teaching">
            Speaking &amp; Teaching
          </Button>
        </div>
      </section>

      <NewsletterSignup source="about" />
    </div>
  )
}
