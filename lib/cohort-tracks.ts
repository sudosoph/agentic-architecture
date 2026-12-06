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
    id: 'everyday-ai',
    code: 'Track 01',
    title: 'Everyday AI Workflows',
    audience: 'Non-technical managers, operators, founders, and knowledge workers',
    level: 'Zero coding',
    format: '3-week live small-group cohort · Hands-on sessions, zero coding required',
    summary:
      'Move past scattered chat tabs. Learn which AI model fits each job, build reusable work folders, and run reliable draft-first workflows for writing, research, and meeting prep.',
    outcome:
      'Two working daily workflows, a reusable workspace folder you own, and a one-page personal quality checklist.',
    syllabus: [
      'Module 1: Pick the right AI tool for writing, research, meetings, and spreadsheets',
      'Module 2: Stop re-explaining yourself with reusable work folders and real examples',
      'Module 3: Draft-first routines for meeting prep, weekly updates, and inbox triage',
      'Module 4: Practical privacy settings and a simple check to catch mistakes fast',
    ],
    previewLessonHref: '/courses/1-1-2026-ai-landscape-model-matrix',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'no-code-automation',
    code: 'Track 02',
    title: 'No-Code Workflow Automation',
    audience: 'Operations leads, chiefs of staff, marketers, and solo builders',
    level: 'No-code visual',
    format: '3-week applied build cohort · Visual tools, no Python required',
    summary:
      'Turn recurring weekly chores into reliable workflows with clear human approval steps, spending limits, and simple checks so automations do not fail quietly.',
    outcome:
      'One live end-to-end workflow connected to your email, calendar, or docs with human sign-off.',
    syllabus: [
      'Module 1: Score which recurring team tasks are worth automating vs. keeping human',
      'Module 2: Connect email, docs, and calendars using visual workflow tools',
      'Module 3: Add draft-first review gates, spending caps, and fallback rules',
      'Module 4: Test your workflow on messy real examples before handing it to your team',
    ],
    previewLessonHref: '/courses/3-1-production-harnesses-multi-model-routing',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'team-ai-strategy',
    code: 'Track 03',
    title: 'AI Strategy & Safe Rollout for Team Leads',
    audience: 'Founders, VPs, department heads, and internal AI champions',
    level: 'Leadership',
    format: '2-week executive and manager sprint · Case clinics and playbooks',
    summary:
      'Cut overlapping AI subscriptions, decide what software to buy versus build, and roll out plain-English team safety rules that people actually follow.',
    outcome:
      'A vendor build-vs-buy scorecard, a one-page team AI policy, and a practical 90-day rollout plan.',
    syllabus: [
      'Session 1: Audit current AI spend and separate real tools from thin wrappers',
      'Session 2: Build vs. buy decisions across operations, sales, finance, and support',
      'Session 3: Plain-English data safety boundaries for public, internal, and client files',
      'Session 4: Run internal workshops that stick instead of one-off slide decks',
    ],
    previewLessonHref: '/courses/2-1-vertical-ai-build-vs-buy-framework',
    previewLessonLabel: 'Read free preview lesson',
  },
  {
    id: 'private-open-models',
    code: 'Track 04',
    title: 'Private & Open-Weight AI Stacks',
    audience: 'Technical leads, systems architects, and privacy-sensitive teams',
    level: 'Technical',
    format: '3-week architecture workshop · Benchmarks, routing, and private hosting',
    summary:
      'Evaluate when open-weight models and private compute beat cloud APIs, wire hybrid model routing, and enforce strict security boundaries around sensitive data.',
    outcome:
      'A hybrid routing blueprint, hardware vs. cloud break-even model, and evaluation checklist.',
    syllabus: [
      'Module 1: Open-weight vs. frontier economics and real break-even math',
      'Module 2: Private hosting tiers, zero-data-retention boundaries, and local nodes',
      'Module 3: Prompt-injection isolation, scoped tool permissions, and cost circuit breakers',
      'Module 4: Pass/fail evaluation harnesses to catch model drift before production',
    ],
    previewLessonHref: '/courses/4-1-open-weights-vs-frontier-economics',
    previewLessonLabel: 'Read free preview lesson',
  },
]
