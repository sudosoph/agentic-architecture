import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EditorialPlate, EDITORIAL_PLATES } from '@/components/ui/editorial-plate'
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
    'Hands-on AI courses and Skool community tracks for operators, founders, and builders: Claude Superuser & Cowork OS, Kill the $200/mo AI Stack, and Become an AI Architect.',
  alternates: { canonical: '/courses' },
}

export default function CoursesPage() {
  return (
    <div className="space-y-14">
      <PageHeader
        meta="The Agentic Architect Lab · 4-Week Live Cohort (Maven) & Ongoing Living Lab (Skool)"
        title="Stop collecting prompt lists. Ship owned AI workflows that survive model shifts."
        description="Every framework I teach is published openly in writing. Inside our 4-Week Live Cohort and ongoing Skool Living Lab, operators, product leaders, and builders get live practice on their real Monday bottlenecks, direct architecture feedback, and updated SKILL.md reroutes whenever frontier tools change."
      />

      <EditorialPlate
        {...EDITORIAL_PLATES.workflow}
        aspectClass="aspect-[21/9]"
        priority
      />

      {/* Peer-Calibrated Two-Mode Architecture: 4-Week Live Cohort (Maven) + Ongoing Living Lab (Skool) */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-medium text-muted">How the Two Surfaces Work Together</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
            Structured 4-week live build cohort + ongoing practitioner lab
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 md:p-7 flex flex-col justify-between space-y-5 border-accent/55">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-accent">
                  01 · Structured Live Build (Maven)
                </span>
                <Badge variant="tag">L&amp;D Eligible</Badge>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg">
                4-Week Live Cohort: Applied AI Workflows &amp; Governance
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Built for VPs, Product &amp; Operations Leaders, Chiefs of Staff, and Technical Leads
                who want hands-on build time, live feedback on real work, and company L&amp;D
                invoicing handled natively at checkout.
              </p>
              <ul className="space-y-2 pt-3 border-t border-border text-xs text-fg/90">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold select-none">·</span>
                  <span>
                    <strong>Shared Lectures + Split Build Labs:</strong> Strategy and governance
                    sessions run together; hands-on labs split into <em>Leader / No-Code Folder</em>{' '}
                    and <em>Technical Harness / MCP</em> tracks.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold select-none">·</span>
                  <span>
                    <strong>Demo Day Capstone &amp; Team AI Workflow Registry:</strong> Graduate with
                    evaluated <code>SKILL.md</code> workflows running on your own work plus one clear
                    registry of your model lanes and Green/Amber/Red boundaries.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold select-none">·</span>
                  <span>
                    <strong>Includes Ongoing Skool Lab Access:</strong> Cohort alumni receive
                    complimentary Living Lab membership so your stack stays current after Week 4.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-3 border-t border-border">
              <Button variant="primary" size="sm" href="#waitlist">
                Join Next Cohort &amp; Free Lightning Lesson List
              </Button>
              <Button variant="outline" size="sm" href={SITE_CONFIG.cal.speaking}>
                Private Cohort for Your Team
              </Button>
            </div>
          </Card>

          <Card className="p-6 md:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-muted">
                  02 · Continuous Practice (Skool)
                </span>
                <Badge variant="tag">Living Lab</Badge>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg">
                The Agentic Architect Lab: Monthly Reroutes &amp; Skill Vault
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                AI capabilities and pricing shift every six weeks. The Skool Living Lab is for
                self-funded builders, founders, and alumni who want continuously tested model
                reroutes without repeating a bootcamp from scratch.
              </p>
              <ul className="space-y-2 pt-3 border-t border-border text-xs text-fg/90">
                <li className="flex items-start gap-2">
                  <span className="text-muted select-none">·</span>
                  <span>
                    <strong>Live Bi-Weekly Stress-Test Office Hours:</strong> Side-by-side model
                    benchmarks on messy spreadsheets, contracts, research briefs, and code harnesses.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-muted select-none">·</span>
                  <span>
                    <strong>Maintained Markdown &amp; MCP Recipe Cards:</strong> Tested{' '}
                    <code>operating-rules.md</code>, <code>SKILL.md</code>, and evaluation suites
                    updated whenever Claude, Gemini, OpenAI, or open-weight models ship major updates.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-muted select-none">·</span>
                  <span>
                    <strong>All 3 Self-Paced Curriculum Tracks Unlocked:</strong> Move at your own
                    speed across Cowork OS, Wrapper Consolidation, and Production Harnesses.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-3 border-t border-border">
              <Button variant="primary" size="sm" href="#waitlist">
                Join Founding Lab Waitlist
              </Button>
              <Button variant="outline" size="sm" href="/courses/1-1-2026-ai-landscape-model-matrix">
                Read Unlocked Lesson 1.1 Free
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* 4-Week Live Cohort Arc Strip (Matches Top Maven Peer Storefronts) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-xs font-medium text-muted">
            Inside the 4-Week Live Cohort · ~3 Hrs/Wk Live + Build Lab on Your Real Work
          </p>
          <a
            href={SITE_CONFIG.cal.speaking}
            className="text-xs font-medium text-muted hover:text-fg underline underline-offset-3"
          >
            Training 5+ teammates? Ask about a dedicated Private Cohort →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-md bg-surface">
          {[
            {
              week: 'Week 01 · Context',
              title: 'Owned 4-File Folder',
              body: 'Replace blank chat prompts with operating-rules.md, rubrics, gold examples, and an interview-first SKILL.md.',
            },
            {
              week: 'Week 02 · Economics',
              title: '80/15/5 Routing & Tiers',
              body: 'Retire overlapping wrappers, enforce Green/Amber/Red data rules, and set per-run spend circuit breakers.',
            },
            {
              week: 'Week 03 · Split Labs',
              title: 'Operator vs. Builder Labs',
              body: 'Leaders build Draft-First dossiers and inbox loops; engineers wire scoped MCP tools and OAuth boundaries.',
            },
            {
              week: 'Week 04 · Demo Day',
              title: '15-Case Evals & Registry',
              body: 'Verify 15 real historical inputs with pass/fail gates, ship your Team AI Workflow Registry, and demo live.',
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
              <div key={item.week} className={`p-5 space-y-2 ${cellBorders}`}>
                <p className="font-mono text-xs font-medium text-accent tabular-nums">
                  {item.week}
                </p>
                <h3 className="text-base font-semibold text-fg">{item.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{item.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Peer-Standard Explicit Qualification Filter: Who This Is For / Who This Is Not For */}
      <section className="grid grid-cols-1 md:grid-cols-2 border border-border rounded-md bg-surface">
        <div className="p-6 space-y-3 border-b md:border-b-0 md:border-r border-border">
          <p className="font-mono text-xs font-medium text-accent">Good Fit · Who This Is For</p>
          <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
            Operators, Leaders &amp; Builders Shipping Real Work
          </h2>
          <ul className="space-y-2 text-xs text-fg/90 leading-relaxed">
            <li>
              · Product Managers, Chiefs of Staff, COOs, and Founders turning recurring weekly
              bottlenecks into portable folder workflows with human review gates.
            </li>
            <li>
              · Engineering Managers and Technical Leads wiring scoped MCP tools, 80/15/5 model
              routing, and binary pass/fail evaluation checks.
            </li>
            <li>
              · Department Champions preparing to roll out governed AI standards across a 10-to-250
              person organization without SaaS wrapper sprawl.
            </li>
          </ul>
        </div>
        <div className="p-6 space-y-3">
          <p className="font-mono text-xs font-medium text-muted">Save Your Seat · Who This Is Not For</p>
          <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
            Who Should Skip Both Programs
          </h2>
          <ul className="space-y-2 text-xs text-muted leading-relaxed">
            <li>
              · Foundation-model researchers looking for transformer pretraining math, CUDA kernel
              writing, or academic alignment theory.
            </li>
            <li>
              · Passive spectators looking for &ldquo;100 viral ChatGPT prompts&rdquo; without
              spending two hours a week building on real files from their desk.
            </li>
            <li>
              · Anyone hunting for unattended &ldquo;set-and-forget&rdquo; spam bots that bypass
              human review or company data-privacy rules.
            </li>
          </ul>
        </div>
      </section>

      {/* 3 Self-Paced Tracks Inside the Skool Living Lab */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-muted">
              Inside the Skool Living Lab · Included Free With Every Live Cohort Seat
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
              Three self-paced implementation tracks (Lesson x.1 unlocked free)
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
          sub="Get first-wave invites when the Agentic Architect Lab and live Lightning Lessons open, plus my free 4-part Builder Crash Course (one practical template every two days)."
          buttonLabel="Join Founding Waitlist"
          placeholder="Enter your email for Founding Lab invites..."
          successMessage="You are on the Founding Lab Waitlist. Check your inbox for Part 1 of the Builder Crash Course."
        />
      </div>

      {/* Clean Expandable 20-Module Syllabus + 4-Part Crash Course (Uncluttered by Default, 100% Crawlable) */}
      <section id="syllabus" className="space-y-4 scroll-mt-24">
        <details className="group rounded-lg border border-border bg-surface p-6 md:p-8">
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

        {/* Compact Expandable 4-Part Builder Crash Course Preview */}
        <details className="group rounded-lg border border-border bg-surface p-6 md:p-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-muted">
                Included With Waitlist · 4 Self-Contained Builder Notes (Every 2 Days)
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg mt-1">
                See what arrives in the 4-part Builder Crash Course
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
                        0{lesson.day}
                      </span>
                      {lesson.subject}
                    </p>
                    <p className="text-xs text-muted">{lesson.goal}</p>
                  </div>
                  <Link
                    href={lesson.ctaUrl.replace('https://agenticarchitect.ai', '') || '/'}
                    className="text-xs font-medium text-fg hover:text-accent shrink-0"
                  >
                    Open Resource →
                  </Link>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3">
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
