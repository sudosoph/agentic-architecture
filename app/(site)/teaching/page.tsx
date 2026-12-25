import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Speaking, Team Build Labs & University Courses',
  description:
    'Hands-on AI build labs for business and engineering teams, 60-minute portfolio workshops, conference talks, and university courses from Agentic Architect.',
  alternates: { canonical: '/teaching' },
}

const WORKSHOPS = [
  {
    format: 'Full day · Capped at 20 builders',
    title: 'Team build lab',
    detail:
      'Start on one shared messy case study in the morning so nobody stalls, then clone the guardrails onto your team’s real weekly workflow before 5 PM.',
  },
  {
    format: 'Half day · Leadership',
    title: 'Executive stack & cut-list briefing',
    detail:
      'Cut through AI wrapper sprawl, run real build-vs-buy and sovereign economics math, and leave with a 90-day rollout map and 1-page data rule.',
  },
  {
    format: '1 to 2 days · Engineering',
    title: 'Production agent & evals clinic',
    detail:
      'Model routing, prompt-injection boundaries, scoped OAuth/MCP permissions, regression suites, and hard per-run cost circuit breakers.',
  },
]

const WORKSHOP_SKELETON = [
  {
    chunk: 'Day Before · 30 min',
    title: 'Live laptop & access check',
    detail:
      'Every participant verifies accounts and starter folders the afternoon before so zero workshop time dies on logins.',
  },
  {
    chunk: 'Block 1 · 90 min',
    title: 'Shared messy case study',
    detail:
      'Everyone builds on the exact same broken workflow packet first, rotating 15-minute explanations, live demos, and pair sprints.',
  },
  {
    chunk: 'Protected Break · 15 min',
    title: 'Scheduled energy reset',
    detail:
      'Breaks are designed into the skeleton first so attention stays sharp and every block ends on a concrete win.',
  },
  {
    chunk: 'Block 2 · 90 min',
    title: 'Clone onto real team work + demos',
    detail:
      'Swap in your team’s actual docs, wire draft-first review gates and spend caps, debug edge cases live, and close with 2-minute demos.',
  },
]

const TALKS = [
  {
    venue: 'Leadership · 45 min',
    title: 'How to Be an AI Manager',
    abstract:
      'Managing people who use AI is different from prompting a chatbot yourself. Covers draft-first delegation, avoiding rubber-stamp review fatigue, and protecting junior skill growth.',
    takeaway:
      'A 10-minute AI review checklist and a clear team delegation rubric you can put into use immediately.',
  },
  {
    venue: 'Operations · 45 min',
    title: 'The Full-Stack AI Operator',
    abstract:
      'What separates real production agent rigs from six-month demo purgatory, drawing on live setups across engineering, ops, and go-to-market teams.',
    takeaway:
      'A scoped-permission architecture pattern and a practical pre-flight checklist to ship reliable workflows fast.',
  },
  {
    venue: 'Infrastructure · 45 min',
    title: 'Sovereign & Private AI Without the Hype',
    abstract:
      'Real 36-month break-even math comparing cloud subscriptions, zero-data-retention APIs, and local open-weight workstations so leaders spend on real leverage instead of hardware theater.',
    takeaway: 'A one-page traffic-light data policy and clear cloud-vs-local decision rule.',
  },
]

const SYLLABI = [
  {
    school: 'Business school or executive education',
    title: 'Applied AI for Business Leaders',
    length: '8 or 15 weeks, or a 2-day intensive',
    modules: [
      'Models, apps, and workflows: what each is good for',
      'Designing research, intake, and operations workflows without code',
      'Costs, build vs. buy, privacy, and compliance',
      'Capstone: a cross-functional rollout with expert review',
    ],
  },
  {
    school: 'Computer science or systems engineering',
    title: 'Building Reliable AI Systems',
    length: '15-week studio course',
    modules: [
      'Deterministic workflows vs. open-ended agents, structured outputs, tool protocols',
      'Evaluation suites, caching, and cost-aware model routing',
      'Private and local inference, secure networking, sandboxing',
      'Deployment and live failure-mode red-teaming',
    ],
  },
]

