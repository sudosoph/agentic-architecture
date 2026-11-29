import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EditorialPlate, EDITORIAL_PLATES } from '@/components/ui/editorial-plate'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Speaking, Team Workshops & University Teaching · Sophia Stein',
  description:
    'Corporate AI workshops for non-technical and technical teams, conference keynotes, and University Adjunct Faculty / Visiting Lecturer syllabi by Sophia Stein.',
  alternates: { canonical: '/teaching' },
}

const WORKSHOP_TRACKS = [
  {
    audience: 'Leadership & Non-Technical Teams',
    title: 'Navigating the Model Landscape & Picking the Right AI per Job',
    detail:
      'Plain-English executive and cross-functional lab: what genuinely changed in recent model releases, when to route to fast everyday models vs. deep reasoning planners, and how to cut overlapping AI seat spend without overwhelming non-technical staff.',
    outcome: 'Leaves leadership with a shared model-selection rubric and 90-day rollout charter.',
  },
  {
    audience: 'Operations, GTM, Finance & Legal',
    title: 'Rolling Out Shared-Folder Workflows Every Department Can Run',
    detail:
      'Hands-on build session replacing isolated browser chat prompts with shared Markdown operating context, reusable SKILL.md checklists, domain-expert quality gates, and draft-first human sign-off on real Monday bottlenecks.',
    outcome: 'Each functional team ships one tested workflow inside the accounts you already own.',
  },
  {
    audience: 'Engineering & Product Teams',
    title: 'Workflow Harnesses, Multi-Model Routing & Domain Evals',
    detail:
      'Moving past fragile single-model SaaS connector chains: designing stateful workflow harnesses, scoped MCP and OAuth permissions, tiered cost/latency circuit breakers, and binary pass/fail evaluation suites.',
    outcome: 'Production architecture review plus a reproducible regression check template.',
  },
  {
    audience: 'Regulated & Privacy-Conscious Teams',
    title: 'Private Open-Weights, Local, Offline AI & Data Boundaries',
    detail:
      'Building on my Women Who Code technical session and The Sovereign Stack benchmarks: Green/Amber/Red data classification, zero-data-retention API contracts, and sizing private local or offline open-weight compute.',
    outcome: 'Clear data-boundary map and realistic cloud-vs-local unit economics.',
  },
]

const SELECTED_TALKS = [
  {
    venue: 'Women Who Code · Selected 1 of 80 from 3,000+ Submissions',
    title: 'Running Private, Local, Offline AI Without Cloud Data Leakage',
    summary:
      'Peer-reviewed technical session unpacking local open-weight inference, unified-memory sizing, and practical offline workflows when sensitive files cannot leave your device or perimeter.',
    href: '/sovereign-stack',
    linkLabel: 'Inspect open-weight benchmarks →',
  },
  {
    venue: 'Boulder Startup Week · Open-Source 50-Slide Deck & Lab',
    title: 'Architecting Agentic Workflows for the Lean Startup',
    summary:
      'Live hands-on builder lab (part of 3 live public workshops totaling 300+ participants) walking founders and operators through a 17-step discovery and triage workflow with human approval gates.',
    href: '/bsw',
    linkLabel: 'Open slides, tutorial & handouts →',
  },
  {
    venue: 'Conferences, Offsites & Executive Briefings',
    title: 'Beyond Chat Tabs & Fragile Connectors: Systems Teams Actually Own',
    summary:
      'Keynote and live briefing bridging macro capability shifts with concrete stack decisions across Marketing, Finance, Legal, Operations, and Engineering.',
    href: '/blog/which-ai-to-use-right-now',
    linkLabel: 'Read the living model guide →',
  },
]

const SYLLABI = [
  {
    school: 'Business School & Executive Education Seminar',
    code: 'Adjunct / Visiting Semester Course (8 or 15 Weeks) or 2-Day Executive Intensive',
    title: 'Applied AI Workflows, Model Selection & Governance for Business Leaders',
    summary:
      'Hands-on seminar equipping non-technical and technical leaders to evaluate fast-moving model capabilities, score organizational bottlenecks, build shared-folder workflows, model unit economics, and establish human-in-the-loop governance.',
    modules: [
      'Weeks 1 to 3: Models vs. Apps vs. Harnesses & The 20/80 Task Readiness Rubric',
      'Weeks 4 to 7: Designing Research, Intake, and Operations Workflows Without Code',
      'Weeks 8 to 11: AI Unit Economics, Build-vs-Buy Strategy, Data Privacy & Compliance Gates',
      'Weeks 12 to 15: Live Cross-Functional Rollout & Domain-Expert Verification Capstone',
    ],
  },
  {
    school: 'Computer Science & Systems Engineering Studio',
    code: 'Adjunct / Visiting Studio Course · 15 Weeks (Grounded in CS at Columbia & Production Systems)',
    title: 'Architecting Practical & Sovereign Agentic Systems',
    summary:
      'Systems engineering studio where students move past shallow API wrappers to design, instrument, and evaluate stateful workflow harnesses, scoped tool protocols, tiered model routing, and private local/offline compute.',
    modules: [
      'Weeks 1 to 4: Deterministic Workflows vs. Open-Ended Agents, Structured Outputs & MCP',
      'Weeks 5 to 8: Domain Evaluation Suites, Prompt Caching & Multi-Tier Cost Routing',
      'Weeks 9 to 12: Private & Local/Offline Inference, Encrypted Mesh Access & Sandboxing',
      'Weeks 13 to 15: Open-Source Workflow Deployment & Live Failure-Mode Red-Teaming',
    ],
  },
]

