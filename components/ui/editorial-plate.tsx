import type { BlogTrack } from '@/lib/mdx'

export interface EditorialPlateSpec {
  src: string
  alt: string
  caption: string
}

export type PlateKey =
  | 'desk'
  | 'workflow'
  | 'seminar'
  | 'hardware'
  | 'contracts'
  | 'ledger'
  | 'security'
  | 'inbox'
  | 'blueprint'
  | 'boardroom'
  | 'terminal'
  | 'network'

export const EDITORIAL_PLATES: Record<PlateKey, EditorialPlateSpec> = {
  desk: {
    src: '/images/studio-desk.jpg',
    alt: 'Sunlit oak architectural desk with a geometric diagram notebook, deep green ceramic cup, and silver laptop',
    caption: 'Studio Workspace · Plain-text operating rules, clean boundaries, and calm daily systems.',
  },
  workflow: {
    src: '/images/workflow-flatlay.jpg',
    alt: 'Overhead flat-lay of four sequential diagram cards linked by brass pins beside a steel ruler on travertine stone',
    caption: 'Four-Stage Workflow Sequence · Intake context, right-sized routing, deterministic checks, and human sign-off.',
  },
  seminar: {
    src: '/images/seminar-room.jpg',
    alt: 'Sunlit timber and glass workshop room with linen notebooks arranged along a long wooden table',
    caption: 'Live Team Workshops · Hands-on workflow labs built around real Monday-morning bottlenecks.',
  },
  hardware: {
    src: '/images/sovereign-hardware.jpg',
    alt: 'Two minimalist brushed aluminum desktop compute nodes on warm travertine stone in natural daylight',
    caption: 'Private Compute & Smart Routing · Matching model size, memory bandwidth, and data boundaries.',
  },
  contracts: {
    src: '/images/paper-contracts-ocr.jpg',
    alt: 'Overhead architectural flat-lay of grid sheets, archival folders, brass optical loupe, and matte black pen on travertine stone',
    caption: 'Document & Governance Pipelines · Structured extraction, source spans, and auditable policy rules.',
  },
  ledger: {
    src: '/images/ledger-cost-control.jpg',
    alt: 'Minimalist matte black calculator, silver drafting pen, and clean graph cards on sunlit white oak',
    caption: 'Unit Economics & Cost Controls · Measuring cost per verified completed task before scaling.',
  },
  security: {
    src: '/images/security-vault-keys.jpg',
    alt: 'Machined solid brass security token and brushed aluminum key fob resting on dark slate and architectural vellum',
    caption: 'Scoped Credentials & Trust · Keeping tokens, OAuth scopes, and outbound permissions outside raw prompts.',
  },
  inbox: {
    src: '/images/calm-inbox-morning.jpg',
    alt: 'Sunlit white-oak morning desk corner with an emerald espresso cup, linen cards in a walnut tray, and a silver laptop',
    caption: 'Draft-First Operations · Staging research briefs and replies for a calm 60-second human review.',
  },
  blueprint: {
    src: '/images/blueprint-state-grid.jpg',
    alt: 'Architectural drafting table with geometric circle-and-line drawings, steel compass, and forest-green pencil',
    caption: 'Deterministic State Machines · Explicit checkpoints, sandboxes, and verification gates.',
  },
  boardroom: {
    src: '/images/executive-board-table.jpg',
    alt: 'Quiet sunlit white-oak conference table with charcoal linen notebooks, glass carafe, and timber slats',
    caption: 'Executive Build-vs-Buy Strategy · Owning core workflows inside your own accounts without vendor lock-in.',
  },
  terminal: {
    src: '/images/engineering-terminal-desk.jpg',
    alt: 'Minimalist aluminum mechanical keyboard on charcoal wool felt beside an open dotted notebook in soft daylight',
    caption: 'Engineering Harnesses · Versioned skills, isolated worktrees, and automated test gates.',
  },
  network: {
    src: '/images/network-rack-node.jpg',
    alt: 'Braided white and forest-green patch cables connected to a brushed aluminum compute module on a travertine shelf',
    caption: 'Zero-Port Private Networking · Connecting open-weight workhorses and cloud planners safely.',
  },
}

const POST_PLATE_MAP: Record<string, PlateKey> = {
  // Top flagship & strategy posts staggered across distinct plates so consecutive cards never repeat
  'ai-vendor-data-liability-and-seat-compression': 'contracts',
  'why-team-ai-trainings-fail-and-what-sticks': 'seminar',
  'which-ai-to-use-right-now': 'desk',
  'vertical-ai-vs-bespoke-api-harnesses': 'boardroom',
  'forward-deployed-ai-engineering': 'blueprint',
  'ai-back-office': 'workflow',
  'ai-chief-of-staff': 'inbox',
  'hire-ai-agency-vs-in-house': 'boardroom',
  'easy-ai-brand-and-workflow-setup': 'desk',
  'agent-ready-tasks': 'workflow',
  'automated-competitive-intelligence': 'contracts',
  'cold-email-agent': 'inbox',
  'the-zero-inbox-agent': 'inbox',
  'solo-founder-1m-arr': 'ledger',
  'the-hitl-standard': 'security',
  'token-budgeting-for-startups': 'ledger',
  'vibe-coding-for-founders': 'terminal',
  'death-of-the-junior-dev': 'seminar',
  'eu-ai-act-deadline': 'contracts',
  'document-ocr-for-agents': 'contracts',
  'instinct-ai-vs-tab-review': 'security',

  // Models, hardware & Tailscale posts
  'mac-studio-512gb-vs-dgx-spark': 'hardware',
  'gemini-4-neon-vs-deepseek-v4': 'network',
  'autonomous-ai-rig-tailscale-guide': 'network',
  'cost-quality-pareto-coding-agents': 'ledger',
  'local-vs-cloud-inference': 'hardware',
  'mixing-and-matching-open-weight-models': 'workflow',
  'three-ways-to-run-open-weight-models': 'network',

  // Systems architecture & engineering posts
  'loop-engineering': 'blueprint',
  'multi-agent-orchestration-frontier': 'blueprint',
  'mcp-server-audit-2026': 'security',
  'eval-harness-catches-regressions': 'blueprint',
  'coding-agent-infrastructure': 'terminal',
  'long-term-memory-for-agents': 'desk',
  'mcp-101': 'terminal',
  'the-4-legged-identity': 'security',
  'why-every-agent-needs-a-simulation-sandbox': 'terminal',
}

export function getPlateForPost(slug: string, track?: BlogTrack): EditorialPlateSpec {
  const mappedKey = POST_PLATE_MAP[slug]
  if (mappedKey) return EDITORIAL_PLATES[mappedKey]

  if (track === 'models-rigs') return EDITORIAL_PLATES.hardware
  if (track === 'small-business') return EDITORIAL_PLATES.workflow
  return EDITORIAL_PLATES.blueprint
}

export function EditorialPlate({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/8]',
  priority = false,
}: {
  src: string
  alt: string
  caption?: string
  aspectClass?: string
  priority?: boolean
}) {
  return (
    <figure className="m-0 overflow-hidden rounded-md border border-border bg-bg">
      <div className={`w-full overflow-hidden bg-surface-elevated ${aspectClass}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>
      {caption && (
        <figcaption className="px-4 py-2.5 border-t border-border font-mono text-[11px] text-muted leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
