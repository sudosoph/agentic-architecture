import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EditorialPlate, EDITORIAL_PLATES } from '@/components/ui/editorial-plate'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import {
  CURRICULA,
  SKOOL_LAB_TRACKS,
  getModulesByCurriculum,
} from '@/lib/curriculum'
import fiveDayChallenge from '@/content/courses/five-day-prompt-to-system.json'

export const metadata: Metadata = {
  title: 'Courses & The Agentic Architect Lab',
  description:
    'Hands-on AI courses and Skool community tracks for operators, founders, and builders: Claude Superuser & Cowork OS, Kill the $200/mo AI Stack, and Become an AI Architect.',
  alternates: { canonical: '/courses' },
}

export default function CoursesPage() {
  return (
    <div className="space-y-14">
      <PageHeader
        meta="The Agentic Architect Lab · Self-Paced Lessons & Live Community Builds"
        title="Go from casual chat user to confident workflow builder."
        description="Practical courses designed for founders, operators, and builders who want working workflows, lower monthly AI bills, and clear judgment without wading through hype."
      />

      <EditorialPlate
        {...EDITORIAL_PLATES.workflow}
        aspectClass="aspect-[21/9]"
        priority
      />

      {/* 3 Flagship Skool Lab Tracks */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-muted">Start With a Track</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
              Three practical tracks built around real work
            </h2>
          </div>
          <a href="#waitlist" className="text-xs font-medium text-fg hover:text-accent">
            Join the Founding Lab Waitlist →
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SKOOL_LAB_TRACKS.map(track => (
            <Card key={track.number} className="p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted tabular-nums">
                    {track.number}
                  </span>
                  <Badge variant="tag">Lab Track</Badge>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg leading-snug">
                  {track.title}
                </h3>
                <p className="text-xs font-medium text-fg/80">{track.audience}</p>
                <p className="text-sm text-muted leading-relaxed">{track.summary}</p>
                <ul className="space-y-2 pt-3 border-t border-border text-xs text-fg/90">
                  {track.outcomes.map(outcome => (
                    <li key={outcome} className="flex items-start gap-2">
                      <span className="text-muted select-none">·</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-3 border-t border-border">
                <Button variant="primary" size="sm" href={track.freeModuleHref}>
                  {track.freeModuleLabel}
                </Button>
                <Button variant="outline" size="sm" href="#waitlist">
                  Founding Waitlist
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Real Founding Lab Waitlist Form */}
      <div id="waitlist" className="scroll-mt-24">
        <NewsletterSignup
          source="skool-waitlist"
          headline="Join the Founding Lab Waitlist"
          sub="Get first-wave invites when the Agentic Architect Lab opens on Skool, plus Day 1 of my free 5-day workflow primer right away."
          buttonLabel="Join Founding Waitlist"
          placeholder="Enter your email for Founding Lab invites..."
          successMessage="You are on the Founding Lab Waitlist. Check your inbox for Day 1 of the workflow primer."
        />
      </div>

      {/* Clean Expandable 20-Module Syllabus + 5-Day Primer (Uncluttered by Default, 100% Crawlable) */}
      <section id="syllabus" className="space-y-4 scroll-mt-24">
        <details open className="group rounded-lg border border-border bg-surface p-6 md:p-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-muted">
                Full 20-Module Syllabus · Lesson x.1 Unlocked Free in Every Track
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg mt-1">
                Browse all 20 lessons and start reading free
              </h2>
            </div>
            <span className="font-mono text-xs text-muted group-open:rotate-180 transition-transform">
              ▼
            </span>
          </summary>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-6 mt-6 border-t border-border">
            {CURRICULA.map(curr => {
              const modules = getModulesByCurriculum(curr.id)
              const freeMod = modules[0]
              return (
                <div
                  key={curr.id}
                  className="rounded-md border border-border bg-bg p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted">
                      <span className="font-mono font-medium text-fg">{curr.number}</span>
                      <span>{curr.audience}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-[-0.018em] text-fg leading-snug">
                        {curr.title}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed mt-1">{curr.subtitle}</p>
                    </div>

                    <ul className="divide-y divide-border border-t border-b border-border bg-surface rounded px-3">
                      {modules.map(m => (
                        <li key={m.slug} className="py-2 flex items-center justify-between gap-3">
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
                            {m.frontmatter.unlocked ? 'Read Free' : 'Outline'}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {freeMod && (
                      <Button variant="primary" size="sm" href={`/courses/${freeMod.slug}`}>
                        Read {freeMod.frontmatter.moduleCode} Free
                      </Button>
                    )}
                    <Button variant="outline" size="sm" href={curr.upsellHref}>
                      {curr.upsellLabel}
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </details>

        {/* Compact Expandable 5-Day Email Primer Preview */}
        <details className="group rounded-lg border border-border bg-surface p-6 md:p-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-muted">
                Included Free With Signup · 5 Short Daily Emails
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg mt-1">
                See what arrives in the 5-day workflow primer
              </h2>
            </div>
            <span className="font-mono text-xs text-muted group-open:rotate-180 transition-transform">
              ▼
            </span>
          </summary>

          <div className="pt-5 mt-5 border-t border-border space-y-4">
            <div className="divide-y divide-border border border-border rounded-md bg-bg">
              {fiveDayChallenge.map(lesson => (
                <div
                  key={lesson.day}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-fg">
                      <span className="font-mono text-muted mr-2 tabular-nums">
                        Day 0{lesson.day}
                      </span>
                      {lesson.subject}
                    </p>
                    <p className="text-xs text-muted">{lesson.goal}</p>
                  </div>
                  <Link
                    href={lesson.ctaUrl.replace('https://agenticarchitect.ai', '') || '/'}
                    className="text-xs font-medium text-fg hover:text-accent shrink-0"
                  >
                    Open Day {lesson.day} →
                  </Link>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href="/downloads/corporate-ld-reimbursement-letter.pdf"
                download
                className="press-scale inline-flex items-center justify-center rounded-md border border-border bg-bg px-3 py-1.5 text-xs font-medium text-fg hover:border-fg/45"
              >
                Download Manager L&amp;D Approval Letter (PDF)
              </a>
              <Button variant="outline" size="sm" href="/masterclass">
                Prefer Live? Join the Free 60-Min Briefing
              </Button>
            </div>
          </div>
        </details>
      </section>

      {/* Calm Team Workshop & Open Book Bridge */}
      <section id="book" className="grid grid-cols-1 lg:grid-cols-2 gap-6 scroll-mt-24">
        <Card className="p-6 md:p-7 space-y-3">
          <p className="text-xs font-medium text-muted">For Companies &amp; Teams</p>
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            Want live training or a custom workflow for your team?
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            I run practical workshops for Marketing, Finance, Legal, and Operations teams, plus
            focused implementation sprints where your staff keeps every playbook and login.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button variant="primary" size="sm" href="/teaching">
              Team Workshops &amp; Speaking
            </Button>
            <Button variant="outline" size="sm" href="/work-with-me">
              Work With Me
            </Button>
          </div>
        </Card>

        <Card className="p-6 md:p-7 space-y-3">
          <p className="text-xs font-medium text-muted">Free Online Book</p>
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            The Sovereign Stack: Open-Weights &amp; Private Hardware
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Read my 12-chapter guide free online, test the unified-memory workstation sizer, and
            grab three copy-paste Markdown field checklists.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button variant="outline" size="sm" href="/sovereign-stack">
              Read The Sovereign Stack
            </Button>
            <Button variant="ghost" size="sm" href="/bsw">
              BSW Workshop Archive
            </Button>
          </div>
        </Card>
      </section>
    </div>
  )
}
