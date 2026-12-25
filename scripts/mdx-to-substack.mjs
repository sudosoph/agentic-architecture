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
    src: '/images/art/which-ai-to-use-right-now.jpg',
    alt: 'Vintage halftone illustration of a mechanical switchboard routing three clean instruments while four redundant wind-up keys drift away',
    caption: 'Three clear model lanes cover almost every real team workflow without overlapping subscriptions.',
  },
  security: {
    src: '/images/art/the-hitl-standard.jpg',
    alt: 'Vintage halftone print of an automated brass dossier conveyor pausing before a vermilion manual telegraph approval lever',
    caption: 'Automate research and staging, then keep external sends and payments behind a 10-second human click.',
  },
  tokenBudgetDial: {
    src: '/images/art/token-budgeting-for-startups.jpg',
    alt: 'Vintage halftone print of a runaway brass gear loop spitting gold coins under a crescent moon halted by a heavy brass circuit breaker',
    caption: 'Hard per-run dollar caps, prompt caching, and right-sized routing stop surprise overnight bills.',
  },
  mcpPlugs: {
    src: '/images/art/why-sap-backed-n8n-and-when-zapier-wins.jpg',
    alt: 'Vintage halftone print contrasting an endless chain of coin-operated toll turnstiles against a sleek spinning emerald brass turbine',
    caption: 'MCP turns custom integrations into one open standard so private workflows run inside your VPC.',
  },
  bouncerRedirect: {
    src: '/images/art/two-bugs-that-break-private-ai-workflows.jpg',
    alt: 'Vintage halftone print of a vermilion spring-trap leaping from a sliced envelope toward an antique cash register ejecting duplicate receipts',
    caption: 'Isolating untrusted reads from external write tools stops hidden instructions from firing.',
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
  buyVsBuild: {
    src: '/images/art/ai-vendor-data-liability-and-seat-compression.jpg',
    alt: 'Vintage halftone print of an antique brass magnifying glass revealing hidden trapdoors and hooks inside a sealed parchment contract',
    caption: 'Buy specialist tools where data or compliance creates a real moat, and avoid paying per seat for thin wrappers.',
  },
  seminar: {
    src: '/images/art/why-team-ai-trainings-fail-and-what-sticks.jpg',
    alt: 'Vintage halftone print contrasting a fading slide projector casting paper airplanes against a precision craftsman workbench',
    caption: 'Slide-deck AI workshops fade by Friday, while live workflow labs built on real weekly chores actually stick.',
  },
  euGovernance: {
    src: '/images/art/eu-ai-act-deadline.jpg',
    alt: 'Vintage halftone print of classical brass scales balancing a vermilion gavel and wax seal against a pocket watch and ledger',
    caption: 'Everyday office AI stays minimal risk, while disclosure rules are live now and high-risk deadlines moved to December 2027.',
  },
  localCloudCube: {
    src: '/images/art/local-vs-cloud-inference.jpg',
    alt: 'Vintage halftone editorial print contrasting a heavy grounded local brass workstation against drifting hot-air balloons shedding gold coins',
    caption: 'Live Ollama runs on a 91 GB Linux workstation: where local open weights crush cloud costs and where they still choke.',
  },
  founderScaleModel: {
    src: '/images/art/vibe-coding-for-founders.jpg',
    alt: 'Vintage halftone print of a monumental neoclassical palace built from playing cards propped up behind by one vermilion domino and tiny brass clamp',
    caption: 'Lock database rules, server-side keys, auth, smoke tests, and a short security review before opening a prototype to users.',
  },
  engOnboarding: {
    src: '/images/art/death-of-the-junior-dev.jpg',
    alt: 'Vintage halftone print of a grand library staircase and brass ladder with its bottom rungs erased into white silhouettes',
    caption: 'Stanford ADP data shows an entry-level hiring squeeze where AI substitutes tasks, not mass layoffs.',
  },
  mcpBus: {
    src: '/images/art/mcp-101.jpg',
    alt: 'Vintage halftone print contrasting a chaotic Victorian tangle of mismatched pipes against one clean octagonal brass junction hub',
    caption: 'MCP gives every AI workspace one open standard exposing Tools, Resources, and Prompts under read-and-draft defaults.',
  },
  zeroInboxTrays: {
    src: '/images/art/the-zero-inbox-agent.jpg',
    alt: 'Vintage halftone print of chaotic red paper scraps trapped under a glass bell jar beside three calm brass-clipped draft envelopes and espresso',
    caption: 'Sort mail into four deterministic categories and stage replies in Drafts with zero auto-send permission.',
  },
  fourRingsOauth: {
    src: '/images/art/the-4-legged-identity.jpg',
    alt: 'Vintage halftone print contrasting an overloaded ring of skeleton master keys against a single tiny watch-key inside a vermilion hourglass',
    caption: 'Scoped four-actor delegation replaces shared admin keys so every action inherits caller permissions and expires in minutes.',
  },
  sandboxCube: {
    src: '/images/art/why-every-agent-needs-a-simulation-sandbox.jpg',
    alt: 'Vintage halftone print of a clockwork marionette rehearsing inside a sealed glass miniature theater box surrounded by a marble auditorium',
    caption: 'Shadow mode, a 15-case worst-day test pack, and deterministic code caps prevent public AI failures.',
  },
  confNyc: {
    src: '/images/art/ai-agent-conf-nyc-takeaways.jpg',
    alt: 'Vintage halftone print of a brass tightrope-walking automaton crossing between Manhattan spires on a vermilion safety tether',
    caption: 'AI Agent Conference NYC takeaways: models are 20% of the job while review, permissions, and workflows are the other 80%.',
  },
  confSf: {
    src: '/images/art/ai-dev-sf-takeaways.jpg',
    alt: 'Vintage halftone print of San Francisco fog dissolving a tall stack of manuscripts beside one crisp vermilion pocket notebook',
    caption: 'AI Dev SF takeaways: long prompts degrade early, defect rates beat best demos, and sandboxes act as blast walls.',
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

const POST_PLATE_MAP = {
  'which-ai-to-use-right-now': 'desk',
  'the-hitl-standard': 'security',
  'token-budgeting-for-startups': 'tokenBudgetDial',
  'why-sap-backed-n8n-and-when-zapier-wins': 'mcpPlugs',
  'two-bugs-that-break-private-ai-workflows': 'bouncerRedirect',
  'how-ai-agents-actually-shop': 'b2aShopping',
  'what-happens-when-your-agent-has-a-credit-card': 'agentCard',
  'ai-vendor-data-liability-and-seat-compression': 'buyVsBuild',
  'why-team-ai-trainings-fail-and-what-sticks': 'seminar',
  'eu-ai-act-deadline': 'euGovernance',
  'local-vs-cloud-inference': 'localCloudCube',
  'vibe-coding-for-founders': 'founderScaleModel',
  'death-of-the-junior-dev': 'engOnboarding',
  'mcp-101': 'mcpBus',
  'the-zero-inbox-agent': 'zeroInboxTrays',
  'the-4-legged-identity': 'fourRingsOauth',
  'why-every-agent-needs-a-simulation-sandbox': 'sandboxCube',
  'ai-agent-conf-nyc-takeaways': 'confNyc',
  'ai-dev-sf-takeaways': 'confSf',
  'four-real-ai-agent-breaches': 'agentBreaches',
  'inside-the-rig-production-agent-setups': 'insideTheRig',
  'when-ai-agents-held-a-wedding': 'eim1Wedding',
}

function getEditorialPlate(slug, _track, plateKeyOverride) {
  if (plateKeyOverride && EDITORIAL_PLATES[plateKeyOverride]) {
    return EDITORIAL_PLATES[plateKeyOverride]
  }
  const mapped = POST_PLATE_MAP[slug]
  if (mapped && EDITORIAL_PLATES[mapped]) {
    return EDITORIAL_PLATES[mapped]
  }
  return null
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
      const converted = tableToBulletList(node)
      if (converted) blocks.push(converted)
    }
  }
  return blocks
}

