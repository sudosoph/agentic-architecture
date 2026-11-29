#!/usr/bin/env node
// Generates:
// 1. LinkedIn 1584x396 Swiss Studio Profile Banner PNG (left avatar zone kept clear)
// 2. Two 9-slide 1080x1350 native LinkedIn PDF Carousels (via headless Google Chrome)
// 3. Downloadable 1-page Manager L&D Stipend Reimbursement Letter (PDF + Markdown)
// 4. Downloadable 2-page Executive Workshop, Keynote & University Adjunct One-Sheet PDF
// 5. Copy-paste Maven Storefront & Lightning Lesson Pack (content/maven/maven-launch-pack.md)

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOWNLOADS_DIR = path.join(ROOT, 'public', 'downloads')
const LINKEDIN_DIR = path.join(DOWNLOADS_DIR, 'linkedin')
const MAVEN_DIR = path.join(ROOT, 'content', 'maven')

function renderHtmlToPdf(htmlContent, outPdfPath) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'aa-pdf-'))
  const tmpHtml = path.join(tmpDir, 'doc.html')
  fs.writeFileSync(tmpHtml, htmlContent, 'utf8')
  try {
    execFileSync(
      '/usr/bin/google-chrome',
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--no-pdf-header-footer',
        '--print-backgrounds',
        `--print-to-pdf=${outPdfPath}`,
        `file://${tmpHtml}`,
      ],
      { stdio: 'pipe' },
    )
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
}

