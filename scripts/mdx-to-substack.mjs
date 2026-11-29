// Converts content/blog/<slug>.mdx playbooks (and cornerstone pages) into:
// 1. Substack ProseMirror `body_json` (`draft_title`, `draft_subtitle`, `cover_image`, `draft_body`)
//    with top studio plate, 30-Second Briefing, SVG diagram callout, GFM table formatting, and 4-door footer.
// 2. High-engagement Substack Notes drafts.
//
// Usage:
//   node scripts/mdx-to-substack.mjs <slug>
//   node scripts/mdx-to-substack.mjs --bundle <outFile> <slug1> <slug2> ...

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const BLOG_DIR = path.join(ROOT, 'content', 'blog')
const SITE_URL = 'https://agenticarchitect.ai'
const SUBSTACK_URL = 'https://agenticarchitectai.substack.com'

const EDITORIAL_PLATES = {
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
    caption: 'Vendor Data Governance · Contractual retention rules, source spans, and auditable policy tiers.',
  },
  ledger: {
    src: '/images/ledger-cost-control.jpg',
    alt: 'Minimalist matte black calculator, silver drafting pen, and clean graph cards on sunlit white oak',
    caption: '20/80 Task Readiness · Scoring recurring operational bottlenecks before writing automation code.',
  },
  security: {
    src: '/images/security-vault-keys.jpg',
    alt: 'Machined solid brass security token and brushed aluminum key fob resting on dark slate and architectural vellum',
    caption: 'Human-in-the-Loop Gates · Holding external actions behind reversible ten-second human verification.',
  },
  inbox: {
    src: '/images/calm-inbox-morning.jpg',
    alt: 'Sunlit white-oak morning desk corner with an emerald espresso cup, linen cards in a walnut tray, and a silver laptop',
    caption: 'Executive Chief of Staff · Morning synthesis, calendar prep, and calm decision staging.',
  },
  blueprint: {
    src: '/images/blueprint-state-grid.jpg',
    alt: 'Architectural drafting table with geometric circle-and-line drawings, steel compass, and forest-green pencil',
    caption: 'Deterministic State Machines · Explicit checkpoints, sandboxes, and verification gates.',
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
    src: '/images/engineering-onboarding.jpg',
    alt: 'Two sleek closed silver laptops facing each other on sunlit white oak with charcoal linen notebooks and emerald ceramic cups',
    caption: 'Modern Engineering Mentorship · Shifting onboarding from boilerplate syntax to architecture and eval rigor.',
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
    src: '/images/eu-privacy-governance.jpg',
    alt: 'Minimalist honed limestone still life with a dark charcoal clothbound ledger, brass seal stamp, and cream portfolio folder',
    caption: 'Regulatory & Privacy Readiness · Practical risk classification, provenance logs, and vendor data controls.',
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
    caption: 'Three-Tier Model Routing · Dynamically matching latency, reasoning depth, and cost per task.',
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
    src: '/images/local-cloud-breakeven.jpg',
    alt: 'Compact brushed-aluminum desktop workstation cube on a sunlit white-oak credenza beside a window overlooking crisp sky',
    caption: 'Inference Break-Even Economics · Knowing exactly when sustained token volume justifies dedicated hardware.',
  },
  stateCatalog: {
    src: '/images/agent-state-memory.jpg',
    alt: 'Half-open dark walnut archival index-card drawer on a sunlit oak desk with blank cream dividers and one emerald tab',
    caption: 'Auditable Agent Memory · Separating durable facts, episodic run logs, and versioned workspace state.',
  },
  mcpBus: {
    src: '/images/mcp-connector-bus.jpg',
    alt: 'Two ivory and one forest-green braided USB-C cables plugged neatly into a milled anodized aluminum hub on dark wool felt',
    caption: 'Model Context Protocol In Production · Standardized tool schemas, narrow scopes, and clean error boundaries.',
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
    src: '/images/four-legged-oauth.jpg',
    alt: 'Four interlocking precision-machined brass and brushed-steel rings arranged on dark slate and cream vellum',
    caption: 'Four-Actor Agent Identity · Scoped delegation across user, client app, agent runtime, and resource API.',
  },
  zeroInboxTrays: {
    src: '/images/zero-inbox-buckets.jpg',
    alt: 'Four walnut and matte-aluminum desk sorting trays aligned on sunlit white oak, three clear and one holding two cream cards',
    caption: 'Four-Bucket Draft-First Triage · Turning inbox overload into a ten-minute morning approval queue.',
  },
  openWeightTiers: {
    src: '/images/open-weight-hosting.jpg',
    alt: 'Graduated aluminum compute hardware arranged cleanly in order on honed limestone in natural studio light',
    caption: 'Open-Weight Hosting Tiers · Comparing serverless endpoints, dedicated VPC GPUs, and local unified memory.',
  },
  tokenBudgetDial: {
    src: '/images/token-budget-controls.jpg',
    alt: 'Minimalist matte-black and brass unnumbered rotary instrument beside a blank cream grid card and silver pen on white oak',
    caption: 'Hard Token Circuit Breakers · Preventing runaway retry loops with per-run ceilings and prompt caching.',
  },
  founderScaleModel: {
    src: '/images/founder-prototype-studio.jpg',
    alt: 'White architectural foam-core scale building model and steel set-square beside a closed silver laptop on sunlit oak',
    caption: 'Safe Founder Prototyping · Validating workflows fast while enforcing schema, auth, and billing guardrails.',
  },
  sandboxCube: {
    src: '/images/simulation-sandbox.jpg',
    alt: 'Clear acrylic museum cube protecting a minimalist white-oak, brass, and forest-emerald geometric structure on travertine',
    caption: 'Pre-Production Simulation Sandboxes · Stress-testing tool calls against synthetic fixtures before live rollout.',
  },
}

