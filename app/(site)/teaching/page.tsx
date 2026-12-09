import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SITE_CONFIG } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Speaking, Team Workshops & University Courses',
  description:
    'Hands-on AI workshops for business and engineering teams, conference talks, and university courses on applied AI from Agentic Architect.',
  alternates: { canonical: '/teaching' },
}

const WORKSHOPS = [
  {
    format: 'Half day',
    title: 'Leadership briefing',
    detail:
      'What has actually changed in AI this year, where it fits your business, and how to choose tools without overspending.',
  },
  {
    format: 'Full day',
    title: 'Team build lab',
    detail:
      'Each team brings one recurring task and leaves with a working workflow inside the accounts they already use.',
  },
  {
    format: '1 to 2 days',
    title: 'Engineering deep dive',
    detail:
      'Model routing, evaluation, permissions, and cost controls for teams shipping AI features or internal agents.',
  },
]

const TALKS = [
  {
    venue: 'Leadership · 45 min',
    title: 'How to Be an AI Manager',
    abstract:
      'Managing people who use AI is different from prompting a chatbot yourself. Covers draft-first delegation, avoiding rubber-stamp review fatigue, and protecting junior skill growth.',
    takeaway: 'A 10-minute AI review checklist and a clear team delegation rubric you can put into use immediately.',
  },
  {
    venue: 'Operations · 45 min',
    title: 'The 80% Below the Waterline: Why AI Demos Stall for Six Months',
    abstract:
      'Why models are only 20% of production reliability, and how scoped permissions, shadow testing, and scripts-before-agents turn fragile demos into real operational systems.',
    takeaway: 'A 15-case rehearsal checklist and build-vs-buy framework to spot weak pilots early.',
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
        meta="Workshops · Talks · University courses"
        title="Speaking & Teaching"
        description="Hands-on applied AI workshops for business and engineering teams, conference sessions, and university guest seminars from Agentic Architect."
      />

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Workshops for your team
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="md" href={SITE_CONFIG.cal.speaking}>
              Plan a workshop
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
          {WORKSHOPS.map(w => (
            <Card key={w.title} className="p-6 space-y-2">
              <p className="text-xs font-medium text-accent">{w.format}</p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                {w.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{w.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            Keynote &amp; conference talk abstracts
          </h2>
          <p className="text-sm text-muted max-w-2xl">
            Vendor-neutral sessions tailored for executive summits, operator conferences, and
            engineering leadership events.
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

      <section id="university" className="space-y-5 scroll-mt-20">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
            University courses
          </h2>
          <p className="text-sm text-muted max-w-2xl leading-relaxed">
            Available for adjunct or visiting lecturer appointments, executive education, and guest
            lectures.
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
