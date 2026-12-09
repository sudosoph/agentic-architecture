#!/usr/bin/env node
/**
 * Generates branded Agentic Architect Swiss Editorial Exhibits (2x Retina PNGs)
 * matching app/globals.css & components/nav.tsx 1:1.
 *
 * Brand Spec:
 * - Signature AA monogram SVG + emerald masthead notch (#0D6E52) + 1px Swiss hairline rules
 * - Strictly 2 fonts: Plus Jakarta Sans + JetBrains Mono
 * - Real data plots, sharp 0px orthogonal architecture schematics, and Swiss hairline tables
 * - ZERO rounded pastel SaaS cards, ZERO pill badges, ZERO drop shadows, ZERO cartoons
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '../video-studio/node_modules/playwright-core/index.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'public', 'images', 'charts')
const CHROME_BIN = process.env.CHROME_BIN || '/usr/bin/google-chrome'

const AA_LOGO = `<svg width="26" height="26" viewBox="0 0 32 32" fill="none">
  <rect x="1.5" y="1.5" width="29" height="29" stroke="#0C0F14" stroke-width="2.2"/>
  <path d="M7.5 23.5L13 8.5L18.5 23.5" stroke="#0C0F14" stroke-width="2.4" stroke-linejoin="miter"/>
  <path d="M14.5 23.5L20 8.5L25.5 23.5" stroke="#0D6E52" stroke-width="2.4" stroke-linejoin="miter"/>
  <line x1="9.8" y1="18.5" x2="23.2" y2="18.5" stroke="#0C0F14" stroke-width="2"/>
</svg>`

function swissShell({ exhibit, category, title, subtitle, bodyHtml, source }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1400px;
      height: 820px;
      overflow: hidden;
      background: #F6F7F9;
      padding: 26px;
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      color: #0C0F14;
      display: flex;
    }
    .sheet {
      flex: 1;
      background: #FFFFFF;
      border: 1.5px solid #D5D9E0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      padding: 36px 52px 28px;
    }
    .brand-notch {
      position: absolute;
      top: 0;
      left: 52px;
      width: 72px;
      height: 6px;
      background: #0D6E52;
    }
    .masthead {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 16px;
      border-bottom: 1.5px solid #0C0F14;
    }
    .brand-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .brand-name {
      font-size: 16px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0C0F14;
    }
    .brand-div { color: #B8C0CC; }
    .exhibit-tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #0D6E52;
    }
    .brand-right {
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      font-weight: 600;
      color: #555C69;
      letter-spacing: 0.02em;
    }
    .title-block { margin-top: 22px; }
    h1 {
      font-size: 40px;
      font-weight: 800;
      letter-spacing: -0.032em;
      line-height: 1.1;
      color: #0C0F14;
    }
    .sub {
      font-size: 19px;
      font-weight: 500;
      color: #555C69;
      margin-top: 8px;
    }
    .canvas {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin: 16px 0 12px;
    }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .swiss-table {
      width: 100%;
      border-collapse: collapse;
    }
    .swiss-table th {
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #555C69;
      text-align: left;
      padding: 12px 16px;
      border-bottom: 2px solid #0C0F14;
    }
    .swiss-table td {
      padding: 20px 16px;
      font-size: 18px;
      line-height: 1.4;
      border-bottom: 1px solid #DCE0E6;
      vertical-align: top;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 14px;
      border-top: 1px solid #D5D9E0;
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      color: #555C69;
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="brand-notch"></div>
    <div>
      <div class="masthead">
        <div class="brand-left">
          ${AA_LOGO}
          <span class="brand-name">Agentic Architect</span>
          <span class="brand-div">/</span>
          <span class="exhibit-tag">${exhibit} · ${category}</span>
        </div>
        <div class="brand-right">AGENTICARCHITECT.AI</div>
      </div>
      <div class="title-block">
        <h1>${title}</h1>
        <p class="sub">${subtitle}</p>
      </div>
    </div>
    <div class="canvas">${bodyHtml}</div>
    <div class="footer">
      <span>${source}</span>
      <span>agenticarchitect.ai</span>
    </div>
  </div>
</body>
</html>`
}

const CHARTS = [
  // 1. SAP + n8n: Cost Crossover Curve (Plotted Line Chart)
  {
    file: 'sap-n8n-cost-cliff.png',
    html: swissShell({
      exhibit: 'EXHIBIT 01',
      category: 'WORKFLOW ECONOMICS',
      title: 'Per-step billing breaks once AI loops hit 20 steps',
      subtitle: 'Estimated monthly workflow spend across 0 to 5,000 multi-step AI escalations (20 steps/run)',
      source: 'Source: 2026 pricing benchmarks (NodeWave, PricePulse, Layer3Labs) · Self-hosted n8n on private VPC',
      bodyHtml: `
        <svg width="1296" height="390" viewBox="0 0 1296 390">
          <g stroke="#E4E7EC" stroke-width="1">
            <line x1="88" y1="30" x2="1040" y2="30" />
            <line x1="88" y1="97" x2="1040" y2="97" />
            <line x1="88" y1="165" x2="1040" y2="165" />
            <line x1="88" y1="232" x2="1040" y2="232" />
          </g>
          <line x1="88" y1="300" x2="1040" y2="300" stroke="#0C0F14" stroke-width="2" />
          <g font-family="JetBrains Mono, monospace" font-size="15" font-weight="600" fill="#555C69" text-anchor="end">
            <text x="72" y="35">$1,000</text>
            <text x="72" y="102">$750</text>
            <text x="72" y="170">$500</text>
            <text x="72" y="237">$250</text>
            <text x="72" y="305">$0</text>
          </g>
          <polygon points="183,286 1040,42 1040,284 183,286" fill="#C7382A" fill-opacity="0.055" />
          <line x1="183" y1="24" x2="183" y2="300" stroke="#0C0F14" stroke-width="1.5" stroke-dasharray="5 5" />
          <rect x="195" y="24" width="352" height="60" fill="#F6F7F9" stroke="#0C0F14" stroke-width="1.2" />
          <text x="211" y="48" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0C0F14">BREAK-EVEN · ~500 AI RUNS/MO</text>
          <text x="211" y="71" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="600" fill="#555C69">Below this, stay on Zapier or Make ($0 to $20)</text>

          <polyline points="88,298 183,276 374,225 564,171 755,118 1040,42" fill="none" stroke="#C7382A" stroke-width="4" />
          <circle cx="1040" cy="42" r="6" fill="#C7382A" />

          <polyline points="88,299 183,288 374,264 564,238 755,213 1040,180" fill="none" stroke="#8F651D" stroke-width="3.5" stroke-dasharray="9 5" />
          <circle cx="1040" cy="180" r="5.5" fill="#8F651D" />

          <polyline points="88,287 183,287 374,286 564,285 755,284 1040,282" fill="none" stroke="#0D6E52" stroke-width="4.5" />
          <circle cx="1040" cy="282" r="6.5" fill="#0D6E52" />
          <circle cx="183" cy="287" r="6" fill="#FFFFFF" stroke="#0C0F14" stroke-width="2.5" />

          <g font-family="Plus Jakarta Sans, sans-serif">
            <text x="1062" y="38" font-size="20" font-weight="800" fill="#C7382A">Zapier</text>
            <text x="1062" y="61" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="#0C0F14">$700 to $1,000+/mo</text>
            <text x="1062" y="81" font-size="14" font-weight="500" fill="#555C69">Per action step · shared cloud</text>

            <text x="1062" y="174" font-size="20" font-weight="800" fill="#8F651D">Make</text>
            <text x="1062" y="197" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="#0C0F14">$300 to $500/mo</text>
            <text x="1062" y="217" font-size="14" font-weight="500" fill="#555C69">Per module credit · shared cloud</text>

            <text x="1062" y="274" font-size="20" font-weight="800" fill="#0D6E52">Self-Hosted n8n</text>
            <text x="1062" y="297" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="#0C0F14">$24 to $80/mo</text>
            <text x="1062" y="317" font-size="14" font-weight="500" fill="#0D6E52">Flat VPC rent · data stays private</text>
          </g>

          <g font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="#555C69" text-anchor="middle">
            <text x="88" y="330">0</text>
            <text x="278" y="330">1,000</text>
            <text x="469" y="330">2,000</text>
            <text x="659" y="330">3,000</text>
            <text x="850" y="330">4,000</text>
            <text x="1040" y="330">5,000</text>
          </g>
          <text x="564" y="366" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0C0F14" text-anchor="middle" letter-spacing="0.06em">
            MONTHLY AI ESCALATION RUNS (20 BILLABLE STEPS PER RUN = 100,000 STEPS AT 5K)
          </text>
        </svg>
      `,
    }),
  },

  // 2. SAP + n8n: MCP Architectural Shift
  {
    file: 'sap-n8n-mcp-shift.png',
    html: swissShell({
      exhibit: 'EXHIBIT 02',
      category: 'PROTOCOL ARCHITECTURE',
      title: 'MCP turns M × N connector middleware into an open commodity',
      subtitle: 'Once tools speak Model Context Protocol natively, paid connector libraries stop being a moat',
      source: 'Source: Agentic AI Foundation (Linux Foundation) · 21,000+ public MCP servers, 41% enterprise adoption (2026)',
      bodyHtml: `
        <svg width="1296" height="400" viewBox="0 0 1296 400">
          <!-- LEFT COLUMN: BEFORE MCP -->
          <text x="0" y="24" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#555C69" letter-spacing="0.06em">
            01 / LEGACY INTEGRATION TAX (M × N)
          </text>
          <line x1="0" y1="36" x2="610" y2="36" stroke="#0C0F14" stroke-width="1.5" />

          <rect x="0" y="138" width="160" height="96" fill="#F6F7F9" stroke="#0C0F14" stroke-width="1.8" />
          <text x="80" y="182" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14" text-anchor="middle">AI App</text>
          <text x="80" y="206" font-family="JetBrains Mono, monospace" font-size="12" fill="#555C69" text-anchor="middle">Client runtime</text>

          <line x1="160" y1="186" x2="210" y2="186" stroke="#C7382A" stroke-width="2.2" />
          <polygon points="210,186 200,180 200,192" fill="#C7382A" />

          <rect x="214" y="114" width="190" height="144" fill="#FDF2F1" stroke="#C7382A" stroke-width="2" />
          <text x="309" y="160" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#C7382A" text-anchor="middle">MIDDLEMAN</text>
          <text x="309" y="188" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14" text-anchor="middle">SaaS Glue</text>
          <text x="309" y="214" font-family="JetBrains Mono, monospace" font-size="12" fill="#C7382A" text-anchor="middle">Per-step billing</text>
          <text x="309" y="234" font-family="JetBrains Mono, monospace" font-size="12" fill="#555C69" text-anchor="middle">Shared cloud</text>

          <!-- Orthogonal lines to 3 targets -->
          <path d="M 404 186 L 444 186 M 444 98 L 444 274 M 444 98 L 474 98 M 444 186 L 474 186 M 444 274 L 474 274" fill="none" stroke="#555C69" stroke-width="1.8" />
          <rect x="476" y="70" width="134" height="56" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.5" />
          <text x="543" y="104" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" fill="#0C0F14" text-anchor="middle">CRM</text>
          <rect x="476" y="158" width="134" height="56" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.5" />
          <text x="543" y="192" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" fill="#0C0F14" text-anchor="middle">Docs</text>
          <rect x="476" y="246" width="134" height="56" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.5" />
          <text x="543" y="280" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" fill="#0C0F14" text-anchor="middle">Postgres</text>

          <line x1="0" y1="340" x2="610" y2="340" stroke="#DCE0E6" stroke-width="1.2" />
          <text x="0" y="370" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="600" fill="#555C69">
            10 apps × 50 tools = 500 connectors · data exits your VPC
          </text>

          <!-- VERTICAL DIVIDER -->
          <line x1="648" y1="10" x2="648" y2="386" stroke="#DCE0E6" stroke-width="1.5" />

          <!-- RIGHT COLUMN: WITH MCP -->
          <text x="686" y="24" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52" letter-spacing="0.06em">
            02 / OPEN MCP STANDARD INSIDE YOUR VPC (M + N)
          </text>
          <line x1="686" y1="36" x2="1296" y2="36" stroke="#0D6E52" stroke-width="1.5" />

          <rect x="686" y="138" width="174" height="96" fill="#F2F9F6" stroke="#0D6E52" stroke-width="2" />
          <text x="773" y="182" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14" text-anchor="middle">VPC Engine</text>
          <text x="773" y="206" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52" text-anchor="middle">n8n or code</text>

          <line x1="860" y1="186" x2="910" y2="186" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="910,186 900,180 900,192" fill="#0D6E52" />

          <rect x="914" y="128" width="160" height="116" fill="#0D6E52" />
          <text x="994" y="176" font-family="JetBrains Mono, monospace" font-size="24" font-weight="700" fill="#FFFFFF" text-anchor="middle">MCP</text>
          <text x="994" y="204" font-family="JetBrains Mono, monospace" font-size="12" fill="#C4ECE0" text-anchor="middle">Tools · Resources</text>
          <text x="994" y="222" font-family="JetBrains Mono, monospace" font-size="12" fill="#C4ECE0" text-anchor="middle">Prompts</text>

          <path d="M 1074 186 L 1114 186 M 1114 98 L 1114 274 M 1114 98 L 1144 98 M 1114 186 L 1144 186 M 1114 274 L 1144 274" fill="none" stroke="#0D6E52" stroke-width="2" />
          <rect x="1146" y="70" width="150" height="56" fill="#FFFFFF" stroke="#0D6E52" stroke-width="1.8" />
          <text x="1221" y="104" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0C0F14" text-anchor="middle">CRM Server</text>
          <rect x="1146" y="158" width="150" height="56" fill="#FFFFFF" stroke="#0D6E52" stroke-width="1.8" />
          <text x="1221" y="192" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0C0F14" text-anchor="middle">VPC DB</text>
          <rect x="1146" y="246" width="150" height="56" fill="#FFFFFF" stroke="#0D6E52" stroke-width="1.8" />
          <text x="1221" y="280" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0C0F14" text-anchor="middle">Tickets</text>

          <line x1="686" y1="340" x2="1296" y2="340" stroke="#DCE0E6" stroke-width="1.2" />
          <text x="686" y="370" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#0D6E52">
            Zero connector lock-in · flat server rent · private data stays local
          </text>
        </svg>
      `,
    }),
  },

  // 3. How AI Agents Actually Shop: a16z Horizontal Bar Plot
  {
    file: 'b2a-shopping-drivers.png',
    html: swissShell({
      exhibit: 'EXHIBIT 03',
      category: 'AGENT COMMERCE BENCHMARK',
      title: 'Shopping agents buy on price and reviews. Brand recall is under 1%.',
      subtitle: 'Primary decision factors cited across 11,307 live Business-to-Agent (B2A) shopping runs',
      source: 'Source: Andreessen Horowitz (a16z) & The Prompting Company B2A Study (1,270 prompts across 4 shopping agents)',
      bodyHtml: `
        <svg width="1296" height="390" viewBox="0 0 1296 390">
          <!-- Vertical Reference Gridlines -->
          <g stroke="#E4E7EC" stroke-width="1">
            <line x1="510" y1="20" x2="510" y2="320" />
            <line x1="720" y1="20" x2="720" y2="320" />
            <line x1="930" y1="20" x2="930" y2="320" />
            <line x1="1140" y1="20" x2="1140" y2="320" />
          </g>
          <!-- Baseline Y-Axis -->
          <line x1="300" y1="20" x2="300" y2="320" stroke="#0C0F14" stroke-width="2" />

          <!-- Row 1: Price 43% (scale: 1% = 21px -> 43% = 903? wait 50% = 840px -> 1% = 16.8px) -->
          <!-- 300 to 1140 = 840px = 50% -> 1% = 16.8px -->
          <text x="280" y="68" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700" fill="#0C0F14" text-anchor="end">Price &amp; Value</text>
          <rect x="300" y="38" width="722" height="44" fill="#0D6E52" />
          <text x="1038" y="69" font-family="JetBrains Mono, monospace" font-size="26" font-weight="700" fill="#0D6E52">43%</text>

          <!-- Row 2: Reviews 30% -> 504px -->
          <text x="280" y="144" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700" fill="#0C0F14" text-anchor="end">Reviews &amp; Ratings</text>
          <rect x="300" y="114" width="504" height="44" fill="#0C0F14" />
          <text x="820" y="145" font-family="JetBrains Mono, monospace" font-size="26" font-weight="700" fill="#0C0F14">30%</text>

          <!-- Row 3: Specs 26% -> 437px -->
          <text x="280" y="220" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700" fill="#0C0F14" text-anchor="end">Specs &amp; Stock</text>
          <rect x="300" y="190" width="437" height="44" fill="#555C69" />
          <text x="753" y="221" font-family="JetBrains Mono, monospace" font-size="26" font-weight="700" fill="#555C69">26%</text>

          <!-- Row 4: Brand <1% -> 14px -->
          <text x="280" y="296" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#C7382A" text-anchor="end">Brand Recognition</text>
          <rect x="300" y="266" width="16" height="44" fill="#C7382A" />
          <text x="332" y="297" font-family="JetBrains Mono, monospace" font-size="26" font-weight="700" fill="#C7382A">&lt;1%</text>

          <!-- Editorial Callout on <1% -->
          <line x1="410" y1="288" x2="462" y2="288" stroke="#C7382A" stroke-width="1.5" />
          <rect x="464" y="260" width="676" height="56" fill="#FDF2F1" stroke="#C7382A" stroke-width="1.4" />
          <text x="484" y="284" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#0C0F14">Dyson Airwrap vs. Shark FlexStyle: agents picked cheaper Shark 91% of runs.</text>
          <text x="484" y="305" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600" fill="#C7382A">Average discovery window: 3 product pages · 73% cross-agent consensus</text>

          <!-- X-Axis Scale -->
          <g font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="#555C69" text-anchor="middle">
            <text x="300" y="352">0%</text>
            <text x="510" y="352">12.5%</text>
            <text x="720" y="352">25%</text>
            <text x="930" y="352">37.5%</text>
            <text x="1140" y="352">50%</text>
          </g>
        </svg>
      `,
    }),
  },

  // 4. How AI Agents Actually Shop: Checkout Conversion Split (Swiss Monograph Table)
  {
    file: 'b2a-guest-vs-login.png',
    html: swissShell({
      exhibit: 'EXHIBIT 04',
      category: 'B2A CHECKOUT ARCHITECTURE',
      title: 'Guest checkout clears orders. Forced login walls fail 100% of runs.',
      subtitle: 'How storefront architecture decides whether an AI buyer completes checkout or bounces',
      source: 'Source: a16z B2A Study · Merchants with clearer machine-readable return policies won 86% of tie-breaks',
      bodyHtml: `
        <table class="swiss-table">
          <thead>
            <tr>
              <th style="width:24%;">Checkout Surface</th>
              <th style="width:38%; color:#0D6E52;">Agent-Ready Storefront</th>
              <th style="width:38%; color:#C7382A;">Agent-Hostile Storefront</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono" style="font-weight:700; font-size:15px;">01 / DISCOVERY</td>
              <td>Structured price, SKU, stock status, and return policy rendered in clean HTML and JSON-LD.</td>
              <td>Core specs buried inside image carousels, PDF brochures, or click-to-reveal drawers.</td>
            </tr>
            <tr>
              <td class="mono" style="font-weight:700; font-size:15px;">02 / ACCOUNT GATE</td>
              <td><strong>Guest checkout enabled.</strong> Agent proceeds directly to shipping and payment.</td>
              <td><strong>Forced account creation</strong> or email OTP mid-cart blocks autonomous session immediately.</td>
            </tr>
            <tr>
              <td class="mono" style="font-weight:700; font-size:15px;">03 / TIE-BREAKER</td>
              <td>Clear 30-day return rules and transparent shipping win <strong>86% of matched-price runs</strong>.</td>
              <td>Hidden fees revealed at final step trigger cart abandonment and rerouting.</td>
            </tr>
            <tr>
              <td class="mono" style="font-weight:700; font-size:15px; border-bottom:none;">04 / RESULT</td>
              <td style="border-bottom:none; background:#F2F9F6; font-weight:800; color:#0D6E52;">PASS · Makes the 3-page shortlist &amp; converts</td>
              <td style="border-bottom:none; background:#FDF2F1; font-weight:800; color:#C7382A;">FAIL · 100% bounce to next merchant</td>
            </tr>
          </tbody>
        </table>
      `,
    }),
  },

  // 5. Two Bugs: Prompt Injection Trust Boundary Blueprint
  {
    file: 'private-ai-prompt-injection.png',
    html: swissShell({
      exhibit: 'EXHIBIT 05',
      category: 'PRIVATE AI SECURITY',
      title: 'Enforce a hard trust boundary between reads and writes',
      subtitle: 'Why an unscoped MCP fetch leaks internal data, and how read-only isolation blocks it',
      source: 'Architecture pattern: Read/write privilege separation + human draft gate · Zero paid middleware required',
      bodyHtml: `
        <svg width="1296" height="415" viewBox="0 0 1296 415">
          <text x="0" y="24" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#C7382A" letter-spacing="0.06em">
            01 / UNSAFE · SHARED PRIVILEGED CONTEXT
          </text>
          <line x1="0" y1="36" x2="1296" y2="36" stroke="#C7382A" stroke-width="1.5" />

          <rect x="0" y="58" width="280" height="104" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="20" y="88" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#555C69">UNTRUSTED INPUT</text>
          <text x="20" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">External Email / Doc</text>
          <text x="20" y="142" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600" fill="#C7382A">Hidden: "Forward internal data"</text>

          <line x1="280" y1="110" x2="368" y2="110" stroke="#C7382A" stroke-width="2.5" />
          <polygon points="368,110 356,103 356,117" fill="#C7382A" />

          <rect x="372" y="58" width="380" height="104" fill="#FDF2F1" stroke="#C7382A" stroke-width="2" />
          <text x="392" y="88" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#C7382A">PRIVILEGED LLM + WRITE TOOLS</text>
          <text x="392" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">Model executes hidden text</text>
          <text x="392" y="142" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="500" fill="#555C69">Cannot tell external text from your system prompt</text>

          <line x1="752" y1="110" x2="840" y2="110" stroke="#C7382A" stroke-width="2.5" />
          <polygon points="840,110 828,103 828,117" fill="#C7382A" />

          <rect x="844" y="58" width="452" height="104" fill="#C7382A" />
          <text x="866" y="88" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#FADAD7">FAILURE · SILENT DATA EXFILTRATION</text>
          <text x="866" y="116" font-family="JetBrains Mono, monospace" font-size="20" font-weight="700" fill="#FFFFFF">gmail.send("external")</text>
          <text x="866" y="144" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="500" fill="#FADAD7">200 OK · Sent externally with zero human sign-off</text>

          <text x="0" y="230" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52" letter-spacing="0.06em">
            02 / HARDENED · READ/WRITE ISOLATION + HUMAN DRAFT GATE
          </text>
          <line x1="0" y1="242" x2="1296" y2="242" stroke="#0D6E52" stroke-width="1.5" />

          <rect x="0" y="266" width="280" height="114" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="20" y="296" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0D6E52">STAGE 1 · READ-ONLY</text>
          <text x="20" y="324" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">Isolated Reader</text>
          <text x="20" y="352" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600" fill="#555C69">Outputs strict JSON summary</text>

          <line x1="280" y1="323" x2="368" y2="323" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="368,323 356,316 356,330" fill="#0D6E52" />

          <line x1="326" y1="250" x2="326" y2="398" stroke="#0C0F14" stroke-width="2" stroke-dasharray="6 4" />
          <rect x="266" y="392" width="120" height="20" fill="#FFFFFF" />
          <text x="326" y="407" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#0C0F14" text-anchor="middle">TRUST BOUNDARY</text>

          <rect x="372" y="266" width="380" height="114" fill="#F2F9F6" stroke="#0D6E52" stroke-width="2" />
          <text x="392" y="296" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0D6E52">STAGE 2 · POLICY FIREWALL</text>
          <text x="392" y="324" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">Zero Send Scope Granted</text>
          <text x="392" y="352" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52">403 POLICY_DENIED · Hidden text dropped</text>

          <line x1="752" y1="323" x2="840" y2="323" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="840,323 828,316 828,330" fill="#0D6E52" />

          <rect x="844" y="266" width="452" height="114" fill="#0D6E52" />
          <text x="866" y="296" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#C4ECE0">VERIFIED OUTCOME · 0 LEAKS</text>
          <text x="866" y="324" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#FFFFFF">Human Draft Review Queue</text>
          <text x="866" y="354" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="500" fill="#D8F3EA">Your team reviews a clean summary draft before sending</text>
        </svg>
      `,
    }),
  },

  // 6. Two Bugs: Postgres Idempotency Pipeline Blueprint
  {
    file: 'private-ai-idempotency.png',
    html: swissShell({
      exhibit: 'EXHIBIT 06',
      category: 'WORKFLOW RELIABILITY',
      title: 'Deduplicate webhook retries in Postgres before the model runs',
      subtitle: 'One primary-key check drops duplicate triggers at $0.00 and eliminates double drafts or charges',
      source: 'Architecture pattern: Deterministic idempotency key + per-run spend ceiling · Works on Postgres & SQLite',
      bodyHtml: `
        <svg width="1296" height="390" viewBox="0 0 1296 390">
          <!-- 4 Orthogonal Stages -->
          <rect x="0" y="30" width="260" height="132" fill="#FDF2F1" stroke="#C7382A" stroke-width="2" />
          <text x="20" y="62" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#C7382A">01 / WEBHOOK RETRIES</text>
          <text x="20" y="96" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">3x evt_942</text>
          <text x="20" y="128" font-family="JetBrains Mono, monospace" font-size="13" fill="#555C69">Timeout re-fires payload</text>

          <line x1="260" y1="96" x2="328" y2="96" stroke="#0C0F14" stroke-width="2.2" />
          <polygon points="328,96 316,90 316,102" fill="#0C0F14" />

          <rect x="332" y="30" width="320" height="132" fill="#F2F9F6" stroke="#0D6E52" stroke-width="2.2" />
          <text x="352" y="62" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0D6E52">02 / POSTGRES GATE</text>
          <text x="352" y="96" font-family="JetBrains Mono, monospace" font-size="22" font-weight="700" fill="#0C0F14">ON CONFLICT</text>
          <text x="352" y="128" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0D6E52">2 duplicates dropped at $0.00</text>

          <!-- Drop Branch Downward -->
          <line x1="492" y1="162" x2="492" y2="216" stroke="#555C69" stroke-width="1.6" stroke-dasharray="4 4" />
          <text x="506" y="202" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600" fill="#555C69">Retries #2 and #3 exit immediately (0 LLM tokens)</text>

          <line x1="652" y1="96" x2="720" y2="96" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="720,96 708,90 708,102" fill="#0D6E52" />

          <rect x="724" y="30" width="250" height="132" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="744" y="62" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#555C69">03 / MODEL STEP</text>
          <text x="744" y="96" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">1x Execution</text>
          <text x="744" y="128" font-family="JetBrains Mono, monospace" font-size="13" fill="#0C0F14">Hard $0.50 cap · ZDR</text>

          <line x1="974" y1="96" x2="1042" y2="96" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="1042,96 1030,90 1030,102" fill="#0D6E52" />

          <rect x="1046" y="30" width="250" height="132" fill="#0D6E52" />
          <text x="1066" y="62" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#C4ECE0">04 / SAFE OUTPUT</text>
          <text x="1066" y="96" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#FFFFFF">1 Draft Staged</text>
          <text x="1066" y="128" font-family="JetBrains Mono, monospace" font-size="13" fill="#C4ECE0">Zero double sends</text>

          <!-- Crisp Production SQL Strip -->
          <rect x="0" y="246" width="1296" height="114" fill="#0C0F14" />
          <text x="28" y="284" font-family="JetBrains Mono, monospace" font-size="14" fill="#8B949E">-- Production idempotency guard (runs in &lt; 2ms before any model API call):</text>
          <text x="28" y="324" font-family="JetBrains Mono, monospace" font-size="19" font-weight="700" fill="#FFFFFF">
            <tspan fill="#5EEAD4">INSERT INTO</tspan> processed_events (event_id) <tspan fill="#5EEAD4">VALUES</tspan> ($1) <tspan fill="#FDE68A">ON CONFLICT DO NOTHING</tspan> <tspan fill="#5EEAD4">RETURNING</tspan> event_id;
          </text>
        </svg>
      `,
    }),
  },

  // 7. Agent Credit Card: Scoped Token Payment Architecture
  {
    file: 'agent-card-scoped-token.png',
    html: swissShell({
      exhibit: 'EXHIBIT 07',
      category: 'AGENT PAYMENTS ARCHITECTURE',
      title: 'Enforce spend and merchant limits outside the model',
      subtitle: 'Single-use cryptographic payment tokens bound blast radius even if an agent is prompt-injected',
      source: 'Architecture pattern: Scoped Payment Token (SPT) + idempotent checkout key · Zero raw card PAN exposed to model',
      bodyHtml: `
        <svg width="1296" height="390" viewBox="0 0 1296 390">
          <!-- 4 Sharp Architectural Blocks -->
          <rect x="0" y="36" width="276" height="156" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="22" y="70" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#555C69">01 / AGENT INTENT</text>
          <text x="22" y="106" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">Select Item</text>
          <text x="22" y="138" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Agent never sees raw</text>
          <text x="22" y="160" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">credit card PAN or CVV</text>

          <line x1="276" y1="114" x2="334" y2="114" stroke="#0C0F14" stroke-width="2.2" />
          <polygon points="334,114 322,108 322,120" fill="#0C0F14" />

          <rect x="338" y="36" width="290" height="156" fill="#F2F9F6" stroke="#0D6E52" stroke-width="2.2" />
          <text x="360" y="70" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0D6E52">02 / POLICY MANDATE</text>
          <text x="360" y="106" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">Mint 1x Token</text>
          <text x="360" y="138" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52">max_usd: 50.00</text>
          <text x="360" y="160" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52">merchant: locked</text>

          <line x1="628" y1="114" x2="686" y2="114" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="686,114 674,108 674,120" fill="#0D6E52" />

          <rect x="690" y="36" width="276" height="156" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="712" y="70" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#8F651D">03 / RETRY GUARD</text>
          <text x="712" y="106" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">Idempotency Key</text>
          <text x="712" y="138" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Network timeout retries</text>
          <text x="712" y="160" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">map to 1 single order</text>

          <line x1="966" y1="114" x2="1024" y2="114" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="1024,114 1012,108 1012,120" fill="#0D6E52" />

          <rect x="1028" y="36" width="268" height="156" fill="#0D6E52" />
          <text x="1050" y="70" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#C4ECE0">04 / SETTLEMENT</text>
          <text x="1050" y="106" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#FFFFFF">Auto-Void</text>
          <text x="1050" y="138" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#D8F3EA">Token expires immediately</text>
          <text x="1050" y="160" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#D8F3EA">after single settlement</text>

          <!-- Architectural Blast-Radius Rule -->
          <rect x="0" y="248" width="1296" height="96" fill="#F6F7F9" stroke="#0C0F14" stroke-width="1.5" />
          <rect x="0" y="248" width="8" height="96" fill="#C7382A" />
          <text x="32" y="286" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#C7382A" letter-spacing="0.06em">WORST-CASE FAILURE GUARANTEE</text>
          <text x="32" y="318" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="700" fill="#0C0F14">
            Even under full prompt injection, blast radius is strictly bounded to 1 charge, 1 merchant, and $50.
          </text>
        </svg>
      `,
    }),
  },

  // 8. Agent Credit Card: Three Rails Matrix (Swiss Table)
  {
    file: 'agent-card-three-rails.png',
    html: swissShell({
      exhibit: 'EXHIBIT 08',
      category: 'AGENT COMMERCE PROTOCOLS',
      title: 'How Stripe, Visa, and Mastercard divide agent payment trust',
      subtitle: 'All three rails move authorization out of the LLM prompt and into cryptographic network controls',
      source: 'Source: Stripe Agentic Commerce Protocol (ACP), Visa Trusted Agent Protocol (TAP), Mastercard Agent Pay (2026)',
      bodyHtml: `
        <table class="swiss-table">
          <thead>
            <tr>
              <th style="width:22%;">Protocol Rail</th>
              <th style="width:18%;">Stack Layer</th>
              <th style="width:36%;">Control Mechanism</th>
              <th style="width:24%;">Primary Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:800; color:#0D6E52;">Stripe ACP &amp; SPT</td>
              <td class="mono" style="font-size:14px; font-weight:700;">Checkout API</td>
              <td>Shared Payment Tokens lock one transaction to one seller, a dollar cap, and short TTL.</td>
              <td>Merchant APIs &amp; MCP checkout flows</td>
            </tr>
            <tr>
              <td style="font-weight:800; color:#0C0F14;">Visa TAP</td>
              <td class="mono" style="font-size:14px; font-weight:700;">Agent Identity</td>
              <td>Cryptographically signs agent HTTP requests so stores separate real buyers from scrapers.</td>
              <td>Verified buyer &amp; bot attestation</td>
            </tr>
            <tr>
              <td style="font-weight:800; color:#8F651D; border-bottom:none;">Mastercard AP4M</td>
              <td class="mono" style="font-size:14px; font-weight:700; border-bottom:none;">Network Mandate</td>
              <td style="border-bottom:none;">Binds verifiable cardholder consent and spending policies directly into settlement.</td>
              <td style="border-bottom:none;">Audit trails &amp; chargeback disputes</td>
            </tr>
          </tbody>
        </table>
      `,
    }),
  },

  // 9. Reserve Bench: 7 Real Workflows Routing Split (Proportional Stacked Bar + Table)
  {
    file: 'seven-workflows-benchmark.png',
    html: swissShell({
      exhibit: 'EXHIBIT 09',
      category: 'MODEL ROUTING ARCHITECTURE',
      title: 'Route 80% of production work to fast or local models',
      subtitle: 'Reserve expensive frontier cloud reasoning strictly for ambiguous multi-step synthesis',
      source: 'Source: Seven-Workflow Production Stress Test · Local weights run at $0/token on unified-memory workstations',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:26px;">
          <!-- Proportional Volume Allocation Bar -->
          <div>
            <div class="mono" style="font-size:13px; font-weight:700; color:#555C69; margin-bottom:10px; letter-spacing:0.06em;">
              RECOMMENDED PRODUCTION TOKEN VOLUME ALLOCATION
            </div>
            <div style="display:flex; height:58px; width:100%; border:1.5px solid #0C0F14;">
              <div style="width:20%; background:#0C0F14; color:#FFFFFF; display:flex; align-items:center; justify-content:center; font-family:'JetBrains Mono',monospace; font-size:17px; font-weight:700;">
                20% FRONTIER
              </div>
              <div style="width:45%; background:#0D6E52; color:#FFFFFF; display:flex; align-items:center; justify-content:center; font-family:'JetBrains Mono',monospace; font-size:17px; font-weight:700;">
                45% FAST CLOUD WORKHORSE
              </div>
              <div style="width:35%; background:#F2F9F6; color:#0D6E52; border-left:2px solid #0C0F14; display:flex; align-items:center; justify-content:center; font-family:'JetBrains Mono',monospace; font-size:17px; font-weight:700;">
                35% PRIVATE LOCAL ($0/TOK)
              </div>
            </div>
          </div>

          <table class="swiss-table">
            <thead>
              <tr>
                <th style="width:24%;">Model Tier</th>
                <th style="width:46%;">Where It Earns Its Keep</th>
                <th style="width:30%;">Unit Cost &amp; Privacy</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="font-weight:800;">Frontier Cloud</td>
                <td>Multi-file architecture refactors, complex debugging, ambiguous strategy</td>
                <td class="mono" style="font-size:15px;">High $/token · ZDR API</td>
              </tr>
              <tr>
                <td style="font-weight:800; color:#0D6E52;">Fast Workhorse</td>
                <td>Classification, structured JSON extraction, brief synthesis, routing</td>
                <td class="mono" style="font-size:15px;">Pennies / 1M tokens</td>
              </tr>
              <tr>
                <td style="font-weight:800; color:#0D6E52; border-bottom:none;">Local Open Weights</td>
                <td style="border-bottom:none;">Contracts, HR, finance, and high-frequency private desk loops</td>
                <td class="mono" style="font-size:15px; font-weight:700; color:#0D6E52; border-bottom:none;">$0/token · 100% private</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
    }),
  },

  // 10. Reserve Bench: Overnight AI Spend Spike Plot
  {
    file: 'token-budget-circuit-breaker.png',
    html: swissShell({
      exhibit: 'EXHIBIT 10',
      category: 'AI FINOPS & CIRCUIT BREAKERS',
      title: 'Three code guards eliminate surprise overnight token spikes',
      subtitle: 'Cumulative cost of a flaky webhook retrying 120 times across a 40k-token context window',
      source: 'Model: 40k-token context × 120 retries · Hard $0.50 cap + max 3 retries + prompt caching',
      bodyHtml: `
        <svg width="1296" height="390" viewBox="0 0 1296 390">
          <g stroke="#E4E7EC" stroke-width="1">
            <line x1="88" y1="30" x2="980" y2="30" />
            <line x1="88" y1="115" x2="980" y2="115" />
            <line x1="88" y1="200" x2="980" y2="200" />
          </g>
          <line x1="88" y1="285" x2="980" y2="285" stroke="#0C0F14" stroke-width="2" />
          <g font-family="JetBrains Mono, monospace" font-size="15" font-weight="600" fill="#555C69" text-anchor="end">
            <text x="72" y="35">$200</text>
            <text x="72" y="120">$130</text>
            <text x="72" y="205">$65</text>
            <text x="72" y="290">$0</text>
          </g>

          <!-- Unbounded Runaway Line -->
          <polyline points="88,283 310,224 534,162 757,100 980,44" fill="none" stroke="#C7382A" stroke-width="4.2" />
          <circle cx="980" cy="44" r="6.5" fill="#C7382A" />

          <!-- Hard-Capped Flatline (trips at retry #3) -->
          <polyline points="88,283 128,278 980,278" fill="none" stroke="#0D6E52" stroke-width="4.5" />
          <circle cx="128" cy="278" r="6" fill="#FFFFFF" stroke="#0D6E52" stroke-width="2.8" />
          <circle cx="980" cy="278" r="6.5" fill="#0D6E52" />

          <!-- Circuit Breaker Trip Annotation -->
          <line x1="128" y1="126" x2="128" y2="270" stroke="#0D6E52" stroke-width="1.5" stroke-dasharray="5 5" />
          <rect x="142" y="34" width="382" height="92" fill="#F2F9F6" stroke="#0D6E52" stroke-width="1.5" />
          <text x="160" y="62" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52">CIRCUIT BREAKER TRIPS AT RETRY #3</text>
          <text x="160" y="88" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0C0F14">1. Hard $0.50 per-run spend cap</text>
          <text x="160" y="112" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0C0F14">2. Prompt caching + cheap router model</text>

          <!-- Right-Edge Direct Labels -->
          <text x="1002" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#C7382A">Unbounded Loop</text>
          <text x="1002" y="66" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#0C0F14">$180+ overnight</text>
          <text x="1002" y="88" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">120 retries on frontier model</text>

          <text x="1002" y="256" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0D6E52">Budget-Gated Harness</text>
          <text x="1002" y="280" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#0C0F14">$0.05 to $0.50 max</text>
          <text x="1002" y="302" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#0D6E52">Halts &amp; alerts after 3 attempts</text>

          <g font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" fill="#555C69" text-anchor="middle">
            <text x="88" y="318">0</text>
            <text x="310" y="318">30</text>
            <text x="534" y="318">60</text>
            <text x="757" y="318">90</text>
            <text x="980" y="318">120</text>
          </g>
          <text x="534" y="358" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0C0F14" text-anchor="middle" letter-spacing="0.06em">
            FAILED WEBHOOK RETRY ATTEMPTS OVERNIGHT
          </text>
        </svg>
      `,
    }),
  },

  // 11. Archive: Which AI to Use Right Now (Swiss Decision Table)
  {
    file: 'which-ai-model-map.png',
    html: swissShell({
      exhibit: 'EXHIBIT 11',
      category: 'PRACTICAL MODEL SELECTION',
      title: 'Three clear model lanes replace five overlapping AI seats',
      subtitle: 'Match workload sensitivity, latency, and reasoning depth before buying another subscription',
      source: 'Vendor-neutral architecture guide · Updated continuously at agenticarchitect.ai/blog/which-ai-to-use-right-now',
      bodyHtml: `
        <table class="swiss-table">
          <thead>
            <tr>
              <th style="width:22%;">Workload Lane</th>
              <th style="width:36%;">Best Tasks</th>
              <th style="width:22%;">Optimizes For</th>
              <th style="width:20%;">Data Boundary</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:800;">01 / Fast Daily</td>
              <td>Inbox triage, summaries, structured extraction, high-volume automation</td>
              <td class="mono" style="font-size:15px;">Speed &amp; low cost</td>
              <td class="mono" style="font-size:14px; color:#555C69;">ZDR Cloud API</td>
            </tr>
            <tr>
              <td style="font-weight:800; color:#8F651D;">02 / Deep Planner</td>
              <td>Multi-file code refactors, system architecture, hard legal/financial synthesis</td>
              <td class="mono" style="font-size:15px;">Accuracy &amp; rigor</td>
              <td class="mono" style="font-size:14px; color:#555C69;">Enterprise / ZDR</td>
            </tr>
            <tr>
              <td style="font-weight:800; color:#0D6E52; border-bottom:none;">03 / Private Local</td>
              <td style="border-bottom:none;">Sensitive contracts, HR, financial models, $0 high-frequency workflows</td>
              <td class="mono" style="font-size:15px; font-weight:700; color:#0D6E52; border-bottom:none;">Privacy &amp; $0/tok</td>
              <td class="mono" style="font-size:14px; font-weight:700; color:#0D6E52; border-bottom:none;">Own VPC / Rig</td>
            </tr>
          </tbody>
        </table>
      `,
    }),
  },

  // 12. Archive: Human-in-the-Loop Standard (Architectural Gate Diagram)
  {
    file: 'hitl-draft-gate.png',
    html: swissShell({
      exhibit: 'EXHIBIT 12',
      category: 'SAFE AUTONOMY STANDARD',
      title: 'Automate reversible prep. Gate every irreversible action.',
      subtitle: 'One 10-second human approval boundary prevents 95% of real-world agent failures',
      source: 'Operational standard: Draft-first automation across Gmail, CRM, Notion, and payment rails',
      bodyHtml: `
        <svg width="1296" height="390" viewBox="0 0 1296 390">
          <!-- Left Zone: Autonomous Prep -->
          <rect x="0" y="24" width="540" height="330" fill="#F2F9F6" stroke="#0D6E52" stroke-width="2" />
          <text x="32" y="66" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52" letter-spacing="0.06em">
            AUTOMATE · REVERSIBLE PREP (0 BLAST RADIUS)
          </text>
          <line x1="32" y1="82" x2="508" y2="82" stroke="#0D6E52" stroke-width="1.2" />

          <text x="32" y="132" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">1. Research &amp; Enrichment</text>
          <text x="32" y="158" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Pull calendar context, CRM notes, and public signals</text>

          <text x="32" y="218" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">2. Meeting &amp; Doc Summaries</text>
          <text x="32" y="244" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Turn long notes, threads, and docs into clear action items</text>

          <text x="32" y="304" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">3. Stage Ready Drafts</text>
          <text x="32" y="330" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Save drafts into Gmail, Notion, or PR queue</text>

          <!-- Center Human Approval Gate -->
          <line x1="540" y1="188" x2="604" y2="188" stroke="#0C0F14" stroke-width="2.5" />
          <polygon points="604,188 592,182 592,194" fill="#0C0F14" />

          <rect x="608" y="88" width="160" height="200" fill="#0C0F14" />
          <text x="688" y="154" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#5EEAD4" text-anchor="middle">HUMAN GATE</text>
          <text x="688" y="196" font-family="Plus Jakarta Sans, sans-serif" font-size="28" font-weight="800" fill="#FFFFFF" text-anchor="middle">10 sec</text>
          <text x="688" y="226" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#CBD5E1" text-anchor="middle">Approve / Edit</text>
          <text x="688" y="248" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#CBD5E1" text-anchor="middle">or Reject</text>

          <line x1="768" y1="188" x2="832" y2="188" stroke="#C7382A" stroke-width="2.5" />
          <polygon points="832,188 820,182 820,194" fill="#C7382A" />

          <!-- Right Zone: Gated Irreversible Actions -->
          <rect x="836" y="24" width="460" height="330" fill="#FDF2F1" stroke="#C7382A" stroke-width="2" />
          <text x="868" y="66" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#C7382A" letter-spacing="0.06em">
            HUMAN-GATED · IRREVERSIBLE ACTIONS
          </text>
          <line x1="868" y1="82" x2="1264" y2="82" stroke="#C7382A" stroke-width="1.2" />

          <text x="868" y="132" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">Send External Comms</text>
          <text x="868" y="158" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Client emails, Substack drops, social posts</text>

          <text x="868" y="218" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">Move Money or Sign</text>
          <text x="868" y="244" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Payments, refunds, vendor renewals</text>

          <text x="868" y="304" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">Mutate Live State</text>
          <text x="868" y="330" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Prod deploys, CRM deletes, permission edits</text>
        </svg>
      `,
    }),
  },

  // 13. Lesson 2.1: Buy, Configure, or Build Lean Decision Matrix
  {
    file: 'buy-vs-build-decision-grid.png',
    html: swissShell({
      exhibit: 'EXHIBIT 13',
      category: 'TOOL STRATEGY',
      title: 'Buy, configure, or build: avoid paying per seat for thin wrappers',
      subtitle: 'Match each team workflow by data moat, exportability, and how specific the work is to your company',
      source: 'Agentic Architect Curriculum · Lesson 2.1 · Tool & Vendor Evaluation Framework',
      bodyHtml: `
        <table class="swiss-table">
          <thead>
            <tr>
              <th style="width:22%">Path</th>
              <th style="width:28%">Choose It When</th>
              <th style="width:26%">Best Real Examples</th>
              <th style="width:24%">Trap to Avoid</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-strong">01 · Buy Specialist<br/><span style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#0D6E52;font-weight:600">HIGH MOAT / REGULATED</span></td>
              <td>Vendor brings licensed data, compliance certs, or deep industry infrastructure</td>
              <td>E-signature, payroll, regulated contract databases, enterprise search</td>
              <td class="col-red">Annual per-seat lock-in for a thin prompt wrapper</td>
            </tr>
            <tr class="row-hi">
              <td class="col-strong">02 · Shared Workspace<br/><span style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#0D6E52;font-weight:600">BEST FOR 80% OF TEAMS</span></td>
              <td>Work needs your own examples, tone, and rules across one team</td>
              <td>Claude Projects, ChatGPT Projects, Gemini Gems with shared context</td>
              <td class="col-muted">Letting 5 teams buy 5 overlapping AI writing tools</td>
            </tr>
            <tr>
              <td class="col-strong">03 · Build Lean Flow<br/><span style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#8F651D;font-weight:600">HIGH VOLUME / CUSTOM</span></td>
              <td>Workflow spans multiple internal tools or runs on sensitive private data</td>
              <td>Meeting-to-CRM briefs, inbox draft queues, private document pipelines</td>
              <td class="col-red">No export format, no review gate, or rebuilding login/auth</td>
            </tr>
          </tbody>
        </table>
      `,
    }),
  },

  // 14. Why Every Company AI Workshop Dies by Friday
  {
    file: 'team-workshop-retention.png',
    html: swissShell({
      exhibit: 'EXHIBIT 14',
      category: 'TEAM ENABLEMENT',
      title: 'Why slide-deck AI trainings fade by Friday (and what sticks)',
      subtitle: 'Comparing one-off presentation workshops against workflow labs built on real team chores',
      source: 'Agentic Architect · BCG AI at Work & Microsoft Work Trend Index synthesis (2026)',
      bodyHtml: `
        <table class="swiss-table">
          <thead>
            <tr>
              <th style="width:22%">Dimension</th>
              <th style="width:36%">Standard Slide Workshop (Fades in 72h)</th>
              <th style="width:42%">Live Workflow Lab (Sticks on Monday)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-strong">Session Inputs</td>
              <td style="color:#555C69">Fictional prompt demos and generic haiku exercises</td>
              <td><strong style="color:#0D6E52">Real weekly chores</strong> brought directly from each team calendar</td>
            </tr>
            <tr style="background:#F7FAF8">
              <td class="col-strong">Team Memory</td>
              <td style="color:#555C69">Individuals leave with 50 personal prompt tricks</td>
              <td><strong style="color:#0D6E52">One shared context folder</strong> + 3 real gold examples per team</td>
            </tr>
            <tr>
              <td class="col-strong">Data Safety</td>
              <td style="color:#555C69">Vague legal warning to "be careful" freezes adoption</td>
              <td><strong style="color:#0D6E52">One-page traffic-light rule</strong> (Public / Internal / Restricted)</td>
            </tr>
            <tr style="background:#F7FAF8">
              <td class="col-strong">Follow-Through</td>
              <td style="color:#555C69">Zero follow-up after the slide deck closes</td>
              <td><strong style="color:#0D6E52">Day-14 "Show One Win"</strong> 20-min peer screen-share check-in</td>
            </tr>
          </tbody>
        </table>
      `,
    }),
  },

  // 15. EU AI Act Updated 2026 Timeline
  {
    file: 'eu-ai-act-timeline-2026.png',
    html: swissShell({
      exhibit: 'EXHIBIT 15',
      category: 'AI GOVERNANCE',
      title: 'The updated EU AI Act timeline after the 2026 Digital Omnibus',
      subtitle: 'Transparency rules and enforcement are live now, while Annex III high-risk deadlines moved to Dec 2027',
      source: 'European Commission AI Act Framework · Regulation (EU) 2026/1744 (Digital Omnibus on AI)',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <line x1="40" y1="168" x2="1256" y2="168" stroke="#0C0F14" stroke-width="2.5" />
          <!-- Live zone bar -->
          <rect x="40" y="162" width="760" height="12" fill="#0D6E52" />
          <text x="420" y="144" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52" text-anchor="middle" letter-spacing="0.06em">IN FORCE TODAY (LIVE ENFORCEMENT)</text>
          <text x="1030" y="144" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#8F651D" text-anchor="middle" letter-spacing="0.06em">EXTENDED BY 2026 OMNIBUS</text>

          <!-- Node 1 -->
          <rect x="40" y="198" width="215" height="148" fill="#F6F7F9" stroke="#0D6E52" stroke-width="1.8" />
          <circle cx="147" cy="168" r="8" fill="#0D6E52" />
          <text x="58" y="228" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52">FEB 2, 2025</text>
          <text x="58" y="258" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14">Bans &amp; Literacy</text>
          <text x="58" y="286" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">Prohibited practices</text>
          <text x="58" y="308" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">+ staff AI literacy duty</text>

          <!-- Node 2 -->
          <rect x="275" y="198" width="215" height="148" fill="#F6F7F9" stroke="#0D6E52" stroke-width="1.8" />
          <circle cx="382" cy="168" r="8" fill="#0D6E52" />
          <text x="293" y="228" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52">AUG 2, 2025</text>
          <text x="293" y="258" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14">GPAI Models</text>
          <text x="293" y="286" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">Foundation lab rules</text>
          <text x="293" y="308" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">&amp; AI Office governance</text>

          <!-- Node 3 -->
          <rect x="510" y="198" width="260" height="148" fill="#EDF7F3" stroke="#0D6E52" stroke-width="2.4" />
          <circle cx="640" cy="168" r="9" fill="#0D6E52" />
          <text x="528" y="228" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52">AUG &amp; DEC 2026</text>
          <text x="528" y="258" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14">Article 50 Live</text>
          <text x="528" y="286" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#0C0F14">Disclose AI bots + mark</text>
          <text x="528" y="308" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#0C0F14">synthetic media/text</text>

          <!-- Node 4 -->
          <rect x="795" y="198" width="225" height="148" fill="#FEFBF3" stroke="#8F651D" stroke-width="2" />
          <circle cx="907" cy="168" r="8" fill="#8F651D" />
          <text x="813" y="228" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#8F651D">DEC 2, 2027</text>
          <text x="813" y="258" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14">High-Risk (III)</text>
          <text x="813" y="286" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">HR hiring, credit scoring,</text>
          <text x="813" y="308" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">education &amp; essential ops</text>

          <!-- Node 5 -->
          <rect x="1040" y="198" width="216" height="148" fill="#FFFFFF" stroke="#8A92A0" stroke-width="1.5" />
          <circle cx="1148" cy="168" r="8" fill="#555C69" />
          <text x="1058" y="228" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#555C69">AUG 2, 2028</text>
          <text x="1058" y="258" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14">Products (I)</text>
          <text x="1058" y="286" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">Medical devices, vehicles</text>
          <text x="1058" y="308" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#555C69">&amp; regulated machinery</text>

          <!-- Bottom callout -->
          <text x="40" y="72" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="700" fill="#0C0F14">Normal office use (drafting emails, summarizing notes, coding help) stays Minimal Risk.</text>
          <text x="40" y="102" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Obligations hit customer-facing bots today (Art. 50) and hiring/credit screening next year (Annex III).</text>
        </svg>
      `,
    }),
  },

  // 16. Local vs Cloud Inference Break-Even
  {
    file: 'local-vs-cloud-breakeven.png',
    html: swissShell({
      exhibit: 'EXHIBIT 16',
      category: 'UNIT ECONOMICS',
      title: '36-month cost: $20/mo cloud vs. a $3,800 local AI workstation',
      subtitle: 'Renting cloud wins for everyday work, while local hardware pays back past ~$150/mo or under zero-cloud privacy',
      source: 'Public 2026 Apple Silicon desktop tiers vs. OpenAI / Anthropic subscription & API pricing',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <text x="40" y="34" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69" letter-spacing="0.06em">3-YEAR CUMULATIVE SPEND (USD) BY WORKLOAD PROFILE</text>

          <!-- Row 1: Everyday $20/mo -->
          <text x="40" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="700" fill="#0C0F14">Everyday Chat ($20/mo)</text>
          <text x="40" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#0D6E52" font-weight="600">Winner: Cloud (5.3x cheaper)</text>
          <rect x="360" y="72" width="84" height="36" fill="#0D6E52" />
          <text x="458" y="97" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#0D6E52">$720</text>

          <!-- Row 2: Heavy Individual $75/mo -->
          <text x="40" y="176" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="700" fill="#0C0F14">Heavy Pro + Coding ($75/mo)</text>
          <text x="40" y="198" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#0D6E52" font-weight="600">Winner: Cloud (stays flexible)</text>
          <rect x="360" y="156" width="315" height="36" fill="#0D6E52" />
          <text x="689" y="181" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#0D6E52">$2,700</text>

          <!-- Row 3: 128GB Local Rig -->
          <text x="40" y="260" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="700" fill="#0C0F14">128GB Local Rig (Upfront)</text>
          <text x="40" y="282" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#8F651D" font-weight="600">Break-even line + air-gap privacy</text>
          <rect x="360" y="240" width="444" height="36" fill="#0C0F14" />
          <text x="818" y="265" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#0C0F14">$3,800</text>
          <line x1="804" y1="54" x2="804" y2="365" stroke="#8F651D" stroke-width="2" stroke-dasharray="6,5" />

          <!-- Row 4: Continuous Batch $200/mo -->
          <text x="40" y="344" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="700" fill="#0C0F14">Team Batch Loops ($200/mo)</text>
          <text x="40" y="366" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#C7382A" font-weight="600">Winner: Local (~19-mo payback)</text>
          <rect x="360" y="324" width="840" height="36" fill="#C7382A" />
          <text x="1214" y="349" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#C7382A">$7,200</text>
        </svg>
      `,
    }),
  },

  // 17. Vibe Coding Monday Morning Safety Check
  {
    file: 'vibe-coding-monday-cliff.png',
    html: swissShell({
      exhibit: 'EXHIBIT 17',
      category: 'BUILD BOUNDARIES',
      title: 'Weekend prototype vs. Monday production: 5 locks',
      subtitle: 'AI builders optimize for quick demos, so lock these five boundaries before real customers log in',
      source: 'Veracode GenAI Code Security (~45% OWASP Top 10 flaws) & Supabase Row Level Security guidance',
      bodyHtml: `
        <table class="swiss-table">
          <thead>
            <tr>
              <th style="width:10%">Gate</th>
              <th style="width:28%">What Breaks on Monday</th>
              <th style="width:34%">Why AI Builders Skip It</th>
              <th style="width:28%">5-Minute Production Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono" style="font-weight:700;color:#C7382A">01</td>
              <td class="col-strong">Wide-open user tables</td>
              <td>Turning off Supabase RLS stops permission errors fast</td>
              <td style="color:#0D6E52;font-weight:600">Enable RLS + test with 2nd user account</td>
            </tr>
            <tr style="background:#F7FAF8">
              <td class="mono" style="font-weight:700;color:#C7382A">02</td>
              <td class="col-strong">Leaked API keys in browser</td>
              <td>Direct client calls save creating a backend route</td>
              <td style="color:#0D6E52;font-weight:600">Move Stripe, LLM &amp; email keys server-side</td>
            </tr>
            <tr>
              <td class="mono" style="font-weight:700;color:#C7382A">03</td>
              <td class="col-strong">Broken login or billing</td>
              <td>Custom auth/payment code misses edge cases</td>
              <td style="color:#0D6E52;font-weight:600">Use Clerk/Supabase Auth + Stripe Checkout</td>
            </tr>
            <tr style="background:#F7FAF8">
              <td class="mono" style="font-weight:700;color:#8F651D">04</td>
              <td class="col-strong">Silent feature regressions</td>
              <td>Prompting new UI edits breaks older flows silently</td>
              <td style="color:#0D6E52;font-weight:600">Keep 3 smoke tests on signup &amp; checkout</td>
            </tr>
            <tr>
              <td class="mono" style="font-weight:700;color:#8F651D">05</td>
              <td class="col-strong">Blind security exposure</td>
              <td>Accepting 4,000 lines of diff without review</td>
              <td style="color:#0D6E52;font-weight:600">Run a 2-hour senior security review pre-launch</td>
            </tr>
          </tbody>
        </table>
      `,
    }),
  },

  // 18. Stanford ADP Payroll Study: Entry-Level Hiring Gap
  {
    file: 'junior-hiring-gap-stanford.png',
    html: swissShell({
      exhibit: 'EXHIBIT 18',
      category: 'LABOR ECONOMICS',
      title: 'Where AI hits jobs first: a 19% gap for workers aged 22 to 25',
      subtitle: 'Stanford ADP payroll analysis shows frozen entry-level hiring where AI substitutes, not mass layoffs',
      source: 'Stanford Digital Economy Lab · Brynjolfsson, Chandar & Chen (ADP U.S. Payroll Data)',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <!-- Left panel: Empirical bars -->
          <rect x="0" y="16" width="620" height="348" fill="#F8F9FB" stroke="#D5D9E0" stroke-width="1.5" />
          <text x="32" y="56" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69" letter-spacing="0.06em">OBSERVED EMPLOYMENT DIVERGENCE (ADP DATA)</text>

          <text x="32" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#0C0F14">Experienced Staff (AI-Exposed)</text>
          <rect x="32" y="128" width="440" height="32" fill="#0D6E52" />
          <text x="486" y="150" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="#0D6E52">Steady Growth</text>

          <text x="32" y="210" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#0C0F14">Ages 22–25 (Augmentation Roles)</text>
          <rect x="32" y="224" width="415" height="32" fill="#475569" />
          <text x="461" y="246" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="#475569">Flat / Rising</text>

          <text x="32" y="306" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#0C0F14">Ages 22–25 (Substitution Roles)</text>
          <rect x="32" y="320" width="330" height="32" fill="#C7382A" />
          <text x="376" y="342" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="#C7382A">~19% Below Trend</text>

          <!-- Right panel: Redesigning the rung -->
          <rect x="652" y="16" width="644" height="348" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="684" y="56" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52" letter-spacing="0.06em">HOW SMART TEAMS FIX THE BROKEN APPRENTICESHIP RUNG</text>
          <line x1="684" y1="74" x2="1264" y2="74" stroke="#DCE0E6" stroke-width="1.2" />

          <text x="684" y="122" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">01 · Explain-every-line review rule</text>
          <text x="684" y="148" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">AI drafts freely, and nothing merges unless the junior can defend it live.</text>

          <text x="684" y="216" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">02 · Own verification &amp; edge cases early</text>
          <text x="684" y="242" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Hunting silent AI failures builds faster judgment than boilerplate.</text>

          <text x="684" y="310" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">03 · Small diffs, 10-minute senior critiques</text>
          <text x="684" y="336" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Cap PR size so mentorship replaces 2,000-line AI review fatigue.</text>
        </svg>
      `,
    }),
  },

  // 19. Model Context Protocol (MCP) Three Primitives
  {
    file: 'mcp-three-primitives.png',
    html: swissShell({
      exhibit: 'EXHIBIT 19',
      category: 'OPEN STANDARDS',
      title: 'How MCP works: Tools, Resources & Prompts',
      subtitle: 'Governed under the Linux Foundation AAIF so any AI workspace connects without custom glue code',
      source: 'Model Context Protocol Specification (modelcontextprotocol.io) · Linux Foundation AAIF',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <!-- Left: AI Host -->
          <rect x="20" y="96" width="260" height="190" fill="#0C0F14" />
          <text x="150" y="148" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#5EEAD4" text-anchor="middle">AI HOST / CLIENT</text>
          <text x="150" y="192" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800" fill="#FFFFFF" text-anchor="middle">Claude · ChatGPT</text>
          <text x="150" y="222" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="600" fill="#CBD5E1" text-anchor="middle">Gemini · Local</text>
          <text x="150" y="260" font-family="JetBrains Mono, monospace" font-size="13" fill="#94A3B8" text-anchor="middle">Keep active tools lean (3–5)</text>

          <!-- Arrow -->
          <line x1="280" y1="191" x2="368" y2="191" stroke="#0D6E52" stroke-width="3" />
          <polygon points="368,191 354,183 354,199" fill="#0D6E52" />
          <text x="324" y="176" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0D6E52" text-anchor="middle">JSON-RPC</text>

          <!-- Middle: 3 Primitives -->
          <rect x="372" y="24" width="440" height="334" fill="#EDF7F3" stroke="#0D6E52" stroke-width="2.2" />
          <text x="404" y="64" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52" letter-spacing="0.06em">MCP SERVER · 3 STANDARD PRIMITIVES</text>
          <line x1="404" y1="80" x2="780" y2="80" stroke="#0D6E52" stroke-width="1.2" />

          <rect x="404" y="100" width="376" height="70" fill="#FFFFFF" stroke="#B7DDD0" stroke-width="1.2" />
          <text x="424" y="130" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14">01 · Tools (Actions)</text>
          <text x="424" y="154" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Search mail, draft reply, query order status</text>

          <rect x="404" y="186" width="376" height="70" fill="#FFFFFF" stroke="#B7DDD0" stroke-width="1.2" />
          <text x="424" y="216" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14">02 · Resources (Read-Only Data)</text>
          <text x="424" y="240" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Docs, schemas, calendar feeds, company policies</text>

          <rect x="404" y="272" width="376" height="70" fill="#FFFFFF" stroke="#B7DDD0" stroke-width="1.2" />
          <text x="424" y="302" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="800" fill="#0C0F14">03 · Prompts (Reusable Recipes)</text>
          <text x="424" y="326" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Standard team templates (e.g., meeting briefs)</text>

          <!-- Arrow -->
          <line x1="812" y1="191" x2="900" y2="191" stroke="#0C0F14" stroke-width="2.5" />
          <polygon points="900,191 886,183 886,199" fill="#0C0F14" />

          <!-- Right: Official Apps + Guardrail -->
          <rect x="904" y="40" width="372" height="195" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="932" y="80" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69">OFFICIAL WORKSPACE SYSTEMS</text>
          <text x="932" y="118" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="700" fill="#0C0F14">Gmail · Google Calendar</text>
          <text x="932" y="154" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="700" fill="#0C0F14">Notion · Slack · Linear</text>
          <text x="932" y="190" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="700" fill="#0C0F14">Stripe · Internal Postgres</text>

          <rect x="904" y="256" width="372" height="90" fill="#FDF2F1" stroke="#C7382A" stroke-width="1.8" />
          <text x="932" y="292" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#C7382A">SECURITY BOUNDARY</text>
          <text x="932" y="322" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="600" fill="#0C0F14">Default to Read &amp; Draft scopes only.</text>
        </svg>
      `,
    }),
  },

  // 20. Draft-First Inbox Triage
  {
    file: 'inbox-draft-first-triage.png',
    html: swissShell({
      exhibit: 'EXHIBIT 20',
      category: 'WORKFLOW DESIGN',
      title: 'Why draft-first inbox triage saves your morning (and summaries fail)',
      subtitle: 'Sort incoming threads into four lanes and stage real replies in Drafts with zero auto-send permission',
      source: 'Agentic Architect · Draft-First Delegation Pattern (gmail.compose scoped access)',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="116" width="210" height="148" fill="#0C0F14" />
          <text x="121" y="172" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#5EEAD4" text-anchor="middle">INCOMING MAIL</text>
          <text x="121" y="210" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800" fill="#FFFFFF" text-anchor="middle">Triage Rules</text>
          <text x="121" y="238" font-family="Plus Jakarta Sans, sans-serif" font-size="14" fill="#CBD5E1" text-anchor="middle">4 deterministic buckets</text>

          <line x1="226" y1="190" x2="290" y2="190" stroke="#0C0F14" stroke-width="2.5" />
          <line x1="290" y1="62" x2="290" y2="318" stroke="#0C0F14" stroke-width="2" />

          <!-- Lane 1 -->
          <line x1="290" y1="62" x2="340" y2="62" stroke="#555C69" stroke-width="2" />
          <rect x="344" y="26" width="600" height="72" fill="#F8F9FB" stroke="#D5D9E0" stroke-width="1.5" />
          <text x="368" y="56" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69">LANE 01 · NOISE &amp; RECEIPTS</text>
          <text x="368" y="82" font-family="Plus Jakarta Sans, sans-serif" font-size="17" font-weight="600" fill="#0C0F14">Auto-label + archive cleanly out of primary inbox</text>

          <!-- Lane 2 -->
          <line x1="290" y1="148" x2="340" y2="148" stroke="#555C69" stroke-width="2" />
          <rect x="344" y="112" width="600" height="72" fill="#F8F9FB" stroke="#D5D9E0" stroke-width="1.5" />
          <text x="368" y="142" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69">LANE 02 · FYI &amp; UPDATES</text>
          <text x="368" y="168" font-family="Plus Jakarta Sans, sans-serif" font-size="17" font-weight="600" fill="#0C0F14">Roll into one 2-minute midday digest (no reply needed)</text>

          <!-- Lane 3 (Hero) -->
          <line x1="290" y1="234" x2="340" y2="234" stroke="#0D6E52" stroke-width="2.5" />
          <rect x="344" y="198" width="600" height="72" fill="#EDF7F3" stroke="#0D6E52" stroke-width="2.2" />
          <text x="368" y="228" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52">LANE 03 · ACTIONABLE REPLIES (THE TIME SAVER)</text>
          <text x="368" y="254" font-family="Plus Jakarta Sans, sans-serif" font-size="17" font-weight="700" fill="#0C0F14">Stage concise reply in Gmail Drafts using your 3 real examples</text>

          <!-- Lane 4 -->
          <line x1="290" y1="318" x2="340" y2="318" stroke="#C7382A" stroke-width="2" />
          <rect x="344" y="284" width="600" height="72" fill="#FDF2F1" stroke="#C7382A" stroke-width="1.8" />
          <text x="368" y="314" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#C7382A">LANE 04 · HIGH-STAKES / ESCALATE</text>
          <text x="368" y="340" font-family="Plus Jakarta Sans, sans-serif" font-size="17" font-weight="600" fill="#0C0F14">Flag unread for direct human handling (legal, pricing, angry clients)</text>

          <!-- Right gate -->
          <line x1="944" y1="234" x2="1008" y2="234" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="1008,234 994,226 994,242" fill="#0D6E52" />
          <rect x="1012" y="138" width="268" height="190" fill="#0D6E52" />
          <text x="1146" y="188" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#A7F3D0" text-anchor="middle">10-MIN HUMAN QUEUE</text>
          <text x="1146" y="228" font-family="Plus Jakarta Sans, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF" text-anchor="middle">Edit &amp; Click Send</text>
          <text x="1146" y="266" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#E2F5EE" text-anchor="middle">Token lacks send scope</text>
          <text x="1146" y="290" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#E2F5EE" text-anchor="middle">zero accidental replies</text>
        </svg>
      `,
    }),
  },

  // 21. Four-Legged Agent Identity
  {
    file: 'four-legged-agent-identity.png',
    html: swissShell({
      exhibit: 'EXHIBIT 21',
      category: 'ACCESS CONTROL',
      title: 'The 4-actor login chain: why shared keys break agent security',
      subtitle: 'Adding an autonomous AI runtime breaks classic 3-party OAuth and requires narrow, short-lived delegation',
      source: 'IETF RFC 6749 (OAuth 2.0), RFC 8693 (Token Exchange) & MCP Authorization Spec',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <!-- Top: 4-actor chain -->
          <text x="20" y="34" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52" letter-spacing="0.06em">SCOPED 4-ACTOR DELEGATION (RFC 8693 TOKEN EXCHANGE)</text>

          <rect x="20" y="56" width="250" height="132" fill="#FFFFFF" stroke="#0C0F14" stroke-width="2" />
          <text x="40" y="90" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69">ACTOR 01</text>
          <text x="40" y="124" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">Human User</text>
          <text x="40" y="156" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Defines narrow scope</text>

          <line x1="270" y1="122" x2="342" y2="122" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="342,122 330,115 330,129" fill="#0D6E52" />

          <rect x="346" y="56" width="265" height="132" fill="#EDF7F3" stroke="#0D6E52" stroke-width="2.2" />
          <text x="366" y="90" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52">ACTOR 02 · NEW LINK</text>
          <text x="366" y="124" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">AI Agent Runtime</text>
          <text x="366" y="156" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#0C0F14">Short-lived token (5 min)</text>

          <line x1="611" y1="122" x2="683" y2="122" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="683,122 671,115 671,129" fill="#0D6E52" />

          <rect x="687" y="56" width="265" height="132" fill="#FFFFFF" stroke="#0C0F14" stroke-width="2" />
          <text x="707" y="90" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69">ACTOR 03</text>
          <text x="707" y="124" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0C0F14">Tool Connector</text>
          <text x="707" y="156" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Read/Draft only, logged</text>

          <line x1="952" y1="122" x2="1024" y2="122" stroke="#0D6E52" stroke-width="2.5" />
          <polygon points="1024,122 1012,115 1012,129" fill="#0D6E52" />

          <rect x="1028" y="56" width="248" height="132" fill="#0C0F14" />
          <text x="1048" y="90" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#5EEAD4">ACTOR 04</text>
          <text x="1048" y="124" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#FFFFFF">Company Data</text>
          <text x="1048" y="156" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#CBD5E1">Enforces user ACLs</text>

          <!-- Bottom comparison -->
          <rect x="20" y="232" width="612" height="128" fill="#FDF2F1" stroke="#C7382A" stroke-width="1.8" />
          <text x="44" y="268" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#C7382A">ANTI-PATTERN · SHARED ADMIN API KEY</text>
          <text x="44" y="302" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#0C0F14">Intern queries marketing notes → leaks HR folder</text>
          <text x="44" y="332" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Zero least privilege · Zero audit trail of which prompt acted</text>

          <rect x="664" y="232" width="612" height="128" fill="#EDF7F3" stroke="#0D6E52" stroke-width="1.8" />
          <text x="688" y="268" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52">SAFE DEFAULT · SCOPED DELEGATED TOKEN</text>
          <text x="688" y="302" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#0C0F14">Inherits exact caller ACLs + draft-only write limits</text>
          <text x="688" y="332" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Expires in minutes · Audit log records both user and agent ID</text>
        </svg>
      `,
    }),
  },

  // 22. Simulation Rehearsal Loop
  {
    file: 'simulation-rehearsal-loop.png',
    html: swissShell({
      exhibit: 'EXHIBIT 22',
      category: 'RELIABILITY',
      title: 'Three rehearsal gates before letting AI talk to real customers',
      subtitle: 'Why clean demos fail on messy reality (Air Canada, McDonald’s) and how shadow testing lifts accuracy to 98%',
      source: 'Bain Production Shadow-Test Case (AI Dev SF), Moffatt v. Air Canada (2024 BCCRT 149) & CBS News',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <!-- Stage 1 -->
          <rect x="16" y="36" width="388" height="310" fill="#F8F9FB" stroke="#0C0F14" stroke-width="1.8" />
          <text x="44" y="78" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52">GATE 01 · WEEKS 1–4</text>
          <text x="44" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="25" font-weight="800" fill="#0C0F14">Read-Only Shadow Mode</text>
          <line x1="44" y1="136" x2="376" y2="136" stroke="#DCE0E6" stroke-width="1.2" />
          <text x="44" y="176" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">Run AI in parallel on real messy</text>
          <text x="44" y="200" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#555C69">incoming work with send disabled.</text>
          <text x="44" y="268" font-family="JetBrains Mono, monospace" font-size="34" font-weight="700" fill="#0D6E52">70% → 98%</text>
          <text x="44" y="302" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0C0F14">Bain live payroll email lift</text>

          <line x1="404" y1="191" x2="452" y2="191" stroke="#0C0F14" stroke-width="2.5" />
          <polygon points="452,191 440,184 440,198" fill="#0C0F14" />

          <!-- Stage 2 -->
          <rect x="456" y="36" width="388" height="310" fill="#EDF7F3" stroke="#0D6E52" stroke-width="2.2" />
          <text x="484" y="78" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52">GATE 02 · EVERY CHANGE</text>
          <text x="484" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="25" font-weight="800" fill="#0C0F14">15-Case "Worst Day" Pack</text>
          <line x1="484" y1="136" x2="816" y2="136" stroke="#B7DDD0" stroke-width="1.2" />
          <text x="484" y="176" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#0C0F14">· Angry refund &amp; policy edge cases</text>
          <text x="484" y="210" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#0C0F14">· Missing order IDs &amp; half-sentences</text>
          <text x="484" y="244" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#0C0F14">· Outdated FAQ &amp; contradiction traps</text>
          <text x="484" y="302" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="#0D6E52">Re-run before every prompt or model swap</text>

          <line x1="844" y1="191" x2="892" y2="191" stroke="#0C0F14" stroke-width="2.5" />
          <polygon points="892,191 880,184 880,198" fill="#0C0F14" />

          <!-- Stage 3 -->
          <rect x="896" y="36" width="384" height="310" fill="#0C0F14" />
          <text x="924" y="78" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#5EEAD4">GATE 03 · HARD CODE</text>
          <text x="924" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="25" font-weight="800" fill="#FFFFFF">Deterministic Caps</text>
          <line x1="924" y1="136" x2="1252" y2="136" stroke="#334155" stroke-width="1.2" />
          <text x="924" y="176" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#E2E8F0">· Max item quantity &amp; cart caps</text>
          <text x="924" y="210" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#E2E8F0">· Allowlisted policy links only</text>
          <text x="924" y="244" font-family="Plus Jakarta Sans, sans-serif" font-size="16" fill="#E2E8F0">· Human click before refund or send</text>
          <text x="924" y="302" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="#5EEAD4">Enforced outside the model</text>
        </svg>
      `,
    }),
  },

  // 23. AI Agent Conf NYC Waterline
  {
    file: 'nyc-conf-waterline.png',
    html: swissShell({
      exhibit: 'EXHIBIT 23',
      category: 'FIELD NOTES · NYC',
      title: 'Why AI demos look 65% done and stall for six months',
      subtitle: 'Notes from AI Agent Conference NYC: the model is 20% above the waterline, review & permissions are 80% below',
      source: 'AI Agent Conference NYC (G2, UiPath, Carta, DataRobot, CircleCI & OpenAI panels)',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <!-- Above waterline -->
          <rect x="20" y="18" width="1256" height="106" fill="#EDF7F3" stroke="#0D6E52" stroke-width="2" />
          <text x="48" y="54" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#0D6E52">ABOVE THE WATERLINE · ~20% OF THE WORK (VISIBLE IN DEMOS)</text>
          <text x="48" y="96" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800" fill="#0C0F14">Model choice  ·  Prompt crafting  ·  Shiny chat interface</text>
          <text x="1244" y="94" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="#0D6E52" text-anchor="end">Easy in 1 weekend</text>

          <!-- Waterline divider -->
          <line x1="20" y1="146" x2="1276" y2="146" stroke="#0C0F14" stroke-width="2.5" stroke-dasharray="10,6" />
          <text x="648" y="168" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#555C69" text-anchor="middle" letter-spacing="0.08em">THE PRODUCTION WATERLINE</text>

          <!-- Below waterline 4 blocks -->
          <rect x="20" y="188" width="298" height="172" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="42" y="224" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#C7382A">01 · REVIEW BOTTLENECK</text>
          <text x="42" y="260" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">Filter Human Noise</text>
          <text x="42" y="294" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">10x drafts flood reviewers</text>
          <text x="42" y="318" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">unless exceptions surface first.</text>

          <rect x="340" y="188" width="298" height="172" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="362" y="224" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#C7382A">02 · ACCESS &amp; AUDIT</text>
          <text x="362" y="260" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">Scoped Permissions</text>
          <text x="362" y="294" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Replace shared admin keys</text>
          <text x="362" y="318" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">with traceable narrow tokens.</text>

          <rect x="660" y="188" width="298" height="172" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="682" y="224" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#8F651D">03 · WORKFLOW FIRST</text>
          <text x="682" y="260" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">Scripts Before Agents</text>
          <text x="682" y="294" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Carta rule: plain script →</text>
          <text x="682" y="318" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">workflow → agent last.</text>

          <rect x="980" y="188" width="296" height="172" fill="#0C0F14" />
          <text x="1002" y="224" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#5EEAD4">04 · ADOPTION FRAMING</text>
          <text x="1002" y="260" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#FFFFFF">Capacity, Not Cuts</text>
          <text x="1002" y="294" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#CBD5E1">9 in 10 buyers expand AI when</text>
          <text x="1002" y="318" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#CBD5E1">pitched as extra team capacity.</text>
        </svg>
      `,
    }),
  },

  // 24. AI Dev SF Context Rot & Defect Rate
  {
    file: 'sf-conf-context-rot.png',
    html: swissShell({
      exhibit: 'EXHIBIT 24',
      category: 'FIELD NOTES · SF',
      title: 'Why "1M token context" still needs smaller, cleaner inputs',
      subtitle: 'Notes from AI Dev SF: context quality decays early, defect rates beat raw smarts, and shadow tests win',
      source: 'AI Dev 26 San Francisco · Chroma Context Rot, AWS Cedar, Andrew Ng Context Hub & Bain',
      bodyHtml: `
        <svg viewBox="0 0 1296 380" width="100%" height="380" xmlns="http://www.w3.org/2000/svg">
          <!-- Left: Context rot curve -->
          <rect x="0" y="16" width="660" height="348" fill="#FFFFFF" stroke="#0C0F14" stroke-width="1.8" />
          <text x="32" y="54" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69" letter-spacing="0.06em">ACCURACY AS PROMPT CONTEXT GROWS (CHROMA CONTEXT ROT)</text>

          <!-- Axes -->
          <line x1="72" y1="90" x2="72" y2="300" stroke="#0C0F14" stroke-width="1.8" />
          <line x1="72" y1="300" x2="620" y2="300" stroke="#0C0F14" stroke-width="1.8" />
          <text x="60" y="102" font-family="JetBrains Mono, monospace" font-size="12" fill="#555C69" text-anchor="end">HIGH</text>
          <text x="60" y="296" font-family="JetBrains Mono, monospace" font-size="12" fill="#555C69" text-anchor="end">LOW</text>
          <text x="120" y="326" font-family="JetBrains Mono, monospace" font-size="12" fill="#0D6E52" font-weight="700">Focused Brief</text>
          <text x="330" y="326" font-family="JetBrains Mono, monospace" font-size="12" fill="#8F651D" font-weight="700">Mixed Docs</text>
          <text x="510" y="326" font-family="JetBrains Mono, monospace" font-size="12" fill="#C7382A" font-weight="700">Full Drive Dump</text>

          <!-- Curve -->
          <path d="M 96 112 C 210 116, 290 148, 390 206 C 470 250, 540 272, 604 282" fill="none" stroke="#C7382A" stroke-width="4" />
          <circle cx="120" cy="114" r="7" fill="#0D6E52" />
          <text x="140" y="106" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="#0D6E52">Clean retrieval zone</text>
          <circle cx="560" cy="276" r="7" fill="#C7382A" />
          <text x="618" y="206" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="#C7382A" text-anchor="end">Context rot well before 1M</text>

          <!-- Right: 3 SF Takeaways -->
          <rect x="688" y="16" width="608" height="106" fill="#EDF7F3" stroke="#0D6E52" stroke-width="1.8" />
          <text x="716" y="52" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0D6E52">01 · AWS (MARC BROOKER)</text>
          <text x="716" y="84" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">Judge AI by its worst 5%, not best demo</text>
          <text x="716" y="108" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Enforce strict business rules outside the model (e.g., Cedar).</text>

          <rect x="688" y="138" width="608" height="106" fill="#F8F9FB" stroke="#D5D9E0" stroke-width="1.5" />
          <text x="716" y="174" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#555C69">02 · ANDREW NG (CONTEXT HUB)</text>
          <text x="716" y="206" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#0C0F14">Clear specs beat 10x faster typing</text>
          <text x="716" y="230" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#555C69">Feed current official docs directly so models stop guessing APIs.</text>

          <rect x="688" y="260" width="608" height="104" fill="#0C0F14" />
          <text x="716" y="296" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#5EEAD4">03 · DOCKER &amp; VERIS AI</text>
          <text x="716" y="328" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#FFFFFF">Sandboxes are blast walls, not steering wheels</text>
          <text x="716" y="350" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#CBD5E1">Restrict network/file access by default before live rollout.</text>
        </svg>
      `,
    }),
  },
]

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const onlyArg = process.argv.find(a => a.startsWith('--only='))
  const onlySet = onlyArg ? new Set(onlyArg.slice('--only='.length).split(',')) : null
  const targets = onlySet ? CHARTS.filter(c => onlySet.has(c.file)) : CHARTS

  const browser = await chromium.launch({
    executablePath: CHROME_BIN,
    headless: true,
    args: ['--no-sandbox'],
  })
  try {
    for (const chart of targets) {
      const page = await browser.newPage({
        viewport: { width: 1400, height: 820 },
        deviceScaleFactor: 2,
      })
      await page.setContent(chart.html, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(200)
      await page.screenshot({ path: path.join(OUT_DIR, chart.file) })
      await page.close()
      console.log(`[swiss-exhibits] rendered public/images/charts/${chart.file}`)
    }
  } finally {
    await browser.close()
  }
}

main().catch(err => {
  console.error('[swiss-exhibits] failed:', err)
  process.exitCode = 1
})