function replaceEditorialSvgFigures(markdown, canonicalUrl, slug = null) {
  const shortUrl = canonicalUrl.replace(/^https?:\/\//, '')
  const hasBespokeInlineChart = /\/images\/charts\/[^\s)"']+\.png/i.test(String(markdown || ''))
  const hasDiagramPng =
    slug && fs.existsSync(path.join(ROOT, 'public', 'images', 'diagrams', `${slug}.png`))

  return String(markdown || '').replace(
    /<figure[^>]*class="editorial-figure"[^>]*>([\s\S]*?)<\/figure>/gi,
    (_full, inner) => {
      // Avoid duplicating a plain box diagram on Substack when the post already carries crisp bespoke charts
      if (hasBespokeInlineChart) return ''
      const capMatch = String(inner).match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i)
      const capText = capMatch
        ? capMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
        : ''
      if (hasDiagramPng) {
        const cleanCaption = capText
          .replace(/^Figure\s+\d+\s*[:.-]\s*/i, '')
          .replace(/^Architectural\s+Diagram\s*[:.-]\s*/i, '')
          .replace(/[\[\]]/g, '')
          .trim()
        return `\n[![${cleanCaption}](${SITE_URL}/images/diagrams/${slug}.png)](${canonicalUrl})\n`
      }
      return capText
        ? `\n> **Diagram:** ${capText} *(See [${shortUrl}](${canonicalUrl}))*\n`
        : ''
    },
  )
}

