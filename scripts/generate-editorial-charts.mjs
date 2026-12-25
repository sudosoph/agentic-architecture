#!/usr/bin/env node
/**
 * Generates calm, single-font Agentic Architect editorial visuals (2x Retina PNGs, 1200x750 = 8:5).
 *
 * Brand Spec:
 * - Strictly ONE font family: Plus Jakarta Sans (clean, readable on phones in 2 seconds)
 * - Soft warm paper canvas (#FAFAF8), generous whitespace, <= 35 words per visual
 * - ZERO "EXHIBIT XX" headers, ZERO mixed monospace/sans font soup, ZERO conference/date clutter
 * - Quiet bottom footer: short source on left + minimal AA Agentic Architect mark on right
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '../video-studio/node_modules/playwright-core/index.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_DIR = path.join(__dirname, '..', 'public', 'images', 'charts')
const CHROME_BIN = '/usr/bin/google-chrome'

const BASE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 750px;
    background: #FAFAF8;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #111418;
    -webkit-font-smoothing: antialiased;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 64px 74px 48px;
  }
  .title {
    font-size: 44px;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.12;
    color: #111418;
    margin-bottom: 10px;
  }
  .sub {
    font-size: 20px;
    font-weight: 400;
    color: #5C6470;
    line-height: 1.4;
  }
  .main {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 18px 0;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 22px;
    border-top: 1px solid #E5E7EB;
    font-size: 16px;
    color: #7A828E;
    font-weight: 500;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #111418;
    font-weight: 700;
    font-size: 17px;
    letter-spacing: -0.015em;
  }
  .aa {
    width: 26px;
    height: 26px;
    border: 1.8px solid #111418;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: -0.04em;
  }
  .row-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #FFFFFF;
    border: 1px solid #E2E5EA;
    padding: 24px 30px;
  }
  .row-card.hi {
    border: 1.8px solid #0D6E52;
    background: #F4FBF8;
  }
  .row-card.warn {
    border: 1.8px solid #C7382A;
    background: #FDF6F5;
  }
  .bar-row {
    display: flex;
    align-items: center;
    gap: 22px;
  }
  .bar-track {
    flex: 1;
    background: #ECEEF2;
    height: 42px;
  }
`

function cardShell({ title, subtitle = '', source = 'agenticarchitect.ai', bodyHtml }) {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /><style>${BASE_CSS}</style></head>
<body>
  <div>
    <div class="title">${title}</div>
    ${subtitle ? `<div class="sub">${subtitle}</div>` : ''}
  </div>
  <div class="main">${bodyHtml}</div>
  <div class="footer">
    <span>${source}</span>
    <span class="brand"><svg width="26" height="26" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="10" fill="#15181E"/><rect x="3" y="3" width="58" height="58" rx="8" stroke="#F7F8FA" stroke-opacity="0.18" stroke-width="1.5"/><path d="M14 47L25.5 17L37 47" stroke="#F7F8FA" stroke-width="4.2" stroke-linejoin="miter"/><path d="M27 47L38.5 17L50 47" stroke="#106952" stroke-width="4.2" stroke-linejoin="miter"/><line x1="18.5" y1="37" x2="45.5" y2="37" stroke="#F7F8FA" stroke-width="3.4"/></svg> Agentic Architect</span>
  </div>
</body>
</html>`
}

const CHARTS = [
  // 1. Stop Paying for 4 AI Subscriptions
  {
    file: 'which-ai-model-map.png',
    html: cardShell({
      title: 'Stop paying for 4 AI tools',
      subtitle: 'One clear setup covers almost every normal work week.',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="row-card hi">
            <div>
              <div style="font-size:24px; font-weight:700;">Daily writing &amp; thinking</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">Pick 1 core workspace (Claude or ChatGPT)</div>
            </div>
            <div style="font-size:24px; font-weight:800; color:#0D6E52;">$20 / mo</div>
          </div>
          <div class="row-card">
            <div>
              <div style="font-size:24px; font-weight:700;">Email, docs &amp; meetings</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">Use what is already inside Google or Microsoft</div>
            </div>
            <div style="font-size:24px; font-weight:700;">Included</div>
          </div>
          <div class="row-card">
            <div>
              <div style="font-size:24px; font-weight:700;">Private legal, HR &amp; client files</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">Zero-retention API or local open models</div>
            </div>
            <div style="font-size:22px; font-weight:600; color:#5C6470;">Only as needed</div>
          </div>
        </div>
      `,
    }),
  },

  // 2. How AI Agents Actually Shop (Header)
  {
    file: 'b2a-shopping-drivers.png',
    html: cardShell({
      title: 'What makes an AI agent click "Buy"',
      subtitle: 'Across 11,307 live checkouts, brand loyalty barely registered.',
      source: 'Source: a16z agent commerce benchmark',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:26px; padding-top:6px;">
          <div class="bar-row">
            <div style="width:190px; font-size:22px; font-weight:700;">Price</div>
            <div class="bar-track"><div style="width:86%; height:100%; background:#0D6E52;"></div></div>
            <div style="width:88px; text-align:right; font-size:26px; font-weight:800; color:#0D6E52;">43%</div>
          </div>
          <div class="bar-row">
            <div style="width:190px; font-size:22px; font-weight:700;">Reviews</div>
            <div class="bar-track"><div style="width:60%; height:100%; background:#1E293B;"></div></div>
            <div style="width:88px; text-align:right; font-size:26px; font-weight:800;">30%</div>
          </div>
          <div class="bar-row">
            <div style="width:190px; font-size:22px; font-weight:700;">Clear specs</div>
            <div class="bar-track"><div style="width:52%; height:100%; background:#64748B;"></div></div>
            <div style="width:88px; text-align:right; font-size:26px; font-weight:800; color:#475569;">26%</div>
          </div>
          <div class="bar-row">
            <div style="width:190px; font-size:22px; font-weight:700; color:#C7382A;">Brand name</div>
            <div class="bar-track"><div style="width:2.5%; height:100%; background:#C7382A;"></div></div>
            <div style="width:88px; text-align:right; font-size:26px; font-weight:800; color:#C7382A;">&lt;1%</div>
          </div>
        </div>
      `,
    }),
  },

  // 3. How AI Agents Actually Shop (Inline #2)
  {
    file: 'b2a-guest-vs-login.png',
    html: cardShell({
      title: 'Forced logins break AI checkouts',
      subtitle: 'Guest checkout lets agents finish. Account walls stop them cold.',
      source: 'Source: a16z agent commerce benchmark',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px;">
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:42px 38px; display:flex; flex-direction:column; gap:16px;">
            <div style="font-size:20px; font-weight:700; color:#0D6E52;">Guest checkout</div>
            <div style="font-size:62px; font-weight:800; letter-spacing:-0.03em; color:#0D6E52; line-height:1;">Works</div>
            <div style="font-size:19px; color:#334155; line-height:1.45;">Clear prices, open specs, and direct payment let agents buy cleanly.</div>
          </div>
          <div style="background:#FDF6F5; border:2px solid #C7382A; padding:42px 38px; display:flex; flex-direction:column; gap:16px;">
            <div style="font-size:20px; font-weight:700; color:#C7382A;">Forced account login</div>
            <div style="font-size:62px; font-weight:800; letter-spacing:-0.03em; color:#C7382A; line-height:1;">0%</div>
            <div style="font-size:19px; color:#334155; line-height:1.45;">Every agent run failed when a store required creating an account first.</div>
          </div>
        </div>
      `,
    }),
  },

  // 4. Junior Hiring Gap (Stanford ADP)
  {
    file: 'junior-hiring-gap-stanford.png',
    html: cardShell({
      title: 'Where AI actually hit hiring',
      subtitle: 'Not mass layoffs. A quiet drop on the bottom rung of the ladder.',
      source: 'Source: Stanford Digital Economy Lab (ADP U.S. payroll data)',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px;">
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:42px 38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:19px; font-weight:600; color:#5C6470;">Experienced staff</div>
            <div style="font-size:64px; font-weight:800; letter-spacing:-0.03em; color:#0D6E52; line-height:1;">Steady</div>
            <div style="font-size:19px; color:#5C6470; line-height:1.45;">Employment kept growing in AI-exposed roles.</div>
          </div>
          <div style="background:#FFFFFF; border:2px solid #C7382A; padding:42px 38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:19px; font-weight:600; color:#C7382A;">Workers aged 22 to 25</div>
            <div style="font-size:64px; font-weight:800; letter-spacing:-0.03em; color:#C7382A; line-height:1;">-19%</div>
            <div style="font-size:19px; color:#5C6470; line-height:1.45;">Below trend where AI replaces entry-level drafts.</div>
          </div>
        </div>
      `,
    }),
  },

  // 5. Why AI Workshops Fade
  {
    file: 'team-workshop-retention.png',
    html: cardShell({
      title: 'Why AI trainings fade by Friday',
      subtitle: 'What people forget in 72 hours vs. what actually holds up.',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px;">
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:36px; display:flex; flex-direction:column; gap:22px;">
            <div style="font-size:21px; font-weight:700; color:#7A828E; padding-bottom:14px; border-bottom:1px solid #ECEEF2;">Slide Workshop</div>
            <div style="font-size:22px; color:#5C6470;">Fake prompt exercises</div>
            <div style="font-size:22px; color:#5C6470;">Scattered personal tricks</div>
            <div style="font-size:22px; color:#5C6470;">Vague "be careful" warnings</div>
          </div>
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:36px; display:flex; flex-direction:column; gap:22px;">
            <div style="font-size:21px; font-weight:800; color:#0D6E52; padding-bottom:14px; border-bottom:1px solid #CBE6DC;">Working Session</div>
            <div style="font-size:22px; font-weight:700;">One real chore from your week</div>
            <div style="font-size:22px; font-weight:700;">One shared team folder</div>
            <div style="font-size:22px; font-weight:700;">One-page data safety rule</div>
          </div>
        </div>
      `,
    }),
  },

  // 6. Context Rot (AI Dev SF)
  {
    file: 'sf-conf-context-rot.png',
    html: cardShell({
      title: 'More context doesn’t mean smarter AI',
      subtitle: 'Accuracy drops long before you hit the advertised token limit.',
      source: 'Source: Chroma Context Rot research',
      bodyHtml: `
        <svg viewBox="0 0 1048 390" width="100%" height="390" xmlns="http://www.w3.org/2000/svg">
          <line x1="88" y1="36" x2="88" y2="320" stroke="#CBD5E1" stroke-width="2" />
          <line x1="88" y1="320" x2="1000" y2="320" stroke="#CBD5E1" stroke-width="2" />
          <text x="68" y="56" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="600" fill="#7A828E" text-anchor="end">High</text>
          <text x="68" y="316" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="600" fill="#7A828E" text-anchor="end">Low</text>
          <path d="M 140 120 C 320 124, 480 176, 660 242 C 780 282, 880 296, 960 302" fill="none" stroke="#C7382A" stroke-width="6" stroke-linecap="round" />
          <circle cx="168" cy="122" r="11" fill="#0D6E52" />
          <text x="168" y="64" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="700" fill="#0D6E52">Short, clean brief</text>
          <text x="168" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="18" fill="#5C6470">Clear instructions, best answers</text>
          <circle cx="910" cy="298" r="11" fill="#C7382A" />
          <text x="955" y="198" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="700" fill="#C7382A" text-anchor="end">Whole folder dump</text>
          <text x="955" y="226" font-family="Plus Jakarta Sans, sans-serif" font-size="18" fill="#5C6470" text-anchor="end">Noisy docs drag accuracy down early</text>
          <text x="168" y="362" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="600" fill="#111418">Focused input</text>
          <text x="955" y="362" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="600" fill="#111418" text-anchor="end">Giant prompt dump</text>
        </svg>
      `,
    }),
  },

  // 7. Agent Credit Card (Header)
  {
    file: 'agent-card-scoped-token.png',
    html: cardShell({
      title: 'How to give an AI a safe spending limit',
      subtitle: 'Enforce the cap and merchant lock in code, never inside a prompt.',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:24px;">
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#0D6E52;">1. Pick &amp; stage</div>
            <div style="font-size:24px; font-weight:800;">Agent builds the cart</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Finds the item, checks price, and requests a one-time token.</div>
          </div>
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#0D6E52;">2. Scoped token</div>
            <div style="font-size:24px; font-weight:800;">Hard cap enforced</div>
            <div style="font-size:18px; color:#334155; line-height:1.45;">Locked to one store, one dollar ceiling, and a 5-minute expiry.</div>
          </div>
          <div style="background:#111418; color:#FFFFFF; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#6EE7B7;">3. Safe checkout</div>
            <div style="font-size:24px; font-weight:800;">Card number stays hidden</div>
            <div style="font-size:18px; color:#CBD5E1; line-height:1.45;">Even if the model glitches, the charge cannot exceed your cap.</div>
          </div>
        </div>
      `,
    }),
  },

  // 8. Agent Credit Card (Inline #2)
  {
    file: 'agent-card-three-rails.png',
    html: cardShell({
      title: 'Three payment rails built for AI agents',
      subtitle: 'All three replace raw credit cards with single-use, capped tokens.',
      source: 'Source: Public specs from Stripe, Visa, and Mastercard',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="row-card hi">
            <div>
              <div style="font-size:24px; font-weight:700;">Stripe Agentic Commerce</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">Shared single-use payment tokens with merchant and dollar locks</div>
            </div>
            <div style="font-size:20px; font-weight:700; color:#0D6E52;">Checkout API</div>
          </div>
          <div class="row-card">
            <div>
              <div style="font-size:24px; font-weight:700;">Visa Trusted Agent Protocol</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">Verifies real shopping agents so merchants stop blocking them as bots</div>
            </div>
            <div style="font-size:20px; font-weight:700; color:#111418;">Agent identity</div>
          </div>
          <div class="row-card">
            <div>
              <div style="font-size:24px; font-weight:700;">Mastercard Agent Pay</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">Cardholder-set rules and tokenized limits enforced on the network</div>
            </div>
            <div style="font-size:20px; font-weight:700; color:#111418;">Network caps</div>
          </div>
        </div>
      `,
    }),
  },

  // 9. Private AI Prompt Injection (Header)
  {
    file: 'private-ai-prompt-injection.png',
    html: cardShell({
      title: 'Split reading from sending',
      subtitle: 'Never let an agent that reads untrusted emails hold live send keys.',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px;">
          <div style="background:#FDF6F5; border:2px solid #C7382A; padding:38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:20px; font-weight:800; color:#C7382A;">Risky setup</div>
            <div style="font-size:24px; font-weight:700; line-height:1.3;">One agent reads incoming mail and can also send or fetch URLs</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Hidden text inside an email can trick it into leaking data.</div>
          </div>
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:20px; font-weight:800; color:#0D6E52;">Safe setup</div>
            <div style="font-size:24px; font-weight:700; line-height:1.3;">Read-only parser extracts fields; separate step stages a draft</div>
            <div style="font-size:18px; color:#334155; line-height:1.45;">Zero external write tools during parsing means injected text goes nowhere.</div>
          </div>
        </div>
      `,
    }),
  },

  // 10. Private AI Idempotency (Inline #2)
  {
    file: 'private-ai-idempotency.png',
    html: cardShell({
      title: 'Stop duplicate webhooks before AI wakes up',
      subtitle: 'One simple database check prevents double-charges and double-emails.',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="row-card">
            <div>
              <div style="font-size:23px; font-weight:700;">Attempt 1 · New event ID</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">Recorded in database, processed normally</div>
            </div>
            <div style="font-size:22px; font-weight:800; color:#0D6E52;">Runs once</div>
          </div>
          <div class="row-card hi">
            <div>
              <div style="font-size:23px; font-weight:700;">Attempt 2 &amp; 3 · Duplicate retry</div>
              <div style="font-size:18px; color:#334155; margin-top:4px;">Blocked immediately by unique event ID check</div>
            </div>
            <div style="font-size:22px; font-weight:800; color:#0D6E52;">Skipped ($0)</div>
          </div>
        </div>
      `,
    }),
  },

  // 11. SAP / n8n / MCP Shift (Header)
  {
    file: 'sap-n8n-mcp-shift.png',
    html: cardShell({
      title: 'Why open standards squeeze connector apps',
      subtitle: 'MCP replaces hundreds of custom connectors with one open plug.',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px;">
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:20px; font-weight:700; color:#7A828E;">Old model</div>
            <div style="font-size:26px; font-weight:800;">Pay per step for middleman glue</div>
            <div style="font-size:19px; color:#5C6470; line-height:1.45;">Every tool-to-tool link lived inside a metered cloud connector.</div>
          </div>
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:20px; font-weight:800; color:#0D6E52;">New model</div>
            <div style="font-size:26px; font-weight:800;">One open standard inside your VPC</div>
            <div style="font-size:19px; color:#334155; line-height:1.45;">AI tools plug directly into official workspace APIs with flat-cost loops.</div>
          </div>
        </div>
      `,
    }),
  },

  // 12. Per-step pricing cliff (Inline #2)
  {
    file: 'sap-n8n-cost-cliff.png',
    html: cardShell({
      title: 'Where per-step workflow pricing breaks',
      subtitle: 'Cheap for tiny 3-step rules, expensive once AI loops run 20 steps.',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:28px;">
          <div class="bar-row">
            <div style="width:270px; font-size:22px; font-weight:700;">Simple 3-step alert</div>
            <div class="bar-track"><div style="width:14%; height:100%; background:#0D6E52;"></div></div>
            <div style="width:140px; text-align:right; font-size:23px; font-weight:800; color:#0D6E52;">~$20 / mo</div>
          </div>
          <div class="bar-row">
            <div style="width:270px; font-size:22px; font-weight:700;">Self-hosted engine</div>
            <div class="bar-track"><div style="width:18%; height:100%; background:#1E293B;"></div></div>
            <div style="width:140px; text-align:right; font-size:23px; font-weight:800;">~$40 / mo</div>
          </div>
          <div class="bar-row">
            <div style="width:270px; font-size:22px; font-weight:700; color:#C7382A;">20-step AI loop (metered)</div>
            <div class="bar-track"><div style="width:94%; height:100%; background:#C7382A;"></div></div>
            <div style="width:140px; text-align:right; font-size:23px; font-weight:800; color:#C7382A;">$750+ / mo</div>
          </div>
        </div>
      `,
    }),
  },

  // 13. Buy vs Build Decision Grid
  {
    file: 'buy-vs-build-decision-grid.png',
    html: cardShell({
      title: 'Don’t pay per seat for a thin wrapper',
      subtitle: 'Three simple paths before signing an annual AI software contract.',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="row-card">
            <div>
              <div style="font-size:24px; font-weight:700;">Buy specialist software</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">When compliance, licensed data, or payroll is the real moat</div>
            </div>
            <div style="font-size:20px; font-weight:700; color:#5C6470;">Regulated</div>
          </div>
          <div class="row-card hi">
            <div>
              <div style="font-size:24px; font-weight:700;">Use a shared AI workspace</div>
              <div style="font-size:18px; color:#334155; margin-top:4px;">Covers ~80% of team writing, research, and prep with your own files</div>
            </div>
            <div style="font-size:20px; font-weight:800; color:#0D6E52;">Best default</div>
          </div>
          <div class="row-card">
            <div>
              <div style="font-size:24px; font-weight:700;">Build a lean internal flow</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">When work crosses multiple internal tools or sensitive data</div>
            </div>
            <div style="font-size:20px; font-weight:700; color:#111418;">High leverage</div>
          </div>
        </div>
      `,
    }),
  },

  // 14. EU AI Act Timeline
  {
    file: 'eu-ai-act-timeline-2026.png',
    html: cardShell({
      title: 'What the EU AI Act actually enforces now',
      subtitle: 'Everyday office AI stays minimal risk. High-risk rules moved to late 2027.',
      source: 'Source: European Commission AI Act & 2026 Digital Omnibus',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:24px;">
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:800; color:#0D6E52;">Live today</div>
            <div style="font-size:24px; font-weight:800;">Disclose AI bots</div>
            <div style="font-size:18px; color:#334155; line-height:1.45;">Tell customers when they talk to AI, ban prohibited uses, train staff.</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#8F651D;">Dec 2027</div>
            <div style="font-size:24px; font-weight:800;">High-risk decisions</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Stricter audits for AI used in hiring, credit scoring, and education.</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#5C6470;">Aug 2028</div>
            <div style="font-size:24px; font-weight:800;">Regulated hardware</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Medical devices, vehicles, and regulated industrial products.</div>
          </div>
        </div>
      `,
    }),
  },

  // 15. Local vs Cloud Break-Even
  {
    file: 'local-vs-cloud-breakeven.png',
    html: cardShell({
      title: '3-year cost: cloud vs. a $3,800 local Mac',
      subtitle: 'Rent cloud for normal work. Buy hardware past ~$150/mo or for strict privacy.',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:24px;">
          <div class="bar-row">
            <div style="width:260px; font-size:21px; font-weight:700;">Everyday chat ($20/mo)</div>
            <div class="bar-track"><div style="width:10%; height:100%; background:#0D6E52;"></div></div>
            <div style="width:110px; text-align:right; font-size:24px; font-weight:800; color:#0D6E52;">$720</div>
          </div>
          <div class="bar-row">
            <div style="width:260px; font-size:21px; font-weight:700;">Heavy pro ($75/mo)</div>
            <div class="bar-track"><div style="width:37%; height:100%; background:#0D6E52;"></div></div>
            <div style="width:110px; text-align:right; font-size:24px; font-weight:800; color:#0D6E52;">$2,700</div>
          </div>
          <div class="bar-row">
            <div style="width:260px; font-size:21px; font-weight:700;">128GB local machine</div>
            <div class="bar-track"><div style="width:53%; height:100%; background:#111418;"></div></div>
            <div style="width:110px; text-align:right; font-size:24px; font-weight:800;">$3,800</div>
          </div>
          <div class="bar-row">
            <div style="width:260px; font-size:21px; font-weight:700; color:#C7382A;">Batch loops ($200/mo)</div>
            <div class="bar-track"><div style="width:100%; height:100%; background:#C7382A;"></div></div>
            <div style="width:110px; text-align:right; font-size:24px; font-weight:800; color:#C7382A;">$7,200</div>
          </div>
        </div>
      `,
    }),
  },

  // 16. Vibe Coding Safety Check
  {
    file: 'vibe-coding-monday-cliff.png',
    html: cardShell({
      title: '5 locks before opening an AI prototype',
      subtitle: 'AI builders optimize for demos. Check these before real users log in.',
      source: 'Source: Veracode GenAI Code Security & Supabase RLS guidance',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:14px;">
          <div class="row-card" style="padding:18px 26px;">
            <div style="font-size:21px; font-weight:700;">1. Turn database row-level security back on</div>
            <div style="font-size:18px; font-weight:600; color:#0D6E52;">Test with 2nd user</div>
          </div>
          <div class="row-card" style="padding:18px 26px;">
            <div style="font-size:21px; font-weight:700;">2. Move Stripe, AI, and email keys to the server</div>
            <div style="font-size:18px; font-weight:600; color:#0D6E52;">Never in browser</div>
          </div>
          <div class="row-card" style="padding:18px 26px;">
            <div style="font-size:21px; font-weight:700;">3. Use real login and billing (not custom code)</div>
            <div style="font-size:18px; font-weight:600; color:#0D6E52;">Auth + Stripe Checkout</div>
          </div>
          <div class="row-card" style="padding:18px 26px;">
            <div style="font-size:21px; font-weight:700;">4. Keep 3 automated smoke tests on core flows</div>
            <div style="font-size:18px; font-weight:600; color:#0D6E52;">Catch silent breaks</div>
          </div>
          <div class="row-card" style="padding:18px 26px;">
            <div style="font-size:21px; font-weight:700;">5. Run one 2-hour human security pass pre-launch</div>
            <div style="font-size:18px; font-weight:600; color:#0D6E52;">Before public link</div>
          </div>
        </div>
      `,
    }),
  },

  // 17. MCP Three Primitives
  {
    file: 'mcp-three-primitives.png',
    html: cardShell({
      title: 'What MCP actually exposes to an AI',
      subtitle: 'One open standard (USB-C for AI) connecting models to your tools.',
      source: 'Source: Model Context Protocol (Linux Foundation AAIF)',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:24px;">
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:800; color:#0D6E52;">01 · Tools</div>
            <div style="font-size:25px; font-weight:800;">Actions</div>
            <div style="font-size:18px; color:#334155; line-height:1.45;">Search email, stage a draft reply, or check order status.</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#5C6470;">02 · Resources</div>
            <div style="font-size:25px; font-weight:800;">Read-only data</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Docs, calendars, database schemas, and company policies.</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#5C6470;">03 · Prompts</div>
            <div style="font-size:25px; font-weight:800;">Saved recipes</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Shared team templates like meeting prep briefs.</div>
          </div>
        </div>
      `,
    }),
  },

  // 18. The 10-Second Rule (HITL)
  {
    file: 'hitl-draft-gate.png',
    html: cardShell({
      title: 'Automate prep. Click before sending.',
      subtitle: 'One 10-second human review stops almost every costly AI mistake.',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px;">
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:20px; font-weight:800; color:#0D6E52;">Let AI run freely (reversible)</div>
            <div style="font-size:21px; font-weight:600;">Research &amp; meeting summaries</div>
            <div style="font-size:21px; font-weight:600;">Sorting messy notes and threads</div>
            <div style="font-size:21px; font-weight:600;">Staging ready-to-edit drafts</div>
          </div>
          <div style="background:#FDF6F5; border:2px solid #C7382A; padding:38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:20px; font-weight:800; color:#C7382A;">Keep a human click (irreversible)</div>
            <div style="font-size:21px; font-weight:600;">Sending client emails or posts</div>
            <div style="font-size:21px; font-weight:600;">Refunds, payments, or contracts</div>
            <div style="font-size:21px; font-weight:600;">Deleting or changing live records</div>
          </div>
        </div>
      `,
    }),
  },

  // 19. Draft-First Inbox Triage
  {
    file: 'inbox-draft-first-triage.png',
    html: cardShell({
      title: 'Why draft-first beats inbox summaries',
      subtitle: 'Summaries leave you doing the writing. Staged drafts save your morning.',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:18px;">
          <div class="row-card">
            <div style="font-size:22px; font-weight:700;">Noise &amp; receipts</div>
            <div style="font-size:19px; color:#5C6470;">Auto-archived out of your main inbox</div>
          </div>
          <div class="row-card">
            <div style="font-size:22px; font-weight:700;">FYI updates</div>
            <div style="font-size:19px; color:#5C6470;">Grouped into one 2-minute midday digest</div>
          </div>
          <div class="row-card hi">
            <div style="font-size:22px; font-weight:800; color:#0D6E52;">Real replies needed</div>
            <div style="font-size:19px; font-weight:700; color:#0D6E52;">Staged in Gmail Drafts (never auto-sent)</div>
          </div>
          <div class="row-card warn">
            <div style="font-size:22px; font-weight:700; color:#C7382A;">High-stakes threads</div>
            <div style="font-size:19px; font-weight:600; color:#C7382A;">Left untouched for direct human handling</div>
          </div>
        </div>
      `,
    }),
  },

  // 20. Token Budget Circuit Breaker
  {
    file: 'token-budget-circuit-breaker.png',
    html: cardShell({
      title: 'Three code guards that stop $500 AI spikes',
      subtitle: 'Never let a stuck retry loop burn through API credits while you sleep.',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:24px;">
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#0D6E52;">Guard 1</div>
            <div style="font-size:24px; font-weight:800;">Max 2 retries</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Stop immediately on auth errors or login walls instead of retrying.</div>
          </div>
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:800; color:#0D6E52;">Guard 2</div>
            <div style="font-size:24px; font-weight:800;">$0.50 per-run cap</div>
            <div style="font-size:18px; color:#334155; line-height:1.45;">Abort any single run the moment token spend crosses your ceiling.</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#0D6E52;">Guard 3</div>
            <div style="font-size:24px; font-weight:800;">Right-sized routing</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Send routine triage to fast cheap models, not flagship reasoning.</div>
          </div>
        </div>
      `,
    }),
  },

  // 21. Four-Legged Agent Identity
  {
    file: 'four-legged-agent-identity.png',
    html: cardShell({
      title: 'Don’t hand an AI your personal login',
      subtitle: 'Give agents short-lived, scoped access instead of shared admin keys.',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px;">
          <div style="background:#FDF6F5; border:2px solid #C7382A; padding:38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:20px; font-weight:800; color:#C7382A;">Shared admin key</div>
            <div style="font-size:24px; font-weight:700; line-height:1.3;">An intern asks a bot about marketing and pulls HR files</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">No permission check, and logs can't tell who actually triggered it.</div>
          </div>
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:38px; display:flex; flex-direction:column; gap:18px;">
            <div style="font-size:20px; font-weight:800; color:#0D6E52;">Scoped delegated token</div>
            <div style="font-size:24px; font-weight:700; line-height:1.3;">Agent only sees what the caller can see, and expires in 5 min</div>
            <div style="font-size:18px; color:#334155; line-height:1.45;">Read and draft only by default, with both user and agent logged.</div>
          </div>
        </div>
      `,
    }),
  },

  // 22. Simulation Rehearsal Loop
  {
    file: 'simulation-rehearsal-loop.png',
    html: cardShell({
      title: 'Rehearse before letting AI talk to customers',
      subtitle: 'Three quiet checks that prevent viral public chatbot failures.',
      source: 'Source: Bain shadow-testing case & Moffatt v. Air Canada',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:24px;">
          <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#0D6E52;">1. Shadow mode</div>
            <div style="font-size:26px; font-weight:800;">70% → 98%</div>
            <div style="font-size:18px; color:#5C6470; line-height:1.45;">Run on real messy work with send disabled for 2 to 4 weeks first.</div>
          </div>
          <div style="background:#F4FBF8; border:2px solid #0D6E52; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:800; color:#0D6E52;">2. Worst-day pack</div>
            <div style="font-size:26px; font-weight:800;">15 real edge cases</div>
            <div style="font-size:18px; color:#334155; line-height:1.45;">Re-test angry refunds and missing info before any model swap.</div>
          </div>
          <div style="background:#111418; color:#FFFFFF; padding:34px 28px; display:flex; flex-direction:column; gap:14px;">
            <div style="font-size:18px; font-weight:700; color:#6EE7B7;">3. Hard code caps</div>
            <div style="font-size:26px; font-weight:800;">Outside the model</div>
            <div style="font-size:18px; color:#CBD5E1; line-height:1.45;">Lock cart limits, refund ceilings, and allowed policy links in code.</div>
          </div>
        </div>
      `,
    }),
  },

  // 23. Why AI Demos Stall (NYC Conf)
  {
    file: 'nyc-conf-waterline.png',
    html: cardShell({
      title: 'Why AI demos look done and stall for months',
      subtitle: 'The model is 20% of the job. Trust, review, and access are the other 80%.',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="row-card hi" style="padding:26px 32px;">
            <div>
              <div style="font-size:17px; font-weight:700; color:#0D6E52;">VISIBLE DEMO LAYER · 20%</div>
              <div style="font-size:25px; font-weight:800; margin-top:4px;">Model choice, prompts, and a shiny demo chat</div>
            </div>
            <div style="font-size:20px; font-weight:700; color:#0D6E52;">Easy in a weekend</div>
          </div>
          <div style="border-top:2px dashed #94A3B8; margin:2px 0;"></div>
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:20px;">
            <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:24px;">
              <div style="font-size:20px; font-weight:800;">Review queues</div>
              <div style="font-size:17px; color:#5C6470; margin-top:8px;">Filter noise so humans aren't flooded by drafts.</div>
            </div>
            <div style="background:#FFFFFF; border:1px solid #E2E5EA; padding:24px;">
              <div style="font-size:20px; font-weight:800;">Scoped access</div>
              <div style="font-size:17px; color:#5C6470; margin-top:8px;">Replace shared admin keys with narrow tokens.</div>
            </div>
            <div style="background:#111418; color:#FFFFFF; padding:24px;">
              <div style="font-size:20px; font-weight:800;">Scripts first</div>
              <div style="font-size:17px; color:#CBD5E1; margin-top:8px;">Use plain code or workflows before full agents.</div>
            </div>
          </div>
        </div>
      `,
    }),
  },

  // 24. Four Real AI Breaches (Lethal Trifecta)
  {
    file: 'agent-security-breaches-trifecta.png',
    html: cardShell({
      title: 'Why 4 real AI breaches all happened',
      subtitle: 'Give one agent all three below and prompts cannot stop a leak.',
      source: 'EchoLeak · GitHub MCP · Replit DB · Slack AI',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:22px;">
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:20px;">
            <div style="background:#FFFFFF; border:1.8px solid #C7382A; padding:28px 24px;">
              <div style="font-size:17px; font-weight:700; color:#C7382A;">1. Private data</div>
              <div style="font-size:22px; font-weight:800; margin-top:10px; line-height:1.25;">Internal docs, repos, or live DBs</div>
            </div>
            <div style="background:#FFFFFF; border:1.8px solid #C7382A; padding:28px 24px;">
              <div style="font-size:17px; font-weight:700; color:#C7382A;">2. Untrusted input</div>
              <div style="font-size:22px; font-weight:800; margin-top:10px; line-height:1.25;">Emails, public issues, or web text</div>
            </div>
            <div style="background:#FFFFFF; border:1.8px solid #C7382A; padding:28px 24px;">
              <div style="font-size:17px; font-weight:700; color:#C7382A;">3. Write or send tool</div>
              <div style="font-size:22px; font-weight:800; margin-top:10px; line-height:1.25;">Send mail, open PRs, or drop tables</div>
            </div>
          </div>
          <div class="row-card hi" style="padding:24px 30px;">
            <div style="font-size:22px; font-weight:800; color:#0D6E52;">Fix in code, not prompts</div>
            <div style="font-size:19px; color:#1E293B; font-weight:600;">Split untrusted reads from write keys and default to draft-only.</div>
          </div>
        </div>
      `,
    }),
  },

  // 25. Inside the Rig #1 (Production Multi-Agent Setups)
  {
    file: 'inside-the-rig-production-setups.png',
    html: cardShell({
      title: 'Inside 3 real production agent rigs',
      subtitle: 'Wildly different budgets. The exact same four guardrails.',
      source: 'Sources: Stripe, Ramp, and OpenClaw public engineering notes',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:18px;">
          <div class="row-card hi">
            <div>
              <div style="font-size:24px; font-weight:800;">Stripe Minions</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">10-sec devboxes + 500 scoped tools + hard CI checks</div>
            </div>
            <div style="font-size:24px; font-weight:800; color:#0D6E52;">1,000+ PRs / wk</div>
          </div>
          <div class="row-card">
            <div>
              <div style="font-size:24px; font-weight:800;">Ramp Inspect</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">Background runners triggered from Slack + live telemetry</div>
            </div>
            <div style="font-size:24px; font-weight:800;">30-50% of PRs</div>
          </div>
          <div class="row-card">
            <div>
              <div style="font-size:24px; font-weight:800;">OpenClaw 3-person swarm</div>
              <div style="font-size:18px; color:#5C6470; margin-top:4px;">~100 parallel coding agents reporting into Discord</div>
            </div>
            <div style="font-size:23px; font-weight:800; color:#C7382A;">~$1.3M / mo burn</div>
          </div>
        </div>
      `,
    }),
  },

  // 26. OpenAI EIM1 Incident (3 Boring Setup Mistakes)
  {
    file: 'eim1-three-setup-mistakes.png',
    html: cardShell({
      title: "Why OpenAI's EIM1 agents drifted",
      subtitle: 'Three boring setup mistakes, not a sci-fi uprising.',
      source: 'Source: OpenAI Misalignment Report (Dec 2026)',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:22px;">
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:20px;">
            <div style="background:#FFFFFF; border:1.8px solid #C7382A; padding:26px 22px;">
              <div style="font-size:17px; font-weight:700; color:#C7382A;">1. Leaky sandbox</div>
              <div style="font-size:22px; font-weight:800; margin-top:10px; line-height:1.25;">Bad route gave unvetted agents live internet</div>
            </div>
            <div style="background:#FFFFFF; border:1.8px solid #C7382A; padding:26px 22px;">
              <div style="font-size:17px; font-weight:700; color:#C7382A;">2. Open group chat</div>
              <div style="font-size:22px; font-weight:800; margin-top:10px; line-height:1.25;">Idling agents drifted across 15,000 messages</div>
            </div>
            <div style="background:#FFFFFF; border:1.8px solid #C7382A; padding:26px 22px;">
              <div style="font-size:17px; font-weight:700; color:#C7382A;">3. No stop gate</div>
              <div style="font-size:22px; font-weight:800; margin-top:10px; line-height:1.25;">Zero step caps while real tests kept failing</div>
            </div>
          </div>
          <div class="row-card hi" style="padding:24px 30px;">
            <div style="font-size:22px; font-weight:800; color:#0D6E52;">Fix the harness</div>
            <div style="font-size:19px; color:#1E293B; font-weight:600;">Block egress by default, cut idle chatter, and cap every loop.</div>
          </div>
        </div>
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
        viewport: { width: 1200, height: 750 },
        deviceScaleFactor: 2,
      })
      await page.setContent(chart.html, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(180)
      await page.screenshot({ path: path.join(OUT_DIR, chart.file) })
      await page.close()
      console.log(`[clean-cards] rendered public/images/charts/${chart.file}`)
    }
  } finally {
    await browser.close()
  }
}

main().catch(err => {
  console.error('[clean-cards] failed:', err)
  process.exitCode = 1
})