const POST_PLATE_MAP = {
  'which-ai-to-use-right-now': 'desk',
  'ai-back-office': 'workflow',
  'why-team-ai-trainings-fail-and-what-sticks': 'seminar',
  'mac-studio-512gb-vs-dgx-spark': 'hardware',
  'ai-vendor-data-liability-and-seat-compression': 'contracts',
  'agent-ready-tasks': 'ledger',
  'the-hitl-standard': 'security',
  'ai-chief-of-staff': 'inbox',
  'loop-engineering': 'blueprint',
  'what-is-an-agentic-architect': 'blueprint',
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
}

function getEditorialPlate(slug, track, plateKeyOverride) {
  if (plateKeyOverride && EDITORIAL_PLATES[plateKeyOverride]) {
    return EDITORIAL_PLATES[plateKeyOverride]
  }
  const mapped = POST_PLATE_MAP[slug]
  if (mapped && EDITORIAL_PLATES[mapped]) {
    return EDITORIAL_PLATES[mapped]
  }
  if (track === 'models-rigs') return EDITORIAL_PLATES.hardware
  if (track === 'small-business') return EDITORIAL_PLATES.workflow
  return EDITORIAL_PLATES.blueprint
}

function unquoteYamlString(s) {
  return String(s || '')
    .trim()
    .replace(/^"(.*)"$/, '$1')
    .replace(/^'(.*)'$/, '$1')
    .replace(/\\"/g, '"')
}

export function parseMdxFile(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { frontmatter: {}, content: raw }
  const [, yaml, content] = match
  const frontmatter = {}
  let currentArrayKey = null

  for (const rawLine of yaml.split(/\r?\n/)) {
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const listMatch = rawLine.match(/^\s+-\s+(.*)$/)
    if (listMatch && currentArrayKey) {
      frontmatter[currentArrayKey].push(unquoteYamlString(listMatch[1]))
      continue
    }

    currentArrayKey = null
    const colon = rawLine.indexOf(':')
    if (colon < 0) continue
    const key = rawLine.slice(0, colon).trim()
    const val = rawLine.slice(colon + 1).trim()
    if (val === '') {
      frontmatter[key] = []
      currentArrayKey = key
    } else if (val.startsWith('[')) {
      frontmatter[key] = val
        .slice(1, val.lastIndexOf(']'))
        .split(',')
        .map(s => unquoteYamlString(s))
        .filter(Boolean)
    } else if (val === 'true') {
      frontmatter[key] = true
    } else if (val === 'false') {
      frontmatter[key] = false
    } else {
      frontmatter[key] = unquoteYamlString(val)
    }
  }
  return { frontmatter, content }
}

function absolutizeHref(href) {
  if (!href) return SITE_URL
  if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
    return href
  }
  if (href.startsWith('/')) {
    return `${SITE_URL}${href}`
  }
  return `${SITE_URL}/${href}`
}

