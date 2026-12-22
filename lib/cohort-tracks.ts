export interface CohortTrack {
  id: string
  code: string
  title: string
  audience: string
  level: 'Zero coding' | 'No-code visual' | 'Leadership' | 'Technical'
  format: string
  sharedCase: string
  summary: string
  outcome: string
  syllabus: string[]
  previewLessonHref: string
  previewLessonLabel: string
}

/**
 * Editable multi-track curriculum catalog modeled on top Maven cohorts and Every.to
 * 1-day build-camps (shared messy case study first, then clone onto your own work
 * in office hours). Zero public pricing while validating reader demand.
 * Each track tags /api/subscribe as `track:<id>`.
 */
export const COHORT_TRACKS: CohortTrack[] = [
  {
    id: 'ai-manager',
    code: 'Track 01',
    title: 'How to Be an AI Manager',
    audience: 'Managers, team leads, and founders directing AI-assisted work across real teams',
    level: 'Zero coding',
    format: '3-week Maven-style live cohort · Shared case study first, personal team rollout in office hours',
    sharedCase: 'Shared messy 15-person company packet (AI-bloated specs, rubber-stamped decks, and a struggling junior hire)',
    summary:
      'Managing people who use AI is a different skill than prompting a chatbot yourself. Every student starts on the exact same messy team case study so nobody stalls, then clones the rubrics onto their own team in Week 3.',
    outcome:
      'A team delegation map, a 10-minute AI quality-review checklist, and a 30-day junior onboarding plan.',
    syllabus: [
      'Week 1 (Shared Case): Tear down real AI-assisted deliverables to spot hidden rework vs. real leverage',
      'Week 2 (Shared Case): Build a shared team context folder and quality bar so drafts stop coming back generic',
      'Week 3 (Clone to Your Team + Office Hours): Wire privacy rules, approval gates, and junior skill-building plans',
      'Demo Day: 3-minute live rollout critique with peer feedback and lifetime access to future cohort updates',
    ],
    previewLessonHref: '/courses/1-1-2026-ai-landscape-model-matrix',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'ai-led-company',
    code: 'Track 02',
    title: 'The Full-Stack AI Operator',
    audience: 'Founders, operators, and leads covering marketing, ops, product, and research without bloated headcount',
    level: 'Leadership',
    format: '1-day live build-camp (with day-before setup check) or 3-week cohort · Ship one working system live',
    sharedCase: 'Pre-built cross-department starter folder covering research synthesis, ops triage, and a live interactive tool',
    summary:
      'Operate across domains you used to hire specialists for without falling into fragile SaaS sprawl. Start with a 30-minute setup check the afternoon before, build on one shared starter kit in the morning, and swap in your own work by afternoon.',
    outcome:
      'One working cross-department workflow or prototype shipped live, a build-vs-buy cut list, and three reusable templates.',
    syllabus: [
      'Day Before (30 min): Live laptop, tool, and workspace setup check so zero class time is wasted on logins',
      'Block 1 (Shared Starter Build): Ship a working workflow and interactive prototype outside your core day-job lane',
      'Block 2 (Build vs. Buy & Safety): Audit overlapping per-seat software and wire draft-first safety gates + spend caps',
      'Block 3 (Clone & Demo Day): Swap in your own real docs/workflows with live debugging and 2-minute live demos',
    ],
    previewLessonHref: '/courses/2-1-vertical-ai-build-vs-buy-framework',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'sovereign-ai',
    code: 'Track 03',
    title: 'Sovereign & Private AI Stacks',
    audience: 'Technical leads, founders, and privacy-sensitive teams owning their models, evals, and data boundaries',
    level: 'Technical',
    format: '4-week Maven-style technical cohort · Shared broken agent repo first, plus weekly debugging office hours',
    sharedCase: 'Deliberately leaky starter agent repo with prompt injection, an unbounded retry loop, and runaway API costs',
    summary:
      'Know when local hardware and open-weight models beat renting cloud APIs, and lock down real agent failures in code. Everyone debugs the same broken starter repo in Weeks 1 and 2 before porting the guardrails to their own stack.',
    outcome:
      'A 36-month cloud-vs-local break-even model, a locked-down hybrid routing blueprint, and a pass/fail regression test suite.',
    syllabus: [
      'Week 1 (Shared Repo): Measure real 36-month economics across cloud subscriptions, zero-retention APIs, and local rigs',
      'Week 2 (Shared Repo): Patch prompt injection, isolate network egress, and wire automatic per-run dollar circuit breakers',
      'Week 3 (Clone to Your Stack + Office Hours): Deploy hybrid cloud + local routing with scoped tool permissions',
      'Week 4 (Evals & Architecture Review): Build a golden regression test suite and defend your production blueprint live',
    ],
    previewLessonHref: '/courses/4-1-open-weights-vs-frontier-economics',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'everyday-ai',
    code: 'Track 04',
    title: 'Zero-Code AI Workflows (1-Day Build-Camp)',
    audience: 'Non-technical professionals, solo operators, and knowledge workers who want practical daily leverage',
    level: 'Zero coding',
    format: '1-day live build-camp (with day-before setup check) · Leave by 5 PM with two working workflows',
    sharedCase: 'Shared messy inbox, meeting notes, and research packet so every beginner gets a fast morning win',
    summary:
      'Stop paying for four overlapping AI subscriptions and staring at blank chat boxes. Get set up the day before, master the exact workflow on a shared practice folder in the morning, and leave with two reliable daily routines running on your own work.',
    outcome:
      'A trimmed monthly subscription stack, one reusable workspace folder, and two draft-first daily workflows.',
    syllabus: [
      'Day Before (30 min): Guided account and workspace check so nobody stalls during the live workshop',
      'Morning (Shared Practice Folder): Match the right model to each job and build a reusable context folder with 3 gold examples',
      'Midday (Draft-First Workflows): Wire safe routines for inbox triage, meeting prep, and fast research synthesis',
      'Afternoon (Swap in Your Work + Q&A): Clone the setup onto your own real weekly chores and test edge cases live',
    ],
    previewLessonHref: '/courses/3-1-production-harnesses-multi-model-routing',
    previewLessonLabel: 'Read free preview lesson',
  },
]
