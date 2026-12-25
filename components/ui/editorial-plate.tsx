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
    src: '/images/charts/which-ai-model-map.png',
    alt: 'Three clear model lanes covering fast daily work, deep planning, and private local open weights',
    caption: 'Three clear model lanes cover almost every real team workflow without overlapping subscriptions.',
  },
  workflow: {
    src: '/images/workflow-flatlay.jpg',
    alt: 'Overhead flat-lay of four sequential diagram cards linked by brass pins beside a steel ruler on travertine stone',
    caption: 'Four-Stage Workflow Sequence · Intake context, right-sized routing, deterministic checks, and human sign-off.',
  },
  seminar: {
    src: '/images/charts/team-workshop-retention.png',
    alt: 'Comparison table showing why slide-deck AI trainings fade by Friday while live workflow labs stick on Monday',
    caption: 'Slide-deck AI workshops fade by Friday; live workflow labs built on real weekly chores stick on Monday.',
  },
  hardware: {
    src: '/images/sovereign-hardware.jpg',
    alt: 'Two minimalist brushed aluminum desktop compute nodes on warm travertine stone in natural daylight',
    caption: 'Private Compute & Smart Routing · Matching model size, memory bandwidth, and data boundaries.',
  },
  contracts: {
    src: '/images/charts/buy-vs-build-decision-grid.png',
    alt: 'Decision grid comparing buying specialist software, configuring shared workspaces, and building lean custom flows',
    caption: 'Buy specialist tools where data or compliance creates a real moat, and avoid paying per seat for thin wrappers.',
  },
  ledger: {
    src: '/images/ledger-cost-control.jpg',
    alt: 'Minimalist matte black calculator, silver drafting pen, and clean graph cards on sunlit white oak',
    caption: 'Workflow Readiness · Scoring recurring operational bottlenecks before writing automation code.',
  },
  security: {
    src: '/images/charts/hitl-draft-gate.png',
    alt: 'Automate reversible prep while gating external sends, payments, and live state edits behind a 10-second human approval',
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
    src: '/images/charts/junior-hiring-gap-stanford.png',
    alt: 'Stanford ADP payroll data showing a 19 percent hiring gap for ages 22 to 25 in AI-substitution roles plus three ways teams protect mentorship',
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
    src: '/images/charts/eu-ai-act-timeline-2026.png',
    alt: 'Updated EU AI Act enforcement timeline after the 2026 Digital Omnibus showing live Article 50 rules and December 2027 Annex III dates',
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
    src: '/images/charts/local-vs-cloud-breakeven.png',
    alt: '36-month cost comparison showing cloud subscriptions beat local hardware for normal use while local rigs pay back above 150 dollars a month',
    caption: 'Cloud subscriptions beat buying hardware for most daily work; local workstations pay back past heavy batch spend or strict privacy.',
  },
  confSf: {
    src: '/images/charts/sf-conf-context-rot.png',
    alt: 'Chroma context rot accuracy curve alongside AWS Cedar, Andrew Ng Context Hub, and Docker sandbox takeaways from AI Dev SF',
    caption: 'AI Dev SF takeaways: long prompts degrade early, defect rates beat best demos, and sandboxes act as blast walls.',
  },
  confNyc: {
    src: '/images/charts/nyc-conf-waterline.png',
    alt: 'Production reliability diagram from AI Agent Conference NYC separating demo prompts from review, permissions, workflows, and adoption',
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
    src: '/images/charts/mcp-three-primitives.png',
    alt: 'Architecture diagram of Model Context Protocol showing Tools, Resources, and Prompts connecting AI hosts to official workspace systems',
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
    src: '/images/charts/four-legged-agent-identity.png',
    alt: 'Four-actor delegated login chain showing Human User, AI Agent Runtime, Tool Connector, and Company Data compared against shared admin API keys',
    caption: 'Scoped four-actor delegation replaces shared admin keys so every action inherits the caller permissions and expires in minutes.',
  },
  zeroInboxTrays: {
    src: '/images/charts/inbox-draft-first-triage.png',
    alt: 'Draft-first inbox triage flow sorting incoming mail into four categories and staging replies behind a 10-minute review queue',
    caption: 'Sort mail into four deterministic categories and stage replies in Drafts with zero auto-send permission.',
  },
  openWeightTiers: {
    src: '/images/open-weight-hosting.jpg',
    alt: 'Graduated aluminum compute hardware arranged cleanly in order on honed limestone in natural studio light',
    caption: 'Open-Weight Hosting Tiers · Comparing serverless endpoints, dedicated VPC GPUs, and local unified memory.',
  },
  tokenBudgetDial: {
    src: '/images/charts/token-budget-circuit-breaker.png',
    alt: 'Three code guards stopping overnight webhook retry token spikes at $0.50 max',
    caption: 'Hard per-run dollar caps, prompt caching, and right-sized routing stop surprise overnight bills.',
  },
  founderScaleModel: {
    src: '/images/charts/vibe-coding-monday-cliff.png',
    alt: 'Five production security locks required after a weekend AI-coded prototype before real customers log in',
    caption: 'Lock database rules, server-side keys, auth, smoke tests, and a short security review before opening a prototype to users.',
  },
  sandboxCube: {
    src: '/images/charts/simulation-rehearsal-loop.png',
    alt: 'Three pre-launch rehearsal gates: read-only shadow mode, a 15-case worst-day test pack, and hard-coded deterministic caps',
    caption: 'Shadow mode, a 15-case worst-day test pack, and deterministic code caps prevent public AI failures.',
  },
  mcpPlugs: {
    src: '/images/charts/sap-n8n-mcp-shift.png',
    alt: 'MCP replaces M x N paid middleware connectors with one open protocol standard',
    caption: 'MCP turns custom integrations into one open standard so private workflows run inside your VPC.',
  },
  bouncerRedirect: {
    src: '/images/charts/private-ai-prompt-injection.png',
    alt: 'Separating read-only PDF parsing from external write tools blocks indirect prompt injection',
    caption: 'Isolating untrusted reads from external write tools stops hidden PDF instructions from firing.',
  },
  b2aShopping: {
    src: '/images/charts/b2a-shopping-drivers.png',
    alt: 'a16z B2A benchmark showing 43% price, 30% reviews, 26% specs, and under 1% brand recognition',
    caption: 'Across 11,307 live agent runs, price and reviews drove purchases while brand recognition stayed under 1%.',
  },
  agentCard: {
    src: '/images/charts/agent-card-scoped-token.png',
    alt: 'Four-step single-use agent payment flow capping spend and merchant scope outside the model',
    caption: 'Scoped single-use payment tokens enforce hard dollar caps and merchant locks outside the model.',
  },
  agentBreaches: {
    src: '/images/charts/agent-security-breaches-trifecta.png',
    alt: 'Three conditions behind four real AI agent breaches: private data, untrusted input, and an outbound write tool in one session',
    caption: 'When one agent holds private data, untrusted input, and a write tool at once, prompts cannot stop a leak.',
  },
  insideTheRig: {
    src: '/images/charts/inside-the-rig-production-setups.png',
    alt: 'Comparison of Stripe Minions, Ramp Inspect, and OpenClaw parallel coding agents showing shared production guardrails',
    caption: 'Stripe, Ramp, and OpenClaw run on wildly different budgets, yet rely on the exact same four production guardrails.',
  },
  eim1Wedding: {
    src: '/images/charts/eim1-three-setup-mistakes.png',
    alt: 'Three boring setup mistakes behind OpenAI EIM1 agent drift: leaky sandbox, open group chat, and no stop gate',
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
  return Boolean(plate?.src?.startsWith('/images/charts/'))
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
  aspectClass = 'aspect-[8/5]',
  priority = false,
}: {
  src: string
  alt: string
  caption?: string
  aspectClass?: string
  priority?: boolean
}) {
  const isChart = src.startsWith('/images/charts/')
  return (
    <figure className="m-0 overflow-hidden rounded-md border border-border bg-[#FAFAF8]">
      <div className={`w-full overflow-hidden bg-[#FAFAF8] ${aspectClass}`}>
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