function inlineMdastToProseMirror(children = [], activeMarks = []) {
  const out = []
  for (const node of children) {
    if (node.type === 'text') {
      if (node.value) {
        const item = { type: 'text', text: node.value }
        if (activeMarks.length > 0) item.marks = activeMarks.map(m => ({ ...m }))
        out.push(item)
      }
    } else if (node.type === 'strong') {
      out.push(...inlineMdastToProseMirror(node.children, [...activeMarks, { type: 'strong' }]))
    } else if (node.type === 'emphasis') {
      out.push(...inlineMdastToProseMirror(node.children, [...activeMarks, { type: 'em' }]))
    } else if (node.type === 'inlineCode') {
      const item = {
        type: 'text',
        text: node.value,
        marks: [...activeMarks.map(m => ({ ...m })), { type: 'code' }],
      }
      out.push(item)
    } else if (node.type === 'link') {
      const href = absolutizeHref(node.url)
      out.push(
        ...inlineMdastToProseMirror(node.children, [
          ...activeMarks,
          { type: 'link', attrs: { href, target: '_blank', rel: 'noopener noreferrer nofollow', class: null } },
        ]),
      )
    } else if (node.type === 'break') {
      out.push({ type: 'hard_break' })
    } else if (node.children) {
      out.push(...inlineMdastToProseMirror(node.children, activeMarks))
    }
  }
  return out
}

function plainTextFromMdast(node) {
  if (!node) return ''
  if (node.type === 'text' || node.type === 'inlineCode') return node.value || ''
  if (Array.isArray(node.children)) return node.children.map(plainTextFromMdast).join('')
  return ''
}

function tableToBulletList(tableNode) {
  const rows = tableNode.children || []
  if (rows.length < 2) return null
  const headers = (rows[0].children || []).map(cell => plainTextFromMdast(cell).trim())
  const listItems = []

  for (let r = 1; r < rows.length; r++) {
    const cells = rows[r].children || []
    const leadText = plainTextFromMdast(cells[0]).trim()
    const detailParts = []
    for (let c = 1; c < cells.length; c++) {
      const val = plainTextFromMdast(cells[c]).trim()
      if (!val) continue
      const hdr = headers[c] ? `${headers[c]}: ` : ''
      detailParts.push(`${hdr}${val}`)
    }
    const content = []
    if (leadText) {
      content.push({ type: 'text', text: leadText, marks: [{ type: 'strong' }] })
    }
    if (detailParts.length > 0) {
      content.push({
        type: 'text',
        text: `${leadText ? ' · ' : ''}${detailParts.join(' | ')}`,
      })
    }
    if (content.length > 0) {
      listItems.push({
        type: 'list_item',
        content: [{ type: 'paragraph', content }],
      })
    }
  }

  return listItems.length > 0 ? { type: 'bullet_list', content: listItems } : null
}

function inferImageMimeType(url = '') {
  const clean = String(url).split('?')[0].toLowerCase()
  if (clean.endsWith('.webp')) return 'image/webp'
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg'
  if (clean.endsWith('.gif')) return 'image/gif'
  if (clean.endsWith('.svg')) return 'image/svg+xml'
  return 'image/png'
}

function imageNodeToProseMirror(imgNode, linkHref = null, extraCaption = '') {
  if (!imgNode?.url) return null
  const src = absolutizeHref(imgNode.url)
  const captionText = (extraCaption || imgNode.alt || imgNode.title || '').trim()
  const children = [
    {
      type: 'image2',
      attrs: {
        src,
        fullscreen: false,
        imageSize: 'normal',
        height: 900,
        width: 1600,
        resizeWidth: null,
        bytes: null,
        alt: imgNode.alt || captionText,
        title: imgNode.title || captionText,
        type: inferImageMimeType(src),
        href: linkHref ? absolutizeHref(linkHref) : null,
        belowTheFold: false,
        internalRedirect: null,
      },
    },
  ]
  if (captionText) {
    children.push({
      type: 'caption',
      content: [{ type: 'text', text: captionText }],
    })
  }
  return {
    type: 'captionedImage',
    content: children,
  }
}