export default function TeachingPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        meta="Team Workshops · Conference Keynotes · University Adjunct & Visiting Faculty"
        title="Speaking & Teaching"
        description="Practical team workshops, conference keynotes, and university courses that make fast-moving AI shifts clear for non-technical teams while delivering real stack rigor for engineers. Backed by Computer Science at Columbia (systems), enterprise software consulting at McKinsey (strategy), and dozens of internal AI workshops led at Google (team adoption)."
      />

      {/* Domain-Accurate Speaking & Workshop Track Record */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 space-y-1">
          <p className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
            Dozens of Workshops · 6+ Teams
          </p>
          <p className="text-xs font-medium text-fg">Internal &amp; Cross-Functional Enablement</p>
          <p className="text-xs text-muted">
            Led internal AI trainings and workshops at Google, training 6+ engineering and business
            teams hands-on
          </p>
        </Card>
        <Card className="p-5 space-y-1">
          <p className="font-display text-xl font-semibold tracking-[-0.02em] text-fg tabular-nums">
            3 Live Labs · 300+ Participants
          </p>
          <p className="text-xs font-medium text-fg">Public Hands-On Workflow Workshops</p>
          <p className="text-xs text-muted">
            Three live public builder workshops with open-source decks and labs, including Boulder
            Startup Week
          </p>
        </Card>
        <Card className="p-5 space-y-1">
          <p className="font-display text-xl font-semibold tracking-[-0.02em] text-fg tabular-nums">
            1 of 80 · 3,000+ Submissions
          </p>
          <p className="text-xs font-medium text-fg">Women Who Code Technical Stage</p>
          <p className="text-xs text-muted">
            Selected from 3,000+ global submissions to speak on running private, local, offline AI
          </p>
        </Card>
      </section>

      {/* Editorial Workshop Studio Photograph */}
      <EditorialPlate
        {...EDITORIAL_PLATES.seminar}
        aspectClass="aspect-[21/9]"
        priority
      />

      {/* Bookable Corporate & Team Workshop Tracks (Non-Technical & Technical) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-muted">
              Corporate &amp; Functional Team Training
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
              Workshops tailored for business functions and engineering teams
            </h2>
            <p className="text-sm text-muted mt-1.5 leading-relaxed">
              Every session is adapted to your audience: plain-English model selection and workflow
              design for non-technical teams, or deep harness, routing, and eval architecture for
              technical groups.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="primary" size="md" href={SITE_CONFIG.cal.speaking}>
              Inquire About a Workshop or Keynote
            </Button>
            <a
              href="/downloads/sophia-stein-executive-speaking-and-workshops.pdf"
              download
              className="press-scale inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg hover:border-fg/45"
            >
              Download 2-Page Speaker &amp; Workshop PDF
            </a>
            <a
              href="/downloads/corporate-ai-workshop-sheet.md"
              download
              className="press-scale inline-flex items-center justify-center rounded-md border border-border bg-bg px-3.5 py-2.5 text-xs font-medium text-muted hover:text-fg hover:border-fg/45"
            >
              Markdown Sheet
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {WORKSHOP_TRACKS.map(track => (
            <Card key={track.title} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <Badge variant="tag">{track.audience}</Badge>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg leading-snug">
                  {track.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{track.detail}</p>
              </div>
              <p className="text-xs text-fg/90 pt-3 border-t border-border">{track.outcome}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Selected Talks, Keynotes & Inspectable Open Labs */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-medium text-muted">Selected Stage Work &amp; Open Decks</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
            Inspect past talks, keynotes, and open-source lab materials
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SELECTED_TALKS.map(talk => (
            <Card key={talk.title} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] font-medium text-accent">{talk.venue}</p>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg leading-snug">
                  {talk.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{talk.summary}</p>
              </div>
              <div className="pt-3 border-t border-border">
                <Link
                  href={talk.href}
                  className="text-xs font-medium text-fg hover:text-accent transition-colors"
                >
                  {talk.linkLabel}
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* University Adjunct Faculty, Visiting Lecturer & Executive Education */}
      <section id="university" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-medium text-muted">
            Academic Appointments &amp; Seminar Curricula
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
            University Adjunct Faculty, Visiting Lecturer &amp; Executive Education
          </h2>
          <p className="text-sm text-muted mt-1.5 max-w-3xl leading-relaxed">
            I welcome inquiries for Adjunct Professor or Visiting Lecturer appointments, semester
            seminars, executive education intensives, and guest lectures across Business Schools and
            Computer Science or Systems Engineering departments. Both syllabi below ship with
            reproducible open-source student labs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SYLLABI.map(course => (
            <Card key={course.title} className="p-6 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-accent font-mono">{course.school}</p>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                  {course.title}
                </h3>
                <p className="text-xs text-muted">{course.code}</p>
              </div>
              <p className="text-sm text-muted leading-relaxed">{course.summary}</p>
              <ul className="space-y-1.5 text-xs text-fg/90 pt-3 border-t border-border">
                {course.modules.map(m => (
                  <li key={m}>· {m}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <Card className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <h3 className="text-base font-semibold text-fg">
              Inquire about an Adjunct / Visiting course, guest lecture, or team workshop
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Department chairs, program directors, and conference or L&amp;D organizers can inspect
              the full open-source Boulder Startup Week curriculum on{' '}
              <Link
                href="/bsw"
                className="text-fg underline underline-offset-3 decoration-border"
              >
                /bsw
              </Link>{' '}
              or reach out directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="primary" size="md" href="/contact">
              Academic &amp; Speaking Inquiry
            </Button>
            <Button variant="outline" size="md" href="/bsw">
              Open BSW Lab Archive
            </Button>
          </div>
        </Card>
      </section>
    </div>
  )
}
