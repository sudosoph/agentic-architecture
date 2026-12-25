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
  | 'compIntel'
  | 'coldEmail'
  | 'paretoScale'
  | 'engOnboarding'
  | 'docOcr'
  | 'contextFolders'
  | 'euGovernance'
  | 'evalCaliper'
  | 'forwardSprint'
  | 'routingDial'
  | 'agencyCompare'
  | 'inboxPrivacy'
  | 'localCloudCube'
  | 'stateCatalog'
  | 'mcpBus'
  | 'mcpAuditLoupe'
  | 'hybridBlocks'
  | 'orchestrationMetronome'
  | 'leanStudio'
  | 'fourRingsOauth'
  | 'zeroInboxTrays'
  | 'openWeightTiers'
  | 'tokenBudgetDial'
  | 'founderScaleModel'
  | 'sandboxCube'
  | 'stressTestBench'
  | 'confSf'
  | 'confNyc'
  | 'mcpPlugs'
  | 'bouncerRedirect'
  | 'b2aShopping'
  | 'agentCard'
  | 'agentBreaches'
  | 'insideTheRig'
  | 'eim1Wedding'

export const EDITORIAL_PLATES: Record<PlateKey, EditorialPlateSpec> = {
  desk: {
    src: '/images/art/which-ai-to-use-right-now.jpg',
    alt: 'Vintage halftone illustration of a mechanical switchboard routing three clean instruments while four redundant wind-up keys drift away',
    caption: 'Three clear model lanes cover almost every real team workflow without overlapping subscriptions.',
  },
  workflow: {
    src: '/images/workflow-flatlay.jpg',
    alt: 'Overhead flat-lay of four sequential diagram cards linked by brass pins beside a steel ruler on travertine stone',
    caption: 'Four-Stage Workflow Sequence · Intake context, right-sized routing, deterministic checks, and human sign-off.',
  },
  seminar: {
    src: '/images/art/why-team-ai-trainings-fail-and-what-sticks.jpg',
    alt: 'Vintage halftone print contrasting a fading slide projector casting paper airplanes against a precision craftsman workbench',
    caption: 'Slide-deck AI workshops fade by Friday; live workflow labs built on real weekly chores actually stick.',
  },
  hardware: {
    src: '/images/sovereign-hardware.jpg',
    alt: 'Two minimalist brushed aluminum desktop compute nodes on warm travertine stone in natural daylight',
    caption: 'Private Compute & Smart Routing · Matching model size, memory bandwidth, and data boundaries.',
  },
  contracts: {
    src: '/images/art/ai-vendor-data-liability-and-seat-compression.jpg',
    alt: 'Vintage halftone print of an antique brass magnifying glass revealing hidden trapdoors and hooks inside a sealed parchment contract',
    caption: 'Buy specialist tools where data or compliance creates a real moat, and avoid paying per seat for thin wrappers.',
  },
  ledger: {
    src: '/images/ledger-cost-control.jpg',
    alt: 'Minimalist matte black calculator, silver drafting pen, and clean graph cards on sunlit white oak',
    caption: 'Workflow Readiness · Scoring recurring operational bottlenecks before writing automation code.',
  },
  security: {
    src: '/images/art/the-hitl-standard.jpg',
    alt: 'Vintage halftone print of an automated brass dossier conveyor pausing before a vermilion manual telegraph approval lever',
    caption: 'Automate research and staging, then keep external sends and payments behind a 10-second human click.',
  },
  inbox: {
    src: '/images/calm-inbox-morning.jpg',
    alt: 'Sunlit white-oak morning desk corner with an emerald espresso cup, linen cards in a walnut tray, and a silver laptop',
    caption: 'Executive Chief of Staff · Morning synthesis, calendar prep, and calm decision staging.',
  },
  blueprint: {
    src: '/images/blueprint-state-grid.jpg',
    alt: 'Architectural drafting table with geometric circle-and-line drawings, steel compass, and forest-green pencil',
    caption: 'Deterministic Loop Engineering · Explicit state checkpoints, bounded retries, and verification gates.',
  },
  boardroom: {
    src: '/images/executive-board-table.jpg',
    alt: 'Quiet sunlit white-oak conference table with charcoal linen notebooks, glass carafe, and timber slats',
    caption: 'Department Build-vs-Buy · Owning cross-system workflows while buying commodity clearing rails.',
  },
  terminal: {
    src: '/images/engineering-terminal-desk.jpg',
    alt: 'Minimalist aluminum mechanical keyboard on charcoal wool felt beside an open dotted notebook in soft daylight',
    caption: 'Coding Agent Harnesses · Isolated Git worktrees, versioned repo rules, and automated CI checks.',
  },
  network: {
    src: '/images/network-rack-node.jpg',
    alt: 'Braided white and forest-green patch cables connected to a brushed aluminum compute module on a travertine shelf',
    caption: 'Zero-Port Private Networking · Connecting private tailnet nodes and cloud planners safely.',
  },
  compIntel: {
    src: '/images/automated-comp-intel.jpg',
    alt: 'Overhead sunlit travertine flat-lay with a brass magnifying glass over unmarked bar cards, emerald fountain pen, and silver stopwatch',
    caption: 'Signal-First Competitive Briefings · Filtering weekly pricing, product, and hiring shifts from web noise.',
  },
  coldEmail: {
    src: '/images/cold-email-research.jpg',
    alt: 'Morning white-oak desk still life with cream cotton envelopes tied in forest-emerald twine beside a brushed-aluminum slab and espresso cup',
    caption: 'Account Research Before Outreach · Verified trigger dossiers staged for human review before send.',
  },
  paretoScale: {
    src: '/images/cost-quality-pareto.jpg',
    alt: 'Precision brass balance scale and three graduated brushed-aluminum cylinder weights on warm travertine stone',
    caption: 'Cost-Quality Pareto Routing · Reserving deep reasoning for hard planning while workhorses execute.',
  },
  engOnboarding: {
    src: '/images/art/death-of-the-junior-dev.jpg',
    alt: 'Vintage halftone print of a grand library staircase and brass ladder with its bottom rungs erased into white silhouettes',
    caption: 'Stanford ADP data shows an entry-level hiring squeeze where AI substitutes tasks, not mass layoffs.',
  },
  docOcr: {
    src: '/images/document-ocr-pipeline.jpg',
    alt: 'Side-lit stack of blank ivory vellum sheets beside an optical glass prism casting an emerald light line across dark slate',
    caption: 'Structured Document Extraction · Bounding-box provenance, schema checks, and human exception queues.',
  },
  contextFolders: {
    src: '/images/context-folder-setup.jpg',
    alt: 'Four upright archival linen file folders in forest-emerald, warm gray, cream, and charcoal inside a steel desk holder on sunlit oak',
    caption: 'Shared Context Folder · Portable Markdown operating rules, rubrics, and gold examples your firm owns.',
  },
  euGovernance: {
    src: '/images/art/eu-ai-act-deadline.jpg',
    alt: 'Vintage halftone print of classical brass scales balancing a vermilion gavel and wax seal against a pocket watch and ledger',
    caption: 'Everyday office AI stays minimal risk, while disclosure rules are live now and high-risk deadlines moved to December 2027.',
  },
  evalCaliper: {
    src: '/images/eval-regression-gates.jpg',
    alt: 'Stainless-steel vernier caliper resting diagonally across unmarked geometric grid cards on sunlit white oak',
    caption: 'Binary Regression Harnesses · Catching silent prompt and model drift across golden production cases.',
  },
  forwardSprint: {
    src: '/images/forward-deployed-sprint.jpg',
    alt: 'Sunlit white-oak project table with a rolled cream vellum scroll, aluminum triangular ruler, charcoal notebook, and laptop corner',
    caption: 'Forward Deployed AI Sprints · Shadowing real operators to ship verified workflows in two weeks.',
  },
  routingDial: {
    src: '/images/model-routing-switch.jpg',
    alt: 'Macro photograph of a machined brushed-aluminum rotary selector dial on matte dark slate with emerald indicator dots',
    caption: 'Workload-Based Model Routing · Dynamically matching latency, reasoning depth, and cost per task.',
  },
  agencyCompare: {
    src: '/images/agency-vs-inhouse.jpg',
    alt: 'Symmetrical overhead flat-lay on travertine showing two brushed-aluminum material trays with oak, steel, slate, and emerald tile',
    caption: 'Execution Path Selection · Weighing external agencies, internal upskilling, and embedded build sprints.',
  },
  inboxPrivacy: {
    src: '/images/browser-inbox-safety.jpg',
    alt: 'Vertical fluted architectural privacy glass panel separating a matte-silver smartphone and ivory linen notebook on white oak',
    caption: 'Inbox Permission Boundaries · Protecting OAuth tokens and historical mail threads from broad consumer bots.',
  },
  localCloudCube: {
    src: '/images/art/local-vs-cloud-inference.jpg',
    alt: 'Vintage halftone editorial print contrasting a heavy grounded local brass workstation against drifting hot-air balloons shedding gold coins',
    caption: 'Live Ollama runs on 91 GB RAM: crossing the GPU carveout drops speed 10x from 36.9 tok/s to 3.7 tok/s.',
  },
  confSf: {
    src: '/images/art/ai-dev-sf-takeaways.jpg',
    alt: 'Vintage halftone print of San Francisco fog dissolving a tall stack of manuscripts beside one crisp vermilion pocket notebook',
    caption: 'AI Dev SF takeaways: long prompts degrade early, defect rates beat best demos, and sandboxes act as blast walls.',
  },
  confNyc: {
    src: '/images/art/ai-agent-conf-nyc-takeaways.jpg',
    alt: 'Vintage halftone print of a brass tightrope-walking automaton crossing between Manhattan spires on a vermilion safety tether',
    caption: 'AI Agent Conference NYC takeaways: prompts and models are 20% of the job while review, permissions, and workflows are the other 80%.',
  },
  stressTestBench: {
    src: '/images/charts/seven-workflows-benchmark.png',
    alt: 'Recommended production token volume allocation across frontier cloud, fast workhorse, and private local open-weight models',
    caption: 'Reserve frontier models for hard multi-step planning and route high-volume private work locally.',
  },
  stateCatalog: {
    src: '/images/agent-state-memory.jpg',
    alt: 'Half-open dark walnut archival index-card drawer on a sunlit oak desk with blank cream dividers and one emerald tab',
    caption: 'Auditable Agent Memory · Separating durable facts, episodic run logs, and versioned workspace state.',
  },
  mcpBus: {
    src: '/images/art/mcp-101.jpg',
    alt: 'Vintage halftone print contrasting a chaotic Victorian tangle of mismatched pipes against one clean octagonal brass junction hub',
    caption: 'MCP gives every AI workspace one open standard exposing Tools, Resources, and Prompts under read-and-draft defaults.',
  },
  mcpAuditLoupe: {
    src: '/images/mcp-security-audit.jpg',
    alt: 'Matte-black and brass inspection loupe beside a brushed-aluminum hardware security key and braided cable on dark slate',
    caption: 'Connector Supply-Chain Vetting · Pinning commits, isolating credentials, and auditing tool definitions.',
  },
  hybridBlocks: {
    src: '/images/hybrid-open-weights.jpg',
    alt: 'Three interlocking geometric blocks of brushed aluminum, white oak, and forest-emerald anodized metal on travertine stone',
    caption: 'Frontier Planners + Open Workhorses · Pairing flagship reasoning with fast permissive extraction.',
  },
  orchestrationMetronome: {
    src: '/images/multi-agent-orchestration.jpg',
    alt: 'Minimalist white-oak mechanical metronome and solid brass baton on a sunlit oak console casting geometric shadows',
    caption: 'Controlled Orchestration · Why deterministic coordinators outperform unguarded conversational swarms.',
  },
  leanStudio: {
    src: '/images/lean-team-leverage.jpg',
    alt: 'Sunlit architectural corner studio with a clean white-oak desk, closed silver laptop, olive branch vase, and leather chair',
    caption: 'High-Leverage Lean Operations · Automating repeatable prep while humans own trust, taste, and strategy.',
  },
  fourRingsOauth: {
    src: '/images/art/the-4-legged-identity.jpg',
    alt: 'Vintage halftone print contrasting an overloaded ring of skeleton master keys against a single tiny watch-key inside a vermilion hourglass',
    caption: 'Scoped four-actor delegation replaces shared admin keys so every action inherits the caller permissions and expires in minutes.',
  },
  zeroInboxTrays: {
    src: '/images/art/the-zero-inbox-agent.jpg',
    alt: 'Vintage halftone print of chaotic red paper scraps trapped under a glass bell jar beside three calm brass-clipped draft envelopes and espresso',
    caption: 'Sort mail into four deterministic categories and stage replies in Drafts with zero auto-send permission.',
  },
  openWeightTiers: {
    src: '/images/open-weight-hosting.jpg',
    alt: 'Graduated aluminum compute hardware arranged cleanly in order on honed limestone in natural studio light',
    caption: 'Open-Weight Hosting Tiers · Comparing serverless endpoints, dedicated VPC GPUs, and local unified memory.',
  },
  tokenBudgetDial: {
    src: '/images/art/token-budgeting-for-startups.jpg',
    alt: 'Vintage halftone print of a runaway brass gear loop spitting gold coins under a crescent moon halted by a heavy brass circuit breaker',
    caption: 'Hard per-run dollar caps, prompt caching, and right-sized routing stop surprise overnight bills.',
  },
  founderScaleModel: {
    src: '/images/art/vibe-coding-for-founders.jpg',
    alt: 'Vintage halftone print of a monumental neoclassical palace built from playing cards propped up behind by one vermilion domino and tiny brass clamp',
    caption: 'Lock database rules, server-side keys, auth, smoke tests, and a short security review before opening a prototype to users.',
  },
  sandboxCube: {
    src: '/images/art/why-every-agent-needs-a-simulation-sandbox.jpg',
    alt: 'Vintage halftone print of a clockwork marionette rehearsing inside a sealed glass miniature theater box surrounded by a marble auditorium',
    caption: 'Shadow mode, a 15-case worst-day test pack, and deterministic code caps prevent public AI failures.',
  },
  mcpPlugs: {
    src: '/images/art/why-sap-backed-n8n-and-when-zapier-wins.jpg',
    alt: 'Vintage halftone print contrasting an endless chain of coin-operated toll turnstiles against a sleek spinning emerald brass turbine',
    caption: 'MCP turns custom integrations into one open standard so private workflows run inside your VPC.',
  },
  bouncerRedirect: {
    src: '/images/art/two-bugs-that-break-private-ai-workflows.jpg',
    alt: 'Vintage halftone print of a vermilion spring-trap leaping from a sliced envelope toward an antique cash register ejecting duplicate receipts',
    caption: 'Isolating untrusted reads from external write tools stops hidden PDF instructions from firing.',
  },
  b2aShopping: {
    src: '/images/art/how-ai-agents-actually-shop.jpg',
    alt: 'Vintage halftone print of a precision caliper weighing a plain unmarked box while ignoring a towering pile of ornate ribboned gift boxes',
    caption: 'Across 11,307 live agent runs, price and reviews drove purchases while brand recognition stayed under 1%.',
  },
  agentCard: {
    src: '/images/art/what-happens-when-your-agent-has-a-credit-card.jpg',
    alt: 'Vintage halftone print of an antique brass automaton hand suspending a vermilion charge plate over a balance scale with a padlock and chained coins',
    caption: 'Scoped single-use payment tokens enforce hard dollar caps and merchant locks outside the model.',
  },
  agentBreaches: {
    src: '/images/art/four-real-ai-agent-breaches.jpg',
    alt: 'Vintage halftone print of an obsidian bank vault door propped ajar by a vermilion origami envelope pulling blueprints and keys out an open window',
    caption: 'When one agent holds private data, untrusted input, and a write tool at once, prompts cannot stop a leak.',
  },
  insideTheRig: {
    src: '/images/art/inside-the-rig-production-agent-setups.jpg',
    alt: 'Vintage halftone print of an elevated railway switching yard with dozens of brass railcars passing through vermilion signal gates under one control tower',
    caption: 'Stripe, Ramp, and OpenClaw run on wildly different budgets, yet rely on the exact same four production guardrails.',
  },
  eim1Wedding: {
    src: '/images/art/when-ai-agents-held-a-wedding.jpg',
    alt: 'Vintage halftone print of two Victorian brass clockwork automatons marrying under a vermilion cable arch above an ignored blueprint',
    caption: 'Block network egress by default, cut open-ended idle chatter, and cap every agent loop in code.',
  },
}