async function buildLinkedInBanner() {
  // 1584x396 (render at 2x 3168x792 then resize to crisp 1584x396 PNG)
  // Left 430px intentionally kept open & clean so LinkedIn circular profile avatar never collides with text
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="3168" height="792" viewBox="0 0 1584 396">
  <style>
    text { font-family: "Liberation Sans", "Inter", "DejaVu Sans", Arial, sans-serif; }
  </style>
  <rect x="0" y="0" width="1584" height="396" fill="#FBFBF9" />
  <!-- Subtle architectural grid lines on left avatar safe zone -->
  <line x1="0" y1="99" x2="1584" y2="99" stroke="#EFEFE9" stroke-width="1" />
  <line x1="0" y1="198" x2="1584" y2="198" stroke="#EFEFE9" stroke-width="1" />
  <line x1="0" y1="297" x2="1584" y2="297" stroke="#EFEFE9" stroke-width="1" />
  <line x1="410" y1="28" x2="410" y2="368" stroke="#E2E5EC" stroke-width="1" />
  <!-- Top emerald architectural rule -->
  <rect x="0" y="0" width="1584" height="6" fill="#1E6B52" />

  <!-- Center Editorial Typography Block (x=446..1080) -->
  <text x="446" y="92" fill="#1E6B52" font-size="13" font-weight="700" letter-spacing="1.4">AGENTIC ARCHITECT · SOPHIA STEIN</text>
  <text x="446" y="148" fill="#15181E" font-size="34" font-weight="700" letter-spacing="-0.8">Systems Your Team Actually Owns.</text>
  <text x="446" y="192" fill="#4A5160" font-size="16.5" font-weight="400">Vendor-neutral AI workflow architecture, tiered model routing,</text>
  <text x="446" y="218" fill="#4A5160" font-size="16.5" font-weight="400">hands-on team enablement, and executive advisory.</text>

  <!-- Domain Pill Strip -->
  <rect x="446" y="252" width="176" height="34" rx="5" fill="#FFFFFF" stroke="#DCE0E6" />
  <text x="534" y="274" text-anchor="middle" fill="#15181E" font-size="12" font-weight="600">Essays &amp; Blueprints</text>

  <rect x="634" y="252" width="194" height="34" rx="5" fill="#FFFFFF" stroke="#DCE0E6" />
  <text x="731" y="274" text-anchor="middle" fill="#15181E" font-size="12" font-weight="600">Agentic Architect Lab</text>

  <rect x="840" y="252" width="212" height="34" rx="5" fill="#FFFFFF" stroke="#DCE0E6" />
  <text x="946" y="274" text-anchor="middle" fill="#15181E" font-size="12" font-weight="600">Advisory &amp; Workshops</text>

  <text x="446" y="336" fill="#1E6B52" font-size="14" font-weight="700">agenticarchitect.ai</text>
  <text x="602" y="336" fill="#687080" font-size="13.5" font-weight="500">·  Weekly Field Notes on Substack  ·  Boulder, CO</text>

  <!-- Right 4-Layer Studio Card (x=1108..1544) -->
  <rect x="1108" y="48" width="436" height="300" rx="8" fill="#FFFFFF" stroke="#DCE0E6" stroke-width="1.2" />
  <line x1="1108" y1="52" x2="1544" y2="52" stroke="#1E6B52" stroke-width="3" />
  <text x="1132" y="84" fill="#5D6472" font-size="11" font-weight="700" letter-spacing="0.8">THE 4-LAYER OWNED HARNESS</text>

  <rect x="1132" y="102" width="388" height="46" rx="5" fill="#F7F8FA" stroke="#E2E5EC" />
  <text x="1148" y="122" fill="#1E6B52" font-size="11.5" font-weight="700">01 · Owned Context Folder</text>
  <text x="1148" y="138" fill="#5D6472" font-size="10.5">Plain Markdown SOPs, rubrics &amp; gold examples</text>

  <rect x="1132" y="158" width="388" height="46" rx="5" fill="#FFFFFF" stroke="#1E6B52" stroke-width="1.2" />
  <text x="1148" y="178" fill="#15181E" font-size="11.5" font-weight="700">02 · Right-Sized 80/15/5 Routing</text>
  <text x="1148" y="194" fill="#5D6472" font-size="10.5">Workhorses, citation search, frontier &amp; ZDR compute</text>

  <rect x="1132" y="214" width="388" height="46" rx="5" fill="#F7F8FA" stroke="#E2E5EC" />
  <text x="1148" y="234" fill="#15181E" font-size="11.5" font-weight="700">03 · Scoped Connectors &amp; Binary Evals</text>
  <text x="1148" y="250" fill="#5D6472" font-size="10.5">Read-only MCP defaults, token caps &amp; 25-case checks</text>

  <rect x="1132" y="270" width="388" height="46" rx="5" fill="#F7F8FA" stroke="#15181E" stroke-width="1" />
  <text x="1148" y="290" fill="#15181E" font-size="11.5" font-weight="700">04 · Rung-2 Human Review Gate</text>
  <text x="1148" y="306" fill="#5D6472" font-size="10.5">10-second human sign-off on every external draft</text>
</svg>`

  const outPath = path.join(LINKEDIN_DIR, 'sophia-stein-linkedin-banner-1584x396.png')
  await sharp(Buffer.from(svg))
    .resize(1584, 396)
    .png({ compressionLevel: 9 })
    .toFile(outPath)
}

function buildCarouselHtml(deckTitle, slides) {
  const slideMarkup = slides
    .map(
      (s, i) => `
    <section class="slide">
      <div class="top-rule"></div>
      <header class="slide-header">
        <span class="kicker">${s.kicker}</span>
        <span class="counter">0${i + 1} / 0${slides.length}</span>
      </header>
      <main class="slide-body">
        <h1>${s.title}</h1>
        <p class="lead">${s.lead}</p>
        <div class="card">
          ${s.bullets.map(b => `<div class="bullet-row"><span class="dot">▪</span><div>${b}</div></div>`).join('')}
        </div>
      </main>
      <footer class="slide-footer">
        <span>Sophia Stein · Agentic Architect</span>
        <span class="brand-url">agenticarchitect.ai</span>
      </footer>
    </section>`,
    )
    .join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${deckTitle}</title>
<style>
  @page { size: 1080px 1350px; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: "Inter", "Liberation Sans", "DejaVu Sans", Arial, sans-serif;
    background: #FBFBF9;
    color: #15181E;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .slide {
    width: 1080px;
    height: 1350px;
    page-break-after: always;
    break-after: page;
    position: relative;
    padding: 76px 84px 68px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #FBFBF9;
  }
  .top-rule {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 12px;
    background: #1E6B52;
  }
  .slide-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 26px;
    border-bottom: 2px solid #E2E5EC;
  }
  .kicker {
    font-size: 21px;
    font-weight: 700;
    color: #1E6B52;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .counter {
    font-family: monospace;
    font-size: 22px;
    font-weight: 600;
    color: #687080;
  }
  .slide-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 34px;
  }
  h1 {
    font-size: 60px;
    line-height: 1.1;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: #15181E;
  }
  .lead {
    font-size: 31px;
    line-height: 1.42;
    color: #4A5160;
  }
  .card {
    background: #FFFFFF;
    border: 2px solid #DCE0E6;
    border-left: 8px solid #1E6B52;
    border-radius: 14px;
    padding: 38px 42px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .bullet-row {
    display: flex;
    align-items: flex-start;
    gap: 18px;
    font-size: 27px;
    line-height: 1.42;
    color: #1F242D;
  }
  .dot {
    color: #1E6B52;
    font-size: 26px;
    line-height: 1.4;
    flex-shrink: 0;
  }
  .slide-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 26px;
    border-top: 2px solid #E2E5EC;
    font-size: 22px;
    font-weight: 600;
    color: #5D6472;
  }
  .brand-url {
    color: #1E6B52;
    font-weight: 700;
  }
</style>
</head>
<body>
${slideMarkup}
</body>
</html>`
}