function blockMdastToProseMirror(
  nodes = [],
  ctx = { slug: null, canonicalUrl: SITE_URL, tableCounter: { count: 0 } },
) {
  const blocks = []
  for (const node of nodes) {
    if (node.type === 'heading') {
      const level = Math.min(Math.max(node.depth || 2, 1), 4)
      const content = inlineMdastToProseMirror(node.children)
      if (content.length > 0) {
        blocks.push({ type: 'heading', attrs: { level }, content })
      }
    } else if (node.type === 'image') {
      const imgBlock = imageNodeToProseMirror(node)
      if (imgBlock) blocks.push(imgBlock)
    } else if (node.type === 'paragraph') {
      const kids = Array.isArray(node.children) ? node.children : []
      if (kids.length === 1 && kids[0].type === 'image') {
        const imgBlock = imageNodeToProseMirror(kids[0])
        if (imgBlock) blocks.push(imgBlock)
      } else if (
        kids.length === 1 &&
        kids[0].type === 'link' &&
        Array.isArray(kids[0].children) &&
        kids[0].children.length === 1 &&
        kids[0].children[0].type === 'image'
      ) {
        const imgBlock = imageNodeToProseMirror(kids[0].children[0], kids[0].url)
        if (imgBlock) blocks.push(imgBlock)
      } else if (kids.length > 1 && kids[0].type === 'image') {
        const extraCaption = kids.slice(1).map(plainTextFromMdast).join('').trim()
        const imgBlock = imageNodeToProseMirror(kids[0], null, extraCaption)
        if (imgBlock) blocks.push(imgBlock)
      } else {
        const content = inlineMdastToProseMirror(kids)
        if (content.length > 0) {
          blocks.push({ type: 'paragraph', content })
        }
      }
    } else if (node.type === 'blockquote') {
      const inner = blockMdastToProseMirror(node.children, ctx)
      if (inner.length > 0) {
        blocks.push({ type: 'blockquote', content: inner })
      }
    } else if (node.type === 'list') {
      const items = (node.children || [])
        .map(li => {
          const itemBlocks = blockMdastToProseMirror(li.children, ctx)
          return itemBlocks.length > 0 ? { type: 'list_item', content: itemBlocks } : null
        })
        .filter(Boolean)
      if (items.length > 0) {
        blocks.push({
          type: node.ordered ? 'ordered_list' : 'bullet_list',
          ...(node.ordered ? { attrs: { start: node.start || 1, order: node.start || 1 } } : {}),
          content: items,
        })
      }
    } else if (node.type === 'code') {
      blocks.push({
        type: 'code_block',
        attrs: { language: node.lang || null },
        content: node.value ? [{ type: 'text', text: node.value }] : [],
      })
    } else if (node.type === 'thematicBreak') {
      blocks.push({ type: 'horizontal_rule' })
    } else if (node.type === 'table') {
      ctx.tableCounter.count += 1
      const idx = ctx.tableCounter.count
      const tablePngRel = ctx.slug ? `/images/tables/${ctx.slug}-table-${idx}.png` : null
      const hasTablePng =
        tablePngRel && fs.existsSync(path.join(ROOT, 'public', tablePngRel))
      if (hasTablePng) {
        const headers = ((node.children?.[0]?.children) || [])
          .map(c => plainTextFromMdast(c).trim())
          .filter(Boolean)
        const tableCap = `Comparison Matrix (${headers.join(' · ')}) · Interactive filter, CSV export, and calculator at ${ctx.canonicalUrl.replace(/^https?:\/\//, '')}`
        const tableImg = imageNodeToProseMirror(
          { url: `${SITE_URL}${tablePngRel}`, alt: tableCap, title: tableCap },
          ctx.canonicalUrl,
          tableCap,
        )
        if (tableImg) blocks.push(tableImg)
      } else {
        const converted = tableToBulletList(node)
        if (converted) blocks.push(converted)
      }
    }
  }
  return blocks
}

function replaceEditorialSvgFigures(markdown, canonicalUrl, slug = null) {
  const shortUrl = canonicalUrl.replace(/^https?:\/\//, '')
  const hasDiagramPng =
    slug && fs.existsSync(path.join(ROOT, 'public', 'images', 'diagrams', `${slug}.png`))

  return String(markdown || '').replace(
    /<figure[^>]*class="editorial-figure"[^>]*>([\s\S]*?)<\/figure>/gi,
    (_full, inner) => {
      const capMatch = String(inner).match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i)
      const capText = capMatch
        ? capMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
        : 'See interactive state diagram in the reference edition.'
      if (hasDiagramPng) {
        const cleanAlt = `Architectural Diagram: ${capText}`.replace(/[\[\]]/g, '')
        return `\n[![${cleanAlt}](${SITE_URL}/images/diagrams/${slug}.png)](${canonicalUrl})\n`
      }
      return `\n> **Architectural Diagram:** ${capText} *(Inspect interactive schematic at [${shortUrl}](${canonicalUrl}))*\n`
    },
  )
}

