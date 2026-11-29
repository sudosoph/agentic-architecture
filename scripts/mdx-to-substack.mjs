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

const POST_PLATE_MAP = {
  'ai-vendor-data-liability-and-seat-compression': 'contracts',
  'why-team-ai-trainings-fail-and-what-sticks': 'seminar',
  'which-ai-to-use-right-now': 'desk',
  'vertical-ai-vs-bespoke-api-harnesses': 'boardroom',
  'forward-deployed-ai-engineering': 'blueprint',
  'what-is-an-agentic-architect': 'blueprint',
  'ai-back-office': 'workflow',
  'ai-chief-of-staff': 'inbox',
  'hire-ai-agency-vs-in-house': 'boardroom',
  'easy-ai-brand-and-workflow-setup': 'desk',
  'agent-ready-tasks': 'ledger',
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
  'mac-studio-512gb-vs-dgx-spark': 'hardware',
  'gemini-4-neon-vs-deepseek-v4': 'network',
  'autonomous-ai-rig-tailscale-guide': 'network',
  'cost-quality-pareto-coding-agents': 'ledger',
  'local-vs-cloud-inference': 'hardware',
  'mixing-and-matching-open-weight-models': 'workflow',
  'three-ways-to-run-open-weight-models': 'network',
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

function blockMdastToProseMirror(nodes = []) {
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
      const inner = blockMdastToProseMirror(node.children)
      if (inner.length > 0) {
        blocks.push({ type: 'blockquote', content: inner })
      }
    } else if (node.type === 'list') {
      const items = (node.children || [])
        .map(li => {
          const itemBlocks = blockMdastToProseMirror(li.children)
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
      const converted = tableToBulletList(node)
      if (converted) blocks.push(converted)
    }
  }
  return blocks
}

function replaceEditorialSvgFigures(markdown, canonicalUrl) {
  const shortUrl = canonicalUrl.replace(/^https?:\/\//, '')
  return String(markdown || '').replace(
    /<figure[^>]*class="editorial-figure"[^>]*>([\s\S]*?)<\/figure>/gi,
    (_full, inner) => {
      const capMatch = String(inner).match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i)
      const capText = capMatch
        ? capMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
        : 'See interactive state diagram in the reference edition.'
      return `\n> **Architectural Diagram:** ${capText} *(Inspect interactive schematic at [${shortUrl}](${canonicalUrl}))*\n`
    },
  )
}

function sanitizeSubstackMarkdown(markdown, canonicalUrl = SITE_URL) {
  const legacyBrainRe = new RegExp('Brand' + ' Brain', 'gi')
  const legacyVaultRe = new RegExp('Company Context' + ' Vaults?', 'gi')
  const legacyVoiceRe = new RegExp('`?voice\\.md`?', 'gi')
  const legacyIcpRe = new RegExp('`?icp\\.md`?', 'gi')

  return replaceEditorialSvgFigures(markdown, canonicalUrl)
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

export function convertMarkdownBodyToProseMirror(markdown, canonicalUrl = SITE_URL) {
  const stripped = sanitizeSubstackMarkdown(markdown, canonicalUrl)
  const tree = unified().use(remarkParse).use(remarkGfm).parse(stripped)
  return blockMdastToProseMirror(tree.children)
}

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
  const bodyBlocks = convertMarkdownBodyToProseMirror(markdown, canonicalUrl)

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