function buildCarousels() {
  const carousel1 = [
    {
      kicker: 'Stack Architecture · 2026',
      title: 'I Audited Five $200/Mo AI Stacks Last Month.',
      lead: 'Every team was overpaying for overlapping SaaS wrappers while forcing one blank browser tab to guess 85% of their business context.',
      bullets: [
        '<strong>The symptom:</strong> 5+ disconnected AI subscriptions that cannot share company memory.',
        '<strong>The fix:</strong> One $32/mo 4-Lane Routing &amp; Folder Architecture.',
        '<strong>Swipe through:</strong> Exact 4-lane routing map you can wire on Monday morning.',
      ],
    },
    {
      kicker: 'The Root Bottleneck',
      title: 'Most Teams Do Not Have a Model Problem.',
      lead: 'They have a workspace harness and context problem.',
      bullets: [
        '<strong>Browser-tab amnesia:</strong> Every time staff click New Chat, pricing rules and redlines vanish.',
        '<strong>Wrapper lock-in:</strong> Vendor prompt libraries trap your SOPs behind per-seat markups.',
        '<strong>Wrong-tier routing:</strong> Sending routine CSV triage to flagship models burns budget fast.',
      ],
    },
    {
      kicker: 'Foundation Layer',
      title: 'Start With 4 Plain Files Your Company Owns.',
      lead: 'Before picking models, move institutional rules into one shared Markdown folder:',
      bullets: [
        '<strong>1. operating-rules.md:</strong> Scope boundaries, turnaround SLAs, and phrases never to send.',
        '<strong>2. qualification-rubric.md:</strong> Green / Amber / Red fit criteria.',
        '<strong>3. examples/:</strong> Five real gold-standard memos or client replies.',
        '<strong>4. SKILL.md:</strong> Forces the model to ask 3 clarifying questions before drafting.',
      ],
    },
    {
      kicker: 'Lane A · 80% of Daily Volume',
      title: 'Lane A: Folder-Connected Daily Workhorse ($20/mo)',
      lead: 'Handles 80% of recurring operational work against your shared context folder.',
      bullets: [
        '<strong>Best jobs:</strong> Pre-call briefs, inbox triage, SOP updates, meeting action extraction.',
        '<strong>Why it wins:</strong> Reads your four Markdown files automatically every run.',
        '<strong>Safety boundary:</strong> Stages outputs in Gmail or Docs Drafts for 10-second human review.',
      ],
    },
    {
      kicker: 'Lane B · 10% High-Stakes Judgment',
      title: 'Lane B: Extended Frontier Reasoning ($3 to $8/mo API)',
      lead: 'Reserve slow, deep reasoning strictly for hard trade-offs and architectural design.',
      bullets: [
        '<strong>Best jobs:</strong> Pricing wargames, contract clause comparison, system architecture specs.',
        '<strong>Operating rule:</strong> Attach real unit-economics numbers and require 3 counter-arguments.',
        '<strong>Cost discipline:</strong> Metered per run instead of $200/seat across the whole org.',
      ],
    },
    {
      kicker: 'Lane C · 5% External Diligence',
      title: 'Lane C: Citation-Locked Search ($0 to $5/mo Metered)',
      lead: 'Never ask an unconnected language model to guess live market facts or competitor pricing.',
      bullets: [
        '<strong>Best jobs:</strong> Account dossiers, M&amp;A market scans, regulatory lookups.',
        '<strong>Verification rule:</strong> Require a clickable URL + verbatim quote before synthesis.',
        '<strong>Failure mode prevented:</strong> Eliminates fabricated competitor metrics in board decks.',
      ],
    },
    {
      kicker: 'Lane D · 5% Confidential & Regulated',
      title: 'Lane D: Zero-Retention & Open Weights',
      lead: 'Unchecking "train on my data" in a consumer app does not erase retained server logs.',
      bullets: [
        '<strong>Best jobs:</strong> Board financials, legal discovery, customer PII, M&amp;A data rooms.',
        '<strong>Setup:</strong> Contractual Zero-Data-Retention APIs or a private local open-weight node.',
        '<strong>Result:</strong> Zero third-party chat-log liability during audits or vendor M&amp;A.',
      ],
    },
    {
      kicker: 'Monday Morning Rollout',
      title: 'The 45-Minute Team Setup Checklist',
      lead: 'Test this on one real bottleneck before approving any Q1 software renewal:',
      bullets: [
        '<strong>Min 0-15:</strong> Score 3 weekly team chores on volume, structure, and reversibility.',
        '<strong>Min 15-30:</strong> Drop operating-rules.md + 3 real examples into one shared folder.',
        '<strong>Min 30-45:</strong> Wire a Rung-2 Draft gate so 10m of writing becomes 10s of review.',
      ],
    },
    {
      kicker: 'Save & Reference',
      title: 'Build AI Workflows Your Team Actually Owns.',
      lead: 'Bookmark this matrix for Q1 stack reviews and team onboarding.',
      bullets: [
        '<strong>Interactive Sizer &amp; Full Blueprint:</strong> Visit agenticarchitect.ai (link in profile header).',
        '<strong>Weekly Field Notes:</strong> Subscribe free on Substack (Agentic Architect).',
        '<strong>Team Workshops &amp; Stack Diagnostics:</strong> Inquire via agenticarchitect.ai/work-with-me.',
      ],
    },
  ]

  const carousel2 = [
    {
      kicker: 'Q1 Governance & FinOps Alert',
      title: 'Why Q1 AI Renewals Carry Hidden Balance-Sheet Risk.',
      lead: 'Two late-2026 industry shifts just turned scattered AI wrapper seats into a legal and financial trap.',
      bullets: [
        '<strong>Signal 1:</strong> 42 state attorneys general moved to block distressed AI chat-log transfers.',
        '<strong>Signal 2:</strong> 79% of SaaS vendors shifted to hybrid seat + credit consumption pricing.',
        '<strong>Swipe through:</strong> The 30-minute governance check for COOs, CFOs, and GCs.',
      ],
    },
    {
      kicker: 'Trap 01 · Retained Chat Logs',
      title: '"We Opted Out of Training" Is Not Data Governance.',
      lead: 'Most teams confuse model-training opt-out toggles with zero data retention.',
      bullets: [
        '<strong>The reality:</strong> Standard SaaS wrappers still retain application logs for 30+ days.',
        '<strong>The M&amp;A risk:</strong> If a small AI wrapper vendor sells or folds, stored logs become contested assets.',
        '<strong>The fix:</strong> Separate owned folder memory from stateless Zero-Retention inference.',
      ],
    },
    {
      kicker: 'Trap 02 · Hybrid Credit Markups',
      title: 'Paying Twice for the Same Commodity Tokens.',
      lead: 'Hybrid SaaS renewals charge flat per-seat fees PLUS metered "AI action credits."',
      bullets: [
        '<strong>Typical markup:</strong> 5x to 10x over direct frontier and workhorse API pricing.',
        '<strong>Silo penalty:</strong> Six department wrappers mean six disconnected context silos.',
        '<strong>Audit rule:</strong> Measure dollars per verified completed task, never seat count.',
      ],
    },
    {
      kicker: 'Step 01 · Classify Data Tiers',
      title: 'Enforce Green, Amber, and Red Routing Boundaries.',
      lead: 'Give every employee a 5-second rule before pasting text or uploading files:',
      bullets: [
        '<strong>Green (Public):</strong> Public web research, published docs, open marketing copy.',
        '<strong>Amber (Internal):</strong> Internal SOPs &amp; GTM ops -> Enterprise SSO + ZDR APIs only.',
        '<strong>Red (Restricted):</strong> Board financials, PII, M&amp;A -> Private VPC or local open weights.',
      ],
    },
    {
      kicker: 'Step 02 · Own Your Context Layer',
      title: 'Keep Institutional Memory in Plain Files, Not Vendor Tabs.',
      lead: 'Models swap places on cost and reasoning every six months. Your operating rules should not.',
      bullets: [
        '<strong>Portable format:</strong> Versioned Markdown rules, rubrics, and schemas in Git or Drive.',
        '<strong>Zero lock-in:</strong> Swap underlying model providers in 10 minutes at renewal time.',
        '<strong>Compounding IP:</strong> Every rule edit upgrades the entire department immediately.',
      ],
    },
    {
      kicker: 'Step 03 · Scope Tool Permissions',
      title: 'Treat MCP Connectors Like Corporate USB Ports.',
      lead: 'Standardized protocols make wiring tools easy, which makes over-permissioning dangerous.',
      bullets: [
        '<strong>Default Read-Only:</strong> Never grant broad delete or admin tokens to an agent loop.',
        '<strong>Draft-First Writes:</strong> Use create-draft instead of send on email and CRM actions.',
        '<strong>Circuit Breakers:</strong> Set hard per-run token ceilings so retry loops cannot spike bills.',
      ],
    },
    {
      kicker: 'Step 04 · Buy vs. Compose',
      title: 'When to Keep Vertical SaaS vs. Compose In-House.',
      lead: 'Cut thin wrappers while keeping true category infrastructure:',
      bullets: [
        '<strong>KEEP / BUY:</strong> Platforms supplying proprietary external data, payment rails, or statutory transfer.',
        '<strong>COMPOSE IN-HOUSE:</strong> Workflows spanning your internal CRM, docs, and firm judgment.',
        '<strong>Typical savings:</strong> 60% to 75% lower software + token spend within 30 days.',
      ],
    },
    {
      kicker: '5 Vendor Renewal Questions',
      title: 'Ask Every AI Vendor These 5 Questions Before Jan 1.',
      lead: 'Require written answers during procurement review:',
      bullets: [
        '<strong>1.</strong> Do we get contractual 0-day Zero-Data-Retention on prompts and outputs?',
        '<strong>2.</strong> What happens to stored workspace logs upon termination or acquisition?',
        '<strong>3.</strong> Can we bring our own API key (BYOK) instead of buying marked-up credits?',
      ],
    },
    {
      kicker: 'Save for Q1 Planning',
      title: 'Need an Objective 2-Week Stack & Governance Diagnostic?',
      lead: 'Run our interactive Governance &amp; Routing Calculators free online.',
      bullets: [
        '<strong>Full Blueprint &amp; Calculators:</strong> Visit agenticarchitect.ai (link in profile header).',
        '<strong>Corporate Team Workshops:</strong> Role-specific labs for leadership, ops, and engineering.',
        '<strong>Executive Advisory:</strong> Book a 20-min fit call at agenticarchitect.ai/work-with-me.',
      ],
    },
  ]

  renderHtmlToPdf(
    buildCarouselHtml('4-Lane AI Routing Matrix', carousel1),
    path.join(LINKEDIN_DIR, 'carousel-01-4-lane-ai-routing-matrix.pdf'),
  )
  renderHtmlToPdf(
    buildCarouselHtml('Q1 SaaS Renewal & Data Liability Check', carousel2),
    path.join(LINKEDIN_DIR, 'carousel-02-q1-saas-renewal-data-liability.pdf'),
  )
}