export default function TeachingPage() {
  return (
    <div className="space-y-14">
      <PageHeader
        meta="Workshops · Portfolio Build Labs · Talks"
        title="Workshops & Speaking"
        description="Hands-on applied AI build labs from Agentic Architect designed to ship real workflows by the end of the session, not 60-slide trend keynotes people forget by Friday."
      />

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Workshops for your team
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="md" href={SITE_CONFIG.cal.speaking}>
              Plan a build lab
            </Button>
            <a
              href="/downloads/corporate-ai-workshop-sheet.md"
              download
              className="text-sm font-medium text-muted hover:text-fg underline underline-offset-3"
            >
              Workshop overview
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORKSHOPS.map((w, idx) => (
            <Card key={w.title} className={`p-6 space-y-2 ${idx === 0 ? 'border-accent/55' : ''}`}>
              <p className="text-xs font-medium text-accent">{w.format}</p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                {w.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{w.detail}</p>
            </Card>
          ))}
        </div>

        {/* Visible Fitzpatrick Workshop Skeleton */}
        <div className="border border-border bg-surface">
          <div className="px-5 sm:px-6 py-3 bg-bg border-b border-border flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium text-accent">
              Inside the 1-Day Build Lab · Transparent Workshop Skeleton
            </span>
            <span className="font-mono text-[11px] text-muted">
              Capped at 20 builders · Not a 60-slide keynote
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {WORKSHOP_SKELETON.map(step => (
              <div key={step.title} className="p-5 space-y-1.5">
                <p className="font-mono text-[11px] font-medium text-accent">{step.chunk}</p>
                <h3 className="font-display text-sm font-semibold text-fg leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Borrowed-Room VC Portfolio / Community 60-Min Build Lab */}
        <div className="border border-accent/40 bg-bg p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-[11px] font-medium text-accent">
              VC Portfolios, Accelerators &amp; Operator Communities
            </p>
            <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
              Host a live 60-minute hands-on Build Lab for your founders or members
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Every attendee brings one messy weekly workflow and leaves with a clean context
              folder, draft-first guardrails, and a clear tool cut list. Zero pitch decks, pure live
              building.
            </p>
          </div>
          <Button variant="primary" size="md" href={SITE_CONFIG.cal.speaking} className="shrink-0">
            Request a portfolio lab
          </Button>
        </div>
      </section>

      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Conference &amp; summit talks
          </h2>
          <p className="text-sm text-muted max-w-2xl">
            Vendor-neutral sessions built for executive summits, operator conferences, and
            engineering leadership rooms.
          </p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {TALKS.map(t => (
            <div
              key={t.title}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <span className="md:col-span-3 font-mono text-xs font-medium text-accent">
                {t.venue}
              </span>
              <div className="md:col-span-9 space-y-1.5">
                <h3 className="font-display text-lg font-semibold text-fg leading-snug">
                  {t.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{t.abstract}</p>
                <p className="text-xs text-fg/90 pt-0.5">
                  <span className="font-mono font-medium text-accent">Takeaway:</span>{' '}
                  {t.takeaway}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="university" className="space-y-5 scroll-mt-20 border-t border-border pt-10">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-medium text-muted">Academic &amp; Exec-Ed</p>
          <h2 className="font-display text-xl font-semibold tracking-[-0.025em] text-fg">
            University syllabi &amp; visiting seminars
          </h2>
          <p className="text-sm text-muted max-w-2xl leading-relaxed">
            Available for Adjunct or Visiting Lecturer appointments, executive education, and guest
            studio lectures.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SYLLABI.map(course => (
            <Card key={course.title} className="p-6 space-y-3">
              <p className="text-xs font-medium text-accent">{course.school}</p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                {course.title}
              </h3>
              <p className="text-xs text-muted">{course.length}</p>
              <ul className="space-y-1.5 text-sm text-fg/90 pt-3 border-t border-border">
                {course.modules.map(m => (
                  <li key={m} className="flex gap-2">
                    <span className="text-muted select-none">·</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <div>
          <Button variant="outline" size="md" href="/contact">
            Academic or speaking inquiry
          </Button>
        </div>
      </section>
    </div>
  )
}