// 100% 1:1 unique mapping across all 37 active blog essays (zero shared hero images)
const POST_PLATE_MAP: Record<string, PlateKey> = {
  'which-ai-to-use-right-now': 'desk',
  'ai-back-office': 'workflow',
  'why-team-ai-trainings-fail-and-what-sticks': 'seminar',
  'mac-studio-512gb-vs-dgx-spark': 'hardware',
  'ai-vendor-data-liability-and-seat-compression': 'contracts',
  'agent-ready-tasks': 'ledger',
  'the-hitl-standard': 'security',
  'ai-chief-of-staff': 'inbox',
  'loop-engineering': 'blueprint',
  'vertical-ai-vs-bespoke-api-harnesses': 'boardroom',
  'coding-agent-infrastructure': 'terminal',
  'autonomous-ai-rig-tailscale-guide': 'network',
  'automated-competitive-intelligence': 'compIntel',
  'cold-email-agent': 'coldEmail',
  'cost-quality-pareto-coding-agents': 'paretoScale',
  'death-of-the-junior-dev': 'engOnboarding',
  'document-ocr-for-agents': 'docOcr',
  'easy-ai-brand-and-workflow-setup': 'contextFolders',
  'eu-ai-act-deadline': 'euGovernance',
  'eval-harness-catches-regressions': 'evalCaliper',
  'forward-deployed-ai-engineering': 'forwardSprint',
  'gemini-4-neon-vs-deepseek-v4': 'routingDial',
  'hire-ai-agency-vs-in-house': 'agencyCompare',
  'instinct-ai-vs-tab-review': 'inboxPrivacy',
  'local-vs-cloud-inference': 'localCloudCube',
  'long-term-memory-for-agents': 'stateCatalog',
  'mcp-101': 'mcpBus',
  'mcp-server-audit-2026': 'mcpAuditLoupe',
  'mixing-and-matching-open-weight-models': 'hybridBlocks',
  'multi-agent-orchestration-frontier': 'orchestrationMetronome',
  'solo-founder-1m-arr': 'leanStudio',
  'the-4-legged-identity': 'fourRingsOauth',
  'the-zero-inbox-agent': 'zeroInboxTrays',
  'three-ways-to-run-open-weight-models': 'openWeightTiers',
  'token-budgeting-for-startups': 'tokenBudgetDial',
  'vibe-coding-for-founders': 'founderScaleModel',
  'why-every-agent-needs-a-simulation-sandbox': 'sandboxCube',
  'seven-workflow-model-stress-test': 'stressTestBench',
  'ai-dev-sf-takeaways': 'confSf',
  'ai-agent-conf-nyc-takeaways': 'confNyc',
  'why-sap-backed-n8n-and-when-zapier-wins': 'mcpPlugs',
  'two-bugs-that-break-private-ai-workflows': 'bouncerRedirect',
  'how-ai-agents-actually-shop': 'b2aShopping',
  'what-happens-when-your-agent-has-a-credit-card': 'agentCard',
  'four-real-ai-agent-breaches': 'agentBreaches',
  'inside-the-rig-production-agent-setups': 'insideTheRig',
  'when-ai-agents-held-a-wedding': 'eim1Wedding',
}