function sanitizeSubstackMarkdown(markdown, canonicalUrl = SITE_URL, slug = null) {
  const legacyBrainRe = new RegExp('Brand' + ' Brain', 'gi')
  const legacyVaultRe = new RegExp('Company Context' + ' Vaults?', 'gi')
  const legacyVoiceRe = new RegExp('`?voice\\.md`?', 'gi')
  const legacyIcpRe = new RegExp('`?icp\\.md`?', 'gi')

  return replaceEditorialSvgFigures(markdown, canonicalUrl, slug)
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/\s*\u2014\s*/g, ': ')
    .replace(/\s+--\s+/g, ': ')
    .replace(legacyBrainRe, 'Shared Context Folder')
    .replace(legacyVaultRe, 'Shared Context Folder')
    .replace(legacyVoiceRe, 'company operating rules')
    .replace(legacyIcpRe, 'buyer qualification criteria')
}

function buildBriefingBlocks(briefing = []) {
  const cleanItems = (Array.isArray(briefing) ? briefing : [])
    .map(b => String(b || '').trim())
    .filter(Boolean)
  if (cleanItems.length === 0) return []
  return [
    {
      type: 'heading',
      attrs: { level: 3 },
      content: [{ type: 'text', text: '30-Second Briefing' }],
    },
    {
      type: 'bullet_list',
      content: cleanItems.map(item => ({
        type: 'list_item',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: item }],
          },
        ],
      })),
    },
    { type: 'horizontal_rule' },
  ]
}

