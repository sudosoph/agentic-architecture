import { curriculumModules } from './curriculum-manifest.generated'
import { SITE_CONFIG } from './site-config'

export type CurriculumId =
  | 'foundations'
  | 'departments'
  | 'bespoke-systems'
  | 'sovereign-stack'

export interface CurriculumMeta {
  id: CurriculumId
  number: string
  title: string
  subtitle: string
  audience: string
  waitlistHref: string
  upsellLabel: string
  upsellHref: string
}

export interface ModuleFrontmatter {
  slug: string
  curriculumId: CurriculumId
  moduleCode: string
  title: string
  summary: string
  durationMinutes: number
  unlocked: boolean
  artifact: string
  learningOutcomes: string[]
  upsellBridge: string
}

export interface SkoolTrack {
  number: string
  title: string
  audience: string
  summary: string
  outcomes: string[]
  freeModuleHref: string
  freeModuleLabel: string
}

export const SKOOL_LAB_TRACKS: SkoolTrack[] = [
  {
    number: 'Track 01',
    title: 'Claude Superuser & Cowork OS',
    audience: 'Operators, PMs & Founders',
    summary:
      'Replace scattered chat tabs with shared project folders, reusable skill files, and human-reviewed workflows without writing code.',
    outcomes: [
      'Reusable context folders so you stop re-explaining your work',
      'Automated research briefs, call prep, and inbox drafts',
    ],
    freeModuleHref: '/courses/1-1-2026-ai-landscape-model-matrix',
    freeModuleLabel: 'Read Sample Lesson',
  },
  {
    number: 'Track 02',
    title: 'Kill the $200/mo AI Subscription Stack',
    audience: 'Solo Builders & Cost-Conscious Teams',
    summary:
      'Cut overlapping AI seats by routing everyday work to fast, low-cost models while keeping sensitive files inside private setups.',
    outcomes: [
      'Route 80% of routine work to fast, affordable models',
      'Run open-source workflow tools and private local endpoints',
    ],
    freeModuleHref: '/courses/4-1-open-weights-vs-frontier-economics',
    freeModuleLabel: 'Read Sample Lesson',
  },
  {
    number: 'Track 03',
    title: 'Become an AI Architect',
    audience: 'Technical Leads, PMs & Aspiring Architects',
    summary:
      'Spot high-return bottlenecks, decide what software to buy vs. build in-house, and ship tested workflows your team can maintain.',
    outcomes: [
      'Score team bottlenecks and buy-vs-build trade-offs',
      'Wire pass/fail test checks and plain-English handoff docs',
    ],
    freeModuleHref: '/courses/2-1-vertical-ai-build-vs-buy-framework',
    freeModuleLabel: 'Read Sample Lesson',
  },
]

export const CURRICULA: CurriculumMeta[] = [
  {
    id: 'foundations',
    number: 'Syllabus 01',
    title: 'Everyday AI Workspaces, Shared Folders & Reusable Skills',
    subtitle:
      'Test new models quickly, replace one-off prompts with reusable skill files, and automate recurring research, inbox, and document work without writing Python.',
    audience: 'Operators, Managers, Founders & Non-Technical Professionals',
    waitlistHref: '/courses#waitlist',
    upsellLabel: 'Ask About a Team Workshop',
    upsellHref: '/teaching',
  },
  {
    id: 'departments',
    number: 'Syllabus 02',
    title: 'Department Strategy: What to Buy vs. Build Across GTM, Finance & Legal',
    subtitle:
      'Separate tools worth paying for from thin wrappers, design practical GTM and operations workflows, and roll AI out across a team cleanly.',
    audience: 'Founders, Functional Leads & COOs',
    waitlistHref: '/courses#waitlist',
    upsellLabel: 'Book Team Workshop Call',
    upsellHref: SITE_CONFIG.cal.speaking,
  },
  {
    id: 'bespoke-systems',
    number: 'Syllabus 03',
    title: 'Connected Workflows, Multi-Model Routing & Quality Checks',
    subtitle:
      'Connect search, document reading, voice, and workspace APIs with smart model routing, safe permissions, and simple pass/fail test suites.',
    audience: 'Builders, Product Managers & Internal AI Leads',
    waitlistHref: '/courses#waitlist',
    upsellLabel: 'Scope a Custom Build',
    upsellHref: '/work-with-me',
  },
  {
    id: 'sovereign-stack',
    number: 'Syllabus 04',
    title: 'The Sovereign AI Stack: Open-Weights, Private Hardware & Security',
    subtitle:
      'Size unified-memory workstations, run open-weight models over private Tailscale networks, and protect sensitive client data.',
    audience: 'CTOs, Technical Leads & Regulated Teams',
    waitlistHref: '/courses#waitlist',
    upsellLabel: 'Explore Fractional Leadership',
    upsellHref: '/fractional-ai-cto',
  },
]

export function getAllCurriculumModules(): Array<{
  slug: string
  frontmatter: ModuleFrontmatter
  toc: { id: string; text: string }[]
}> {
  return curriculumModules.map(({ slug, frontmatter, toc }) => ({
    slug,
    frontmatter,
    toc,
  }))
}

export function getModulesByCurriculum(
  id: CurriculumId,
): Array<{ slug: string; frontmatter: ModuleFrontmatter }> {
  return curriculumModules
    .filter(m => m.frontmatter.curriculumId === id)
    .map(({ slug, frontmatter }) => ({ slug, frontmatter }))
}

export function getPublicModuleView(slug: string): {
  frontmatter: ModuleFrontmatter
  curriculum: CurriculumMeta
  html: string | null
  toc: { id: string; text: string }[]
} | null {
  const mod = curriculumModules.find(m => m.slug === slug)
  if (!mod) return null
  const curriculum = CURRICULA.find(c => c.id === mod.frontmatter.curriculumId)
  if (!curriculum) return null
  return {
    frontmatter: mod.frontmatter,
    curriculum,
    html: mod.html,
    toc: mod.toc,
  }
}