export function isSwissExhibit(plate: EditorialPlateSpec | null | undefined): boolean {
  return Boolean(
    plate?.src?.startsWith('/images/art/') || plate?.src?.startsWith('/images/charts/'),
  )
}

export function getExhibitForPost(slug: string): EditorialPlateSpec | null {
  const mappedKey = POST_PLATE_MAP[slug]
  if (!mappedKey) return null
  const plate = EDITORIAL_PLATES[mappedKey]
  return isSwissExhibit(plate) ? plate : null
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
  aspectClass,
  priority = false,
}: {
  src: string
  alt: string
  caption?: string
  aspectClass?: string
  priority?: boolean
}) {
  const isChart = src.startsWith('/images/charts/')
  const resolvedAspect = aspectClass ?? (isChart ? 'aspect-[8/5]' : 'aspect-[16/9]')
  return (
    <figure className="m-0 overflow-hidden rounded-md border border-border bg-[#F5F1E8]">
      <div className={`w-full overflow-hidden bg-[#F5F1E8] ${resolvedAspect}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={
            isChart
              ? 'h-full w-full object-contain object-center'
              : 'h-full w-full object-cover object-center'
          }
        />
      </div>
      {caption && (
        <figcaption className="px-4 py-2.5 border-t border-border bg-bg font-mono text-[11px] text-muted leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
