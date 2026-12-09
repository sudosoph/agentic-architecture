export interface CohortTrack {
  id: string
  code: string
  title: string
  audience: string
  level: 'Zero coding' | 'No-code visual' | 'Leadership' | 'Technical'
  format: string
  summary: string
  outcome: string
  syllabus: string[]
  previewLessonHref: string
  previewLessonLabel: string
}

/**
 * Editable multi-track curriculum catalog used to test live reader demand
 * without public pricing before committing to full cohort production.
 * Add, reorder, or edit tracks here; each track tags /api/subscribe as `track:<id>`.
 */
export const COHORT_TRACKS: CohortTrack[] = [
  {
    id: 'ai-manager',
    code: 'Track 01',
    title: 'How to Be an AI Manager',
    audience: 'Managers, team leads, and founders directing AI-assisted work across real teams',
    level: 'Zero coding',
    format: '3-week live small-group cohort · Practical management labs, zero coding required',
    summary:
      'Managing people who use AI is a different skill than prompting a chatbot yourself. Learn how to scope tasks, review AI-drafted work fast without rubber-stamping, and keep junior staff actually learning.',
    outcome:
      'A team delegation rubric, a 10-minute AI review checklist, and a clear onboarding playbook for junior and mid-level staff.',
    syllabus: [
      'Module 1: What to delegate to AI prep vs. what stays strictly human-owned',
      'Module 2: Reviewing AI drafts fast without falling into rubber-stamp approval fatigue',
      'Module 3: Redesigning entry-level work so new hires still build real judgment',
      'Module 4: Shared team work folders, quality bars, and simple data-safety rules',
    ],
    previewLessonHref: '/courses/1-1-2026-ai-landscape-model-matrix',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'ai-led-company',
    code: 'Track 02',
    title: 'Building an AI-Led Company Across Domains',
    audience: 'Founders, operators, and cross-functional leads scaling output without bloated headcount',
    level: 'Leadership',
    format: '3-week executive & operator sprint · Cross-domain playbooks and live teardowns',
    summary:
      'Use AI to build real operating breadth across strategy, marketing, product prototyping, customer ops, and finance so small teams punch far above their weight while avoiding fragile vendor sprawl.',
    outcome:
      'A cross-domain operating map, a build-vs-buy scorecard, and three repeatable department workflows you own.',
    syllabus: [
      'Module 1: Map where cross-domain AI leverage beats hiring specialized point-tool admins',
      'Module 2: Build-vs-buy math: separate real software moats from thin per-seat wrappers',
      'Module 3: Weekend prototyping to Monday production: the 5 locks before real customers log in',
      'Module 4: Shadow testing, spending caps, and rolling out habits that survive past Friday',
    ],
    previewLessonHref: '/courses/2-1-vertical-ai-build-vs-buy-framework',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'sovereign-ai',
    code: 'Track 03',
    title: 'Sovereign & Private AI Stacks',
    audience: 'Technical leads, founders, and privacy-sensitive teams owning their models and data',
    level: 'Technical',
    format: '3-week applied architecture workshop · Break-even math, routing, and private hosting',
    summary:
      'Know exactly when local workstations and open-weight models beat renting cloud APIs, wire hybrid model routing across sensitive and public tasks, and enforce strict security boundaries.',
    outcome:
      'A cloud-vs-local break-even model, a hybrid routing blueprint, and a scoped-permissions security checklist.',
    syllabus: [
      'Module 1: Real 36-month economics: cloud subscriptions vs. zero-retention APIs vs. local hardware',
      'Module 2: Running open-weight models privately on unified-memory rigs and isolated VPCs',
      'Module 3: Scoped tool access, prompt-injection isolation, and automated cost circuit breakers',
      'Module 4: Pass/fail test suites and shadow runs to catch silent model drift before rollout',
    ],
    previewLessonHref: '/courses/4-1-open-weights-vs-frontier-economics',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'everyday-ai',
    code: 'Track 04',
    title: 'Everyday AI Workflows That Stick',
    audience: 'Non-technical professionals, solo operators, and knowledge workers',
    level: 'Zero coding',
    format: '2-week hands-on starter cohort · Practical setups you actually use every week',
    summary:
      'Stop paying for four overlapping AI subscriptions and staring at blank chat boxes. Pick the right tool for each task, build reusable context folders, and automate inbox and meeting prep safely.',
    outcome:
      'A trimmed monthly tool stack, one reusable workspace folder, and two reliable daily workflows with human sign-off.',
    syllabus: [
      'Module 1: Match ChatGPT, Claude, Gemini, Perplexity, and NotebookLM to real weekly jobs',
      'Module 2: Stop repeating yourself with reusable project folders and 3 real finished examples',
      'Module 3: Draft-first routines for inbox triage, meeting prep, and research briefs',
      'Module 4: One-page privacy rules and quick verification habits to catch hallucinations fast',
    ],
    previewLessonHref: '/courses/3-1-production-harnesses-multi-model-routing',
    previewLessonLabel: 'Read free preview lesson',
  },
]