function sanitizeSubstackMarkdown(markdown, canonicalUrl = SITE_URL, slug = null) {
  const legacyBrainRe = new RegExp('Brand' + ' Brain', 'gi')
  const legacyVaultRe = new RegExp('Company Context' + ' Vaults?', 'gi')
  const legacyVoiceRe = new RegExp('`?voice\\.md`?', 'gi')
  const legacyIcpRe = new RegExp('`?icp\\.md`?', 'gi')

  return replaceEditorialSvgFigures(markdown, canonicalUrl, slug)
    .replace(
      /<figure[^>]*class="[^"]*article-video[^"]*"[^>]*>[\s\S]*?<\/figure>/gi,
      `\n> **Watch the 2-minute cartoon:** Drag and drop \`eim1-poetry-cluster.mp4\` here using Substack's Video button before publishing (or watch on [agenticarchitect.ai](${canonicalUrl})).\n`,
    )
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

function buildFooterLink(text, href) {
  return {
    type: 'text',
    text,
    marks: [
      { type: 'strong' },
      {
        type: 'link',
        attrs: {
          href,
          target: '_blank',
          rel: 'noopener noreferrer nofollow',
          class: null,
        },
      },
    ],
  }
}

function buildDispatchSignoffBlocks(canonicalUrl) {
  const utm = 'utm_source=substack&utm_medium=email&utm_campaign=footer'
  const canonicalWithUtm = `${canonicalUrl}${canonicalUrl.includes('?') ? '&' : '?'}${utm}`
  return [
    { type: 'horizontal_rule' },
    {
      type: 'heading',
      attrs: { level: 3 },
      content: [{ type: 'text', text: 'When you are ready to go deeper with Agentic Architect' }],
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
                buildFooterLink('Free Lessons & Upcoming Course Tracks', `${SITE_URL}/courses?${utm}`),
                {
                  type: 'text',
                  text: ': Take the free starter lessons or vote on which live track opens first (AI Manager, AI-Led Company, Sovereign AI, or Everyday Workflows).',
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
                buildFooterLink('Team Workshops & Speaking', `${SITE_URL}/teaching?${utm}`),
                {
                  type: 'text',
                  text: ': Hands-on workflow sessions built around your team’s real weekly bottlenecks.',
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
                buildFooterLink('Advisory & Architecture Sprints', `${SITE_URL}/work-with-me?${utm}`),
                {
                  type: 'text',
                  text: ': Vendor-neutral stack audits, build-vs-buy strategy, and production workflow handoffs.',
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
        {
          type: 'text',
          text: 'Hit reply and tell us what AI workflow, tool decision, or management challenge you want unpacked next. Every reply gets read. Or read the ',
          marks: [{ type: 'em' }],
        },
        {
          type: 'text',
          text: 'web edition on agenticarchitect.ai',
          marks: [
            { type: 'em' },
            {
              type: 'link',
              attrs: {
                href: canonicalWithUtm,
                target: '_blank',
                rel: 'noopener noreferrer nofollow',
                class: null,
              },
            },
          ],
        },
        { type: 'text', text: '.', marks: [{ type: 'em' }] },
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
  briefing: _briefing = [],
  markdown,
  canonicalUrl = `${SITE_URL}/blog/${slug}`,
  plateKey = null,
  track = 'small-business',
  publishedDate = null,
}) {
  const plate = getEditorialPlate(slug, track, plateKey)
  const coverImageUrl = plate ? absolutizeHref(plate.src) : null
  const alreadyInlineInBody = Boolean(plate && String(markdown || '').includes(plate.src))
  const coverBlock =
    plate && !alreadyInlineInBody
      ? imageNodeToProseMirror(
          { url: coverImageUrl, alt: plate.caption || plate.alt, title: '' },
          canonicalUrl,
          '',
        )
      : null
  const bodyBlocks = convertMarkdownBodyToProseMirror(markdown, canonicalUrl, slug)

  const fullDoc = {
    type: 'doc',
    attrs: { schemaVersion: 'v1' },
    content: [
      ...(coverBlock ? [coverBlock] : []),
      ...bodyBlocks,
      ...buildDispatchSignoffBlocks(canonicalUrl),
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
    subtitle: frontmatter.subtitle || frontmatter.description,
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
