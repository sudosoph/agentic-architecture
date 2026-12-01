import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'
import {
  CURRICULA,
  SKOOL_LAB_TRACKS,
  getModulesByCurriculum,
} from '@/lib/curriculum'
import fiveDayChallenge from '@/content/courses/five-day-prompt-to-system.json'

export const metadata: Metadata = {
  title: 'Courses & The Agentic Architect Lab',
  description:
    'Hands-on AI courses and live cohorts for operators, product leaders, and builders: shared context folders, multi-model routing, and evaluation checks.',
  alternates: { canonical: '/courses' },
}

export default function CoursesPage() {
  return (
    <div className="space-y-12">
      <PageHeader
        meta="Courses & Live Labs"
        title="Hands-on AI courses for operators and builders."
        description="Learn to set up shared context folders, route work across models, and test outputs on real files from your desk."
      />

      {/* Primary Two Formats: Immediately Above the Fold */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 flex flex-col justify-between space-y-5 border-accent/55">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-accent">
                Live Cohort · 4 Weeks
              </span>
              <Badge variant="tag">L&amp;D Eligible</Badge>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg">
              4-Week Live Cohort: Applied AI Workflows
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Live weekly sessions, direct feedback on your real work, and company L&amp;D invoicing
              at checkout.
            </p>
            <ul className="space-y-1.5 pt-3 border-t border-border text-xs text-fg/90">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold select-none">·</span>
                <span>Shared strategy sessions plus separate non-technical and technical labs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold select-none">·</span>
                <span>Graduate with tested workflows and a Team AI Workflow Registry</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold select-none">·</span>
                <span>Includes complimentary ongoing access to The Agentic Architect Lab</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-3 border-t border-border">
            <Button variant="primary" size="sm" href="#waitlist">
              Join Cohort Waitlist
            </Button>
            <Button variant="outline" size="sm" href={SITE_CONFIG.cal.speaking}>
              Private Cohort for Your Team
            </Button>
          </div>
        </Card>

        <Card className="p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-muted">
                Self-Paced &amp; Office Hours
              </span>
              <Badge variant="tag">Ongoing</Badge>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg">
              The Agentic Architect Lab
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Self-paced tracks, bi-weekly model stress tests, and updated templates whenever major
              models shift.
            </p>
            <ul className="space-y-1.5 pt-3 border-t border-border text-xs text-fg/90">
              <li className="flex items-start gap-2">
                <span className="text-muted select-none">·</span>
                <span>Bi-weekly live benchmarks on contracts, spreadsheets, and code</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-muted select-none">·</span>
                <span>Maintained prompt, folder, and evaluation templates as tools change</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-muted select-none">·</span>
                <span>All three self-paced implementation tracks unlocked</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-3 border-t border-border">
            <Button variant="primary" size="sm" href="#waitlist">
              Join Lab Waitlist
            </Button>
            <Button variant="outline" size="sm" href="/courses/1-1-2026-ai-landscape-model-matrix">
              Start Free Lesson
            </Button>
          </div>
        </Card>
      </section>

      {/* Clean 4-Week Progression Strip */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
            How the 4-week cohort runs (~3 hrs/week)
          </h2>
          <a
            href={SITE_CONFIG.cal.speaking}
            className="text-xs font-medium text-muted hover:text-fg underline underline-offset-3"
          >
            Training 5+ teammates? Book a private team cohort →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-md bg-surface">
          {[
            {
              week: 'Week 1',
              title: 'Shared Context Folder',
              body: 'Move unwritten operating rules and three real examples out of chat tabs.',
            },
            {
              week: 'Week 2',
              title: 'Model Routing & Privacy',
              body: 'Cut overlapping tools, set data boundaries, and cap spend per run.',
            },
            {
              week: 'Week 3',
              title: 'Role-Matched Labs',
              body: 'Operators build inbox and brief loops; engineers wire scoped tool harnesses.',
            },
            {
              week: 'Week 4',
              title: 'Evals & Demo Day',
              body: 'Test 15 real cases, finalize your workflow registry, and demo live.',
            },
          ].map((item, idx) => {
            const cellBorders =
              idx === 0
                ? 'border-b sm:border-r lg:border-b-0 border-border'
                : idx === 1
                  ? 'border-b lg:border-b-0 lg:border-r border-border'
                  : idx === 2
                    ? 'border-b sm:border-b-0 sm:border-r border-border'
                    : ''
            return (
              <div key={item.week} className={`p-4 sm:p-5 space-y-1.5 ${cellBorders}`}>
                <p className="font-mono text-xs font-medium text-accent tabular-nums">
                  {item.week}
                </p>
                <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{item.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Crisp Qualification Filter */}
      <section className="grid grid-cols-1 md:grid-cols-2 border border-border rounded-md bg-surface">
        <div className="p-5 sm:p-6 space-y-2.5 border-b md:border-b-0 md:border-r border-border">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-fg">
            Who This Is For
          </h2>
          <ul className="space-y-1.5 text-xs text-fg/90 leading-relaxed">
            <li>· PMs, Chiefs of Staff, COOs, and Founders automating recurring weekly prep work.</li>
            <li>· Engineering Leads wiring multi-model routing, tool scopes, and pass/fail evals.</li>
            <li>· Team leads rolling out shared AI habits across a 10-to-250 person company.</li>
          </ul>
        </div>
        <div className="p-5 sm:p-6 space-y-2.5">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-fg">
            Who This Is Not For
          </h2>
          <ul className="space-y-1.5 text-xs text-muted leading-relaxed">
            <li>· Researchers looking for model pretraining math or CUDA kernel courses.</li>
            <li>· Passive spectators looking for prompt packs without building on real files.</li>
            <li>· Anyone hunting for unattended spam bots that skip human review.</li>
          </ul>
        </div>
      </section>

      {/* 3 Self-Paced Tracks */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Self-paced tracks inside the Lab
          </h2>
          <p className="text-sm text-muted mt-1">
            Included with the live cohort or available standalone. Sample lessons are open free.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SKOOL_LAB_TRACKS.map(track => (
            <Card key={track.number} className="p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <p className="font-mono text-xs text-muted tabular-nums">
                  {track.number} · {track.audience}
                </p>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg leading-snug">
                  {track.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{track.summary}</p>
                <ul className="space-y-1.5 pt-2.5 border-t border-border text-xs text-fg/90">
                  {track.outcomes.map(outcome => (
                    <li key={outcome} className="flex items-start gap-2">
                      <span className="text-muted select-none">·</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
                <Button variant="primary" size="sm" href={track.freeModuleHref}>
                  {track.freeModuleLabel}
                </Button>
                <Button variant="outline" size="sm" href="#waitlist">
                  Join Waitlist
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Waitlist Form */}
      <div id="waitlist" className="scroll-mt-24">
        <NewsletterSignup
          source="skool-waitlist"
          headline="Join the Cohort & Lab Waitlist"
          sub="Get notified when the next cohort and free live Lightning Lessons open, plus receive my free 4-part Builder Crash Course."
          buttonLabel="Join Waitlist"
          placeholder="Enter your email..."
          successMessage="You are on the waitlist. Check your inbox for Part 1 of the Builder Crash Course."
        />
      </div>

      {/* Expandable 20-Lesson Syllabus & 4-Part Crash Course */}
      <section id="syllabus" className="space-y-3 scroll-mt-24">
        <details className="group rounded-lg border border-border bg-surface p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-fg">
                Full 20-lesson syllabus
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Four modules are open to read right now without signing up.
              </p>
            </div>
            <span className="font-mono text-xs text-muted group-open:rotate-180 transition-transform">
              ▼
            </span>
          </summary>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-5 mt-5 border-t border-border">
            {CURRICULA.map(curr => {
              const modules = getModulesByCurriculum(curr.id)
              const freeMod = modules[0]
              return (
                <div
                  key={curr.id}
                  className="rounded-md border border-border bg-bg p-4 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs text-muted">{curr.number}</p>
                    <h3 className="font-display text-base font-semibold tracking-[-0.018em] text-fg leading-snug">
                      {curr.title}
                    </h3>
                    <ul className="divide-y divide-border border-t border-b border-border bg-surface rounded px-3">
                      {modules.map(m => (
                        <li key={m.slug} className="py-1.5 flex items-center justify-between gap-3">
                          <Link
                            href={`/courses/${m.slug}`}
                            className="text-xs font-medium text-fg hover:text-accent transition-colors"
                          >
                            <span className="font-mono text-muted mr-2 tabular-nums">
                              {m.frontmatter.moduleCode}
                            </span>
                            {m.frontmatter.title}
                          </Link>
                          <Link
                            href={`/courses/${m.slug}`}
                            className={`text-[11px] shrink-0 ${
                              m.frontmatter.unlocked
                                ? 'text-accent font-semibold hover:underline'
                                : 'text-muted hover:text-fg'
                            }`}
                          >
                            {m.frontmatter.unlocked ? 'Free' : 'Brief'}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {freeMod && (
                    <div>
                      <Button variant="outline" size="sm" href={`/courses/${freeMod.slug}`}>
                        Read {freeMod.frontmatter.moduleCode} Free
                      </Button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </details>

        <details className="group rounded-lg border border-border bg-surface p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-fg">
                Free 4-part Builder Crash Course (included with waitlist)
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Four short templates sent every two days when you join the list.
              </p>
            </div>
            <span className="font-mono text-xs text-muted group-open:rotate-180 transition-transform">
              ▼
            </span>
          </summary>

          <div className="pt-4 mt-4 border-t border-border divide-y divide-border border rounded-md bg-bg">
            {fiveDayChallenge.map(lesson => (
              <div
                key={lesson.day}
                className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <p className="text-xs font-medium text-fg">
                  <span className="font-mono text-muted mr-2 tabular-nums">0{lesson.day}</span>
                  {lesson.subject}
                </p>
                <Link
                  href={lesson.ctaUrl.replace('https://agenticarchitect.ai', '') || '/'}
                  className="text-xs font-medium text-accent hover:underline shrink-0"
                >
                  Open →
                </Link>
              </div>
            ))}
          </div>
        </details>
      </section>
    </div>
  )
}