function buildFunnelFooterBlocks(canonicalUrl) {
  return [
    { type: 'horizontal_rule' },
    {
      type: 'heading',
      attrs: { level: 3 },
      content: [{ type: 'text', text: 'Go Deeper Across the Ecosystem' }],
    },
    {
      type: 'bullet_list',
      content: [
        {
          type: 'list_item',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'Quarterly Living Model & Tool Routing Guide: ',
                  marks: [{ type: 'strong' }],
                },
                {
                  type: 'text',
                  text: 'Which AI Model and Workspace Setup to Use for Every Job Right Now',
                  marks: [
                    {
                      type: 'link',
                      attrs: {
                        href: `${SITE_URL}/blog/which-ai-to-use-right-now`,
                        target: '_blank',
                        rel: 'noopener noreferrer nofollow',
                        class: null,
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'list_item',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'Free 20/80 Task Readiness Kit: ',
                  marks: [{ type: 'strong' }],
                },
                {
                  type: 'text',
                  text: 'Score your highest-leverage recurring workflow in ten minutes',
                  marks: [
                    {
                      type: 'link',
                      attrs: {
                        href: `${SITE_URL}/starter-kit`,
                        target: '_blank',
                        rel: 'noopener noreferrer nofollow',
                        class: null,
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'list_item',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'The Agentic Architect Lab (Hands-On Courses & Unlocked Lessons): ',
                  marks: [{ type: 'strong' }],
                },
                {
                  type: 'text',
                  text: 'Explore Claude Superuser OS, Kill the $200/mo AI Stack, and Become an AI Architect',
                  marks: [
                    {
                      type: 'link',
                      attrs: {
                        href: `${SITE_URL}/courses`,
                        target: '_blank',
                        rel: 'noopener noreferrer nofollow',
                        class: null,
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'list_item',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'Advisory, Team Workshops, Academic & Keynotes: ',
                  marks: [{ type: 'strong' }],
                },
                {
                  type: 'text',
                  text: 'Inquire about 2-week stack diagnostics & builds',
                  marks: [
                    {
                      type: 'link',
                      attrs: {
                        href: `${SITE_URL}/work-with-me`,
                        target: '_blank',
                        rel: 'noopener noreferrer nofollow',
                        class: null,
                      },
                    },
                  ],
                },
                { type: 'text', text: ' or ' },
                {
                  type: 'text',
                  text: 'live corporate workshops, syllabi & speaking',
                  marks: [
                    {
                      type: 'link',
                      attrs: {
                        href: `${SITE_URL}/teaching`,
                        target: '_blank',
                        rel: 'noopener noreferrer nofollow',
                        class: null,
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'paragraph',
      content: [
        { type: 'text', text: 'Canonical reference edition at ', marks: [{ type: 'em' }] },
        {
          type: 'text',
          text: canonicalUrl,
          marks: [
            { type: 'em' },
            {
              type: 'link',
              attrs: {
                href: canonicalUrl,
                target: '_blank',
                rel: 'noopener noreferrer nofollow',
                class: null,
              },
            },
          ],
        },
        {
          type: 'text',
          text: '.',
          marks: [{ type: 'em' }],
        },
      ],
    },
  ]
}

export function convertMarkdownBodyToProseMirror(markdown, canonicalUrl = SITE_URL, slug = null) {
  const stripped = sanitizeSubstackMarkdown(markdown, canonicalUrl, slug)
  const tree = unified().use(remarkParse).use(remarkGfm).parse(stripped)
  return blockMdastToProseMirror(tree.children, {
    slug,
    canonicalUrl,
    tableCounter: { count: 0 },
  })
}

/**
 * @param {{
 *   slug: string,
 *   title: string,
 *   subtitle: string,
 *   briefing?: string[],
 *   markdown: string,
 *   canonicalUrl?: string,
 *   plateKey?: string | null,
 *   track?: string,
 *   publishedDate?: string | null
 * }} opts
 */
export function convertCustomMarkdownToSubstackPayload({
  slug,
  title,
  subtitle,
  briefing = [],
  markdown,
  canonicalUrl = `${SITE_URL}/blog/${slug}`,
  plateKey = null,
  track = 'small-business',
  publishedDate = null,
}) {
  const plate = getEditorialPlate(slug, track, plateKey)
  const coverImageUrl = absolutizeHref(plate.src)
  const coverBlock = imageNodeToProseMirror(
    { url: coverImageUrl, alt: plate.alt, title: plate.caption },
    canonicalUrl,
    plate.caption,
  )
  const briefingBlocks = buildBriefingBlocks(briefing)
  const bodyBlocks = convertMarkdownBodyToProseMirror(markdown, canonicalUrl, slug)

  const fullDoc = {
    type: 'doc',
    attrs: { schemaVersion: 'v1' },
    content: [
      ...(coverBlock ? [coverBlock] : []),
      ...briefingBlocks,
      ...bodyBlocks,
      ...buildFunnelFooterBlocks(canonicalUrl),
    ],
  }

  const noteText = `${title}\n\n${subtitle}\n\nFull playbook + copy-paste templates: ${canonicalUrl}`

  return {
    slug,
    title,
    subtitle,
    track,
    publishedDate,
    cover_image: coverImageUrl,
    draft_title: title,
    draft_subtitle: subtitle,
    draft_body: JSON.stringify(fullDoc),
    canonicalUrl,
    substackUrl: SUBSTACK_URL,
    noteText,
  }
}

export function convertMdxToSubstackPayload(slug) {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf8')
  const { frontmatter, content } = parseMdxFile(raw)
  const canonicalUrl = `${SITE_URL}/blog/${slug}`

  return convertCustomMarkdownToSubstackPayload({
    slug,
    title: frontmatter.title,
    subtitle: frontmatter.description,
    briefing: Array.isArray(frontmatter.briefing) ? frontmatter.briefing : [],
    markdown: content,
    canonicalUrl,
    track: frontmatter.track || 'small-business',
    publishedDate: frontmatter.publishedDate || null,
  })
}

function runCli() {
  const args = process.argv.slice(2)
  if (args[0] === '--bundle') {
    const outFile = args[1]
    const slugs = args.slice(2)
    if (!outFile || slugs.length === 0) {
      console.error('Usage: node scripts/mdx-to-substack.mjs --bundle <outFile> <slug1> [slug2...]')
      process.exit(1)
    }
    const items = slugs.map(s => convertMdxToSubstackPayload(s))
    fs.writeFileSync(outFile, JSON.stringify(items, null, 2))
    console.log(`[mdx-to-substack] wrote ${items.length} Substack payload(s) -> ${outFile}`)
    return
  }

  const slug = args[0]
  if (!slug) {
    console.error('Usage: node scripts/mdx-to-substack.mjs <slug>')
    process.exit(1)
  }
  const payload = convertMdxToSubstackPayload(slug)
  const outDir = path.join(ROOT, 'content', 'social', slug)
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'substack-api-payload.json'), JSON.stringify(payload, null, 2))
  console.log(`[mdx-to-substack] generated Substack payload -> content/social/${slug}/substack-api-payload.json`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runCli()
}