function buildLdReimbursementAssets() {
  const md = `# Corporate L&D Reimbursement & Training Approval Request

**Date:** [Insert Date]
**To:** [Manager Name / Learning & Development]
**From:** [Your Name, Title]
**Subject:** L&D Budget Approval Request: Applied AI Workflow Architecture Training (Sophia Stein · Agentic Architect)

Hi [Manager Name],

I would like to apply my professional development / L&D budget toward **The Agentic Architect Lab (Applied AI Workflow Architecture & Claude Cowork OS)** led by **Sophia Stein** (Computer Science at Columbia, enterprise software strategy at McKinsey, and leader of dozens of internal AI workflow workshops across 6+ teams at Google).

Unlike generic prompt-writing courses, this program focuses directly on building durable, governed workflows inside the accounts our team already uses:

1. **Immediate Team Deliverable (Week 1 to 2):** I will build a portable Shared Context Folder (operating rules, qualification rubric, gold examples, and structured intake checklist) tailored to **[Insert Your Department / Current Q1 Priority]**, eliminating repetitive manual drafting.
2. **Cost & Vendor Discipline:** Covers tiered model routing (matching everyday workhorse models vs. deep reasoning) and replacing overlapping per-seat AI wrappers with clean, auditable workflows.
3. **Enterprise Governance & Safety:** Enforces Green / Amber / Red data boundaries, Zero-Data-Retention rules, and human-in-the-loop Draft-First review gates before any external action ships.

**Program Details:**
- **Curriculum & Syllabus:** https://agenticarchitect.ai/courses
- **Instructor:** Sophia Stein, Founder of Agentic Architect (https://agenticarchitect.ai/about)
- **Format:** Live implementation sessions + recorded reference modules and reusable Markdown templates
- **Investment:** [Insert Cohort Tuition / Team Seat Amount] (itemized corporate receipt provided automatically upon enrollment)

After completing the sessions, I will share the reusable workflow templates and a 20-minute summary with our team so the whole department benefits immediately.

Please let me know if I have your approval to enroll this week.

Best regards,
[Your Name]
`
  fs.writeFileSync(path.join(DOWNLOADS_DIR, 'corporate-ld-reimbursement-letter.md'), md, 'utf8')

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  @page { size: letter; margin: 0.65in 0.75in; }
  body {
    font-family: "Inter", "Liberation Sans", Arial, sans-serif;
    color: #15181E;
    line-height: 1.52;
    font-size: 10.5pt;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .bar { height: 5px; background: #1E6B52; margin-bottom: 18px; }
  .eyebrow { font-size: 8.5pt; font-weight: 700; color: #1E6B52; text-transform: uppercase; letter-spacing: 0.08em; }
  h1 { font-size: 18pt; margin: 4px 0 14px; letter-spacing: -0.02em; }
  .meta { background: #F7F8FA; border: 1px solid #DCE0E6; border-radius: 6px; padding: 12px 16px; margin-bottom: 16px; font-size: 9.5pt; }
  .meta p { margin: 3px 0; }
  p { margin: 9px 0; }
  ul { margin: 8px 0 12px 20px; }
  li { margin: 5px 0; }
  .box { border-left: 3px solid #1E6B52; background: #FBFBF9; padding: 10px 14px; margin: 14px 0; font-size: 9.5pt; }
  .footer { margin-top: 24px; padding-top: 10px; border-top: 1px solid #DCE0E6; font-size: 8.5pt; color: #5D6472; display: flex; justify-content: space-between; }
</style>
</head>
<body>
  <div class="bar"></div>
  <div class="eyebrow">Corporate Learning &amp; Development Reimbursement Template</div>
  <h1>Applied AI Workflow Architecture · Approval Request</h1>
  <div class="meta">
    <p><strong>To:</strong> [Manager Name / Learning &amp; Development Department]</p>
    <p><strong>From:</strong> [Employee Name &amp; Role]</p>
    <p><strong>Program:</strong> The Agentic Architect Lab · Applied AI Workflow &amp; Governance Track (agenticarchitect.ai/courses)</p>
    <p><strong>Instructor:</strong> Sophia Stein (CS at Columbia · ex-McKinsey · led dozens of internal AI workshops across 6+ teams at Google)</p>
    <p><strong>Requested Budget:</strong> [Insert Tuition Amount · Itemized Corporate B2B Invoice Provided]</p>
  </div>
  <p>Hi [Manager Name],</p>
  <p>I am requesting approval to use my professional development stipend for <strong>The Agentic Architect Lab</strong>, a hands-on implementation program focused on building reliable, governed AI workflows inside our existing company tools.</p>
  <p><strong>Three direct outcomes for our team:</strong></p>
  <ul>
    <li><strong>Shipped Department Workflow:</strong> I will build a reusable Shared Context Folder (operating rules, qualification rubric, gold examples, and structured intake checklist) applied directly to our Q1 team priorities.</li>
    <li><strong>Software &amp; Token Cost Discipline:</strong> Teaches 4-lane model routing and build-vs-buy evaluation so we avoid redundant per-seat AI wrapper subscriptions.</li>
    <li><strong>Enterprise Data Governance:</strong> Implements Green / Amber / Red data classification, Zero-Data-Retention boundaries, and Draft-First human approval gates.</li>
  </ul>
  <div class="box">
    <strong>Team Multiplier Commitment:</strong> Upon completion, I will host a 20-minute internal walkthrough and share the tested Markdown templates with our team so everyone can reuse the setup immediately.
  </div>
  <p>Full 20-module syllabus and sample lessons are public at <strong>https://agenticarchitect.ai/courses</strong>. Please let me know if I have your sign-off to register.</p>
  <p>Best regards,<br /><strong>[Employee Name]</strong></p>
  <div class="footer">
    <span>Agentic Architect · Sophia Stein (Boulder, CO)</span>
    <span>https://agenticarchitect.ai/courses</span>
  </div>
</body>
</html>`

  renderHtmlToPdf(html, path.join(DOWNLOADS_DIR, 'corporate-ld-reimbursement-letter.pdf'))
}

function buildSpeakerOneSheetPdf() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  @page { size: letter; margin: 0.55in 0.65in; }
  * { box-sizing: border-box; }
  body {
    font-family: "Inter", "Liberation Sans", Arial, sans-serif;
    color: #15181E;
    line-height: 1.46;
    font-size: 9.6pt;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page { page-break-after: always; }
  .page:last-child { page-break-after: auto; }
  .bar { height: 5px; background: #1E6B52; margin-bottom: 14px; }
  .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1px solid #DCE0E6; padding-bottom: 12px; margin-bottom: 14px; }
  .eyebrow { font-size: 8pt; font-weight: 700; color: #1E6B52; text-transform: uppercase; letter-spacing: 0.09em; }
  h1 { font-size: 20pt; margin: 3px 0 2px; letter-spacing: -0.025em; }
  .sub { font-size: 9.8pt; color: #4A5160; margin: 0; }
  h2 { font-size: 11.5pt; color: #15181E; margin: 14px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #E6E9EF; letter-spacing: -0.015em; }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 12px 0; }
  .stat-card { background: #F7F8FA; border: 1px solid #DCE0E6; border-radius: 6px; padding: 10px 12px; }
  .stat-num { font-size: 11.5pt; font-weight: 700; color: #1E6B52; }
  .stat-lbl { font-size: 8.3pt; color: #4A5160; margin-top: 2px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .card { border: 1px solid #DCE0E6; border-radius: 6px; padding: 10px 12px; background: #FFFFFF; }
  .card-tag { font-size: 7.5pt; font-weight: 700; color: #1E6B52; text-transform: uppercase; letter-spacing: 0.06em; }
  .card h3 { font-size: 10pt; margin: 3px 0 5px; }
  .card p { font-size: 8.8pt; color: #4A5160; margin: 0 0 6px; }
  .outcome { font-size: 8.4pt; color: #15181E; font-weight: 600; border-top: 1px solid #EEF0F4; padding-top: 5px; }
  ul { margin: 5px 0 0 16px; padding: 0; }
  li { font-size: 8.7pt; color: #3C424F; margin: 3px 0; }
  .cta-box { margin-top: 14px; background: #F7F8FA; border: 1px solid #DCE0E6; border-left: 4px solid #1E6B52; border-radius: 6px; padding: 11px 14px; display: flex; justify-content: space-between; align-items: center; }
  .footer { margin-top: 14px; font-size: 8pt; color: #5D6472; display: flex; justify-content: space-between; }
</style>
</head>
<body>
  <div class="page">
    <div class="bar"></div>
    <div class="header">
      <div>
        <div class="eyebrow">Executive Workshops · Keynotes · University Teaching · Advisory</div>
        <h1>Sophia Stein · Agentic Architect</h1>
        <p class="sub">AI Systems Architect, Educator &amp; Advisor · Boulder, Colorado · agenticarchitect.ai</p>
      </div>
      <div style="text-align:right; font-size:8.5pt; color:#4A5160;">
        <div><strong>Web:</strong> agenticarchitect.ai/teaching</div>
        <div><strong>Inquiries:</strong> cal.com/sophia-stein/speaking</div>
      </div>
    </div>

    <p>Sophia Stein bridges rigorous systems engineering and board-level enterprise strategy so both non-technical departments and senior engineering teams ship reliable, governed AI workflows inside the accounts they already own. Her background combines <strong>Computer Science at Columbia</strong> (systems architecture), <strong>enterprise software consulting at McKinsey</strong> (unit economics &amp; operating strategy), and <strong>leading dozens of internal AI workshops across 6+ teams at Google</strong>.</p>

    <div class="stats">
      <div class="stat-card">
        <div class="stat-num">Dozens of Labs · 6+ Teams</div>
        <div class="stat-lbl">Internal cross-functional &amp; engineering AI enablement led at Google</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">3 Public Labs · 300+ Attendees</div>
        <div class="stat-lbl">Hands-on builder sessions with open-source decks, including Boulder Startup Week</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">1 of 80 · 3,000+ Submissions</div>
        <div class="stat-lbl">Selected speaker at Women Who Code on private, local, offline AI systems</div>
      </div>
    </div>

    <h2>Corporate &amp; PE Portfolio Workshop Tracks (Half-Day, Full-Day, or Virtual Intensive)</h2>
    <div class="grid-2">
      <div class="card">
        <div class="card-tag">01 · Leadership, COOs &amp; Non-Technical Teams</div>
        <h3>Navigating the Model Landscape &amp; 4-Lane Routing</h3>
        <p>Plain-English executive lab translating fast-moving model shifts into clear job-to-model routing rules while retiring redundant SaaS wrapper seats.</p>
        <div class="outcome">Deliverable: Shared team model-routing rubric &amp; 90-day rollout charter.</div>
      </div>
      <div class="card">
        <div class="card-tag">02 · Operations, Finance, Legal &amp; RevOps</div>
        <h3>Shared-Folder Workflows Every Department Can Run</h3>
        <p>Hands-on build replacing ad-hoc chat prompts with portable Markdown operating folders, structured intake skills, and 10-second Draft-First review gates.</p>
        <div class="outcome">Deliverable: Each department ships 1 live workflow on Monday bottlenecks.</div>
      </div>
      <div class="card">
        <div class="card-tag">03 · Engineering &amp; Product Organizations</div>
        <h3>Production Harnesses, Scoped MCP &amp; Binary Evals</h3>
        <p>Designing deterministic state checkpoints, 4-actor OAuth &amp; MCP permission boundaries, token circuit breakers, and 25-case golden regression suites.</p>
        <div class="outcome">Deliverable: Architecture review + reproducible evaluation suite template.</div>
      </div>
      <div class="card">
        <div class="card-tag">04 · Regulated Industries &amp; Privacy-First Firms</div>
        <h3>Zero-Retention APIs, Private Open Weights &amp; Governance</h3>
        <p>Green/Amber/Red data classification, contractual Zero-Data-Retention controls, and cloud-vs-local unified-memory TCO sizing.</p>
        <div class="outcome">Deliverable: Data-boundary policy matrix &amp; 36-month TCO model.</div>
      </div>
    </div>

    <div class="footer">
      <span>Sophia Stein · Agentic Architect Speaker &amp; Workshop Portfolio</span>
      <span>Page 1 of 2 · agenticarchitect.ai/teaching</span>
    </div>
  </div>

  <div class="page">
    <div class="bar"></div>
    <h2>Conference Keynotes &amp; Executive Offsite Briefings</h2>
    <div class="grid-2">
      <div class="card">
        <div class="card-tag">Flagship Keynote (45 to 60 Min)</div>
        <h3>Beyond Chat Tabs &amp; Fragile Wrappers: Building AI Systems Teams Actually Own</h3>
        <p>Why 90% of per-seat AI pilots stall before reaching operating margin, and the 4-layer harness (Owned Context, 80/15/5 Routing, Scoped Tools, Rung-2 Gates) high-output organizations use instead.</p>
      </div>
      <div class="card">
        <div class="card-tag">Technical &amp; Governance Keynote</div>
        <h3>The Sovereign Stack: Private Compute, Open Weights &amp; Data Custody in 2027</h3>
        <p>Grounded in Sophia's 12-chapter monograph: memory-bandwidth physics, hybrid SaaS renewal traps, and practical architectures keeping sensitive IP under firm control.</p>
      </div>
    </div>

    <h2>University Adjunct Faculty, Visiting Lecturer &amp; Executive Education Syllabi</h2>
    <p>Available for semester Adjunct / Visiting appointments, compressed MBA &amp; Executive Education intensives, and guest lectures across Business Schools and Computer Science / Engineering departments:</p>
    <div class="grid-2">
      <div class="card">
        <div class="card-tag">Business School &amp; Executive Education (8 or 15 Weeks / 2-Day Exec)</div>
        <h3>Applied AI Workflows, Model Economics &amp; Organizational Governance</h3>
        <ul>
          <li>Models vs. Apps vs. Harnesses &amp; the 20/80 Task Readiness Rubric</li>
          <li>Folder-Backed Research, Intake &amp; Operations Workflows Without Code</li>
          <li>Department Build-vs-Buy Economics, Vendor Liability &amp; Privacy Tiers</li>
          <li>Cross-Functional Capstone: Live Workflow + Human Verification Gate</li>
        </ul>
      </div>
      <div class="card">
        <div class="card-tag">Computer Science &amp; Systems Studio (15 Weeks · Grounded in Columbia CS)</div>
        <h3>Architecting Reliable &amp; Sovereign Agentic Systems</h3>
        <ul>
          <li>State-Machine Harnesses, Structured Outputs &amp; Scoped MCP Servers</li>
          <li>25-Case Binary Eval Suites, Prompt Caching &amp; Cost-Quality Pareto Routing</li>
          <li>Local Open-Weight Inference, Unified Memory &amp; Zero-Port Mesh Access</li>
          <li>Sandboxed Execution, 4-Legged Identity &amp; Failure-Mode Red-Teaming</li>
        </ul>
      </div>
    </div>

    <h2>Advisory &amp; Embedded Implementation Formats</h2>
    <div class="card" style="margin-top:6px;">
      <ul>
        <li><strong>2-Week Stack &amp; Workflow Diagnostic:</strong> Rapid audit of current AI subscriptions, Green/Amber/Red data liability, 1 working reference workflow, and a 90-day roadmap (creditable toward follow-on sprints or workshops).</li>
        <li><strong>Forward Deployed AI Sprints &amp; PE Portfolio Programs:</strong> Embedded 2-to-4 week build shadowing live operators and handing over full code, Markdown folders, and binary eval suites with zero vendor lock-in.</li>
        <li><strong>Fractional CAIO / AI CTO Retainers:</strong> Ongoing executive technical governance, hiring calibration, vendor negotiation, and architecture review (agenticarchitect.ai/fractional-ai-cto).</li>
      </ul>
    </div>

    <div class="cta-box">
      <div>
        <div style="font-weight:700; font-size:10pt; color:#15181E;">Book a 20-Minute Workshop, Speaking, Academic, or Diagnostic Call</div>
        <div style="font-size:8.6pt; color:#4A5160;">Inspect open-source lab slides at <strong>agenticarchitect.ai/bsw</strong> or schedule directly online.</div>
      </div>
      <div style="text-align:right; font-weight:700; font-size:9.5pt; color:#1E6B52;">
        cal.com/sophia-stein/speaking<br />sophia@agenticarchitect.ai
      </div>
    </div>

    <div class="footer">
      <span>Sophia Stein · Columbia CS · ex-McKinsey · Google Internal AI Labs</span>
      <span>Page 2 of 2 · agenticarchitect.ai</span>
    </div>
  </div>
</body>
</html>`

  renderHtmlToPdf(
    html,
    path.join(DOWNLOADS_DIR, 'sophia-stein-executive-speaking-and-workshops.pdf'),
  )
}

function buildMavenStorefrontPack() {
  const md = `# Maven Storefront & Lightning Lesson Copy-Paste Pack

Everything below is formatted for direct paste into **https://maven.com** (\`$0/month\` upfront cost, automatic corporate B2B L&D invoices, and built-in marketplace promotion for Free Lightning Lessons).

---

## 1. Maven Instructor Profile
- **Headline:** \`AI Systems Architect & Educator | CS at Columbia, ex-McKinsey, Led Internal AI Labs at Google\`
- **Short Bio:**
  Sophia Stein is the founder of Agentic Architect (agenticarchitect.ai) and author of *The Sovereign Stack*. Her work sits at the intersection of systems engineering and executive strategy: Computer Science at Columbia, enterprise software consulting at McKinsey, dozens of internal AI workflow workshops led across 6+ teams at Google, three live public workflow labs totaling 300+ participants (including Boulder Startup Week), and Women Who Code speaker (selected 1 of 80 from 3,000+ submissions on local, offline AI). She helps operators, VPs, and engineering teams replace scattered chat wrappers with portable folder-backed workflows, right-sized model routing, and human-reviewed safety gates.

---

## 2. Free 35-Min Lightning Lesson #1 (Target: Thu Dec 10, 2026)
- **Title:** \`Stop Paying $200/Mo for AI Wrappers: Build a 4-Lane Folder & Routing System\`
- **Subtitle:** \`How operators and leaders replace 5 disconnected chat subscriptions with 4 plain Markdown files, right-sized routing, and 10-second Draft gates.\`
- **What Students Will Learn (3 Bullets for Maven Landing Page):**
  1. **The 4-File Shared Context Folder:** How to structure \`operating-rules.md\`, qualification rubrics, gold examples, and an interview-first \`SKILL.md\` so you never re-explain your business in a blank chat tab.
  2. **The 80/15/5 Model Routing Matrix:** Exactly which weekly tasks belong on a daily folder workhorse, citation-locked search, extended frontier reasoning, or Zero-Data-Retention / local open weights.
  3. **Rung-2 Human Review Gates:** How to turn 15 minutes of manual blank-page writing into a 10-second human sign-off in Gmail or Docs with zero reputational blast radius.

---

## 3. Free 35-Min Lightning Lesson #2 (Target: Thu Dec 17, 2026)
- **Title:** \`Why 90% of Team AI Trainings Fail by Friday (And the 3-File Folder Fix)\`
- **Subtitle:** \`Lessons from leading dozens of internal AI labs across 6+ teams at Google and 300+ live workshop participants.\`
- **What Students Will Learn:**
  1. Why generic "prompt engineering" slide decks evaporate within 48 hours and cause quiet productivity hoarding.
  2. Live screen-share build: converting one messy department workflow into a shared team context folder in 18 minutes.
  3. Governance before Q1 renewals: enforcing Green / Amber / Red data tiers so staff stop pasting confidential files into unvetted browser wrappers.

---

## 4. Flagship 4-Week Live Founding Cohort (Target Kickoff: Mid-January 2027)
- **Course Title:** \`Applied AI Workflow Architecture: Claude Cowork OS & Owned Team Systems\`
- **Pacing:** \`4 Weeks · Four 75-Minute Live Build Labs + Office Hours + Reusable Markdown Vault\`
- **Who It Is For:** Operations leaders, Chiefs of Staff, Product Managers, Founders, VPs, and technical leads who want working, governed AI workflows rather than toy chat prompts.
- **4-Week Live Curriculum:**
  - **Week 1:** Architecture of the 4-File Shared Context Folder & Interview-First Intake Skills
  - **Week 2:** 4-Lane Model Routing, Green/Amber/Red Data Governance & Safe Desktop Connectors (MCP)
  - **Week 3:** Shipping Your Back-Office Loops (Pre-Call Dossiers, 4-Bucket Draft-First Inbox & Scope Extraction)
  - **Week 4:** Team Rollout, 25-Case Pass/Fail Regression Checks & Retiring Redundant Wrapper Spend
- **Corporate L&D Reimbursement Link to Paste in Welcome Note:**
  \`https://agenticarchitect.ai/downloads/corporate-ld-reimbursement-letter.pdf\`
`
  fs.mkdirSync(MAVEN_DIR, { recursive: true })
  fs.writeFileSync(path.join(MAVEN_DIR, 'maven-launch-pack.md'), md, 'utf8')
}

export async function buildAllAssets() {
  fs.mkdirSync(LINKEDIN_DIR, { recursive: true })
  await buildLinkedInBanner()
  buildCarousels()
  buildLdReimbursementAssets()
  buildSpeakerOneSheetPdf()
  buildMavenStorefrontPack()
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildAllAssets()
    .then(() => console.log('[build-launch-and-pdf-assets] Built LinkedIn banner, 2 PDF carousels, L&D PDF+MD, 2-page Speaker PDF, and Maven pack.'))
    .catch(err => {
      console.error(err)
      process.exit(1)
    })
}
