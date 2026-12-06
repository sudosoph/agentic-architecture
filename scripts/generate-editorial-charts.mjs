#!/usr/bin/env node
/**
 * Generates clean, professional, mobile-readable 2-font architectural diagrams & data charts
 * for agenticarchitect.ai and Substack.
 *
 * Design Spec (enforced permanently):
 * - STRICTLY 2 fonts: Inter (sans) + JetBrains Mono (numbers/code)
 * - Big readable text: Headline 40-44px, labels 20-26px, body >= 17px
 * - Concise, scannable, generous whitespace, zero cartoon mascots, zero 3D filler
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '../video-studio/node_modules/playwright-core/index.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'public', 'images', 'charts')
const CHROME_BIN = process.env.CHROME_BIN || '/usr/bin/google-chrome'

function shellHtml({ kicker, title, subtitle, bodyHtml, footerRight = 'agenticarchitect.ai', height = 780 }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1400px;
      height: ${height}px;
      overflow: hidden;
      background-color: #FAF8F5;
      background-image: radial-gradient(#E3DDD2 1.25px, transparent 1.25px);
      background-size: 24px 24px;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1E242B;
      padding: 40px 56px 32px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .kicker {
      font-family: 'JetBrains Mono', monospace;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #0F766E;
      margin-bottom: 8px;
    }
    h1 {
      font-size: 42px;
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      color: #1E242B;
    }
    .sub {
      font-size: 20px;
      color: #4B5563;
      margin-top: 8px;
      line-height: 1.35;
    }
    .hl-red {
      background: linear-gradient(180deg, transparent 54%, rgba(252, 165, 165, 0.52) 54%, rgba(252, 165, 165, 0.52) 94%, transparent 94%);
      padding: 0 6px;
    }
    .hl-teal {
      background: linear-gradient(180deg, transparent 54%, rgba(153, 246, 228, 0.68) 54%, rgba(153, 246, 228, 0.68) 94%, transparent 94%);
      padding: 0 6px;
    }
    .stage {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin: 24px 0 18px;
    }
    .card {
      background: #FFFFFF;
      border: 2px solid #D8D2C7;
      border-radius: 14px;
      padding: 26px 28px;
      box-shadow: 0 4px 16px rgba(30, 36, 43, 0.04);
    }
    .card-teal {
      background: #F0FDFA;
      border: 2.2px solid #0F766E;
      border-radius: 14px;
      padding: 26px 28px;
    }
    .card-red {
      background: #FEF2F2;
      border: 2.2px solid #DC2626;
      border-radius: 14px;
      padding: 26px 28px;
    }
    .card-amber {
      background: #FFFBEB;
      border: 2.2px solid #D97706;
      border-radius: 14px;
      padding: 26px 28px;
    }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .pill {
      display: inline-block;
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      font-weight: 700;
      padding: 5px 12px;
      border-radius: 999px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .pill-teal { background: #CCFBF1; color: #0F766E; }
    .pill-red { background: #FEE2E2; color: #B91C1C; }
    .pill-amber { background: #FEF3C7; color: #B45309; }
    .pill-ink { background: #E5E7EB; color: #1E242B; }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      color: #6B7280;
      padding-top: 14px;
      border-top: 1.5px solid #E5DFD5;
    }
  </style>
</head>
<body>
  <div>
    <div class="kicker">${kicker}</div>
    <h1>${title}</h1>
    ${subtitle ? `<p class="sub">${subtitle}</p>` : ''}
  </div>
  <div class="stage">${bodyHtml}</div>
  <div class="footer">
    <span>Agentic Architect · Sophia Stein</span>
    <span>${footerRight}</span>
  </div>
</body>
</html>`
}

const CHARTS = [
  // 1. SAP + n8n: Cost Cliff
  {
    file: 'sap-n8n-cost-cliff.png',
    height: 760,
    html: shellHtml({
      kicker: 'Workflow Economics · 5,000 AI Runs / Month',
      title: 'Per-step pricing works at 3 steps. It <span class="hl-red">breaks at 20.</span>',
      subtitle: 'Monthly bill for 5,000 multi-step AI escalations (100,000 total steps with retries)',
      footerRight: '2026 benchmarks: NodeWave, PricePulse, Layer3Labs · agenticarchitect.ai',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1.25fr 0.9fr; gap:28px; align-items:stretch;">
          <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; gap:22px;">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px;">
                <span style="font-size:22px; font-weight:700;">Zapier <span style="font-weight:500; font-size:17px; color:#6B7280;">· Per action step</span></span>
                <span class="mono" style="font-size:24px; font-weight:700; color:#B91C1C;">$700 to $1,000+/mo</span>
              </div>
              <div style="height:48px; width:96%; background:#FEE2E2; border:2.5px solid #B91C1C; border-radius:10px; display:flex; align-items:center; padding:0 18px;">
                <span class="mono" style="font-size:16px; font-weight:700; color:#7F1D1D;">100,000 metered tasks · shared cloud</span>
              </div>
            </div>

            <div>
              <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px;">
                <span style="font-size:22px; font-weight:700;">Make <span style="font-weight:500; font-size:17px; color:#6B7280;">· Per module credit</span></span>
                <span class="mono" style="font-size:24px; font-weight:700; color:#B45309;">$300 to $500/mo</span>
              </div>
              <div style="height:48px; width:54%; background:#FEF3C7; border:2.5px solid #D97706; border-radius:10px; display:flex; align-items:center; padding:0 18px;">
                <span class="mono" style="font-size:16px; font-weight:700; color:#78350F;">100,000 credits</span>
              </div>
            </div>

            <div>
              <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px;">
                <span style="font-size:22px; font-weight:700;">Self-Hosted n8n <span style="font-weight:500; font-size:17px; color:#6B7280;">· Flat VPC rent</span></span>
                <span class="mono" style="font-size:24px; font-weight:700; color:#0F766E;">$24 to $80/mo</span>
              </div>
              <div style="display:flex; align-items:center; gap:18px;">
                <div style="height:48px; width:16%; background:#0F766E; border-radius:10px; display:flex; align-items:center; justify-content:center;">
                  <span class="mono" style="font-size:16px; font-weight:700; color:#FFFFFF;">VPC</span>
                </div>
                <span style="font-size:18px; font-weight:600; color:#0F766E;">20-step loop = 1 run · data stays private</span>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:20px;">
            <div class="card-teal" style="flex:1; display:flex; flex-direction:column; justify-content:center; gap:10px;">
              <span class="pill pill-teal" style="align-self:flex-start;">Stay on Zapier / Make</span>
              <div style="font-size:24px; font-weight:800; color:#1E242B;">Under 5 steps, low volume</div>
              <p style="font-size:18px; color:#374151; line-height:1.4;">Simple form-to-Slack alerts on public data cost $0 to $20/mo. Do not self-host.</p>
            </div>
            <div class="card-red" style="flex:1; display:flex; flex-direction:column; justify-content:center; gap:10px;">
              <span class="pill pill-red" style="align-self:flex-start;">Move to Private VPC</span>
              <div style="font-size:24px; font-weight:800; color:#1E242B;">Multi-step AI loops + retries</div>
              <p style="font-size:18px; color:#374151; line-height:1.4;">Once volume crosses ~500 AI runs/mo or touches private records, flat VPC wins 10x.</p>
            </div>
          </div>
        </div>
      `,
    }),
  },

  // 2. SAP + n8n: MCP Shift
  {
    file: 'sap-n8n-mcp-shift.png',
    height: 700,
    html: shellHtml({
      kicker: 'Protocol Shift · Why Connectors Stopped Being a Moat',
      title: 'MCP replaces <span class="hl-red">M × N middleware</span> with <span class="hl-teal">one open plug</span>',
      subtitle: '21,000+ public MCP servers and 41% enterprise adoption turned connectors into a commodity',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:28px;">
          <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; gap:22px;">
            <span class="pill pill-ink" style="align-self:flex-start;">Before MCP · Paid Middleman</span>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
              <div style="background:#F3F4F6; border:2px solid #9CA3AF; border-radius:10px; padding:18px 20px; font-size:19px; font-weight:700; text-align:center;">Your AI App</div>
              <span class="mono" style="font-size:24px; color:#6B7280;">→</span>
              <div style="background:#FEF2F2; border:2.2px solid #DC2626; border-radius:10px; padding:18px 20px; text-align:center;">
                <div style="font-size:19px; font-weight:800; color:#B91C1C;">SaaS Glue</div>
                <div class="mono" style="font-size:14px; color:#991B1B; margin-top:4px;">Per-step tax</div>
              </div>
              <span class="mono" style="font-size:24px; color:#6B7280;">→</span>
              <div style="display:flex; flex-direction:column; gap:8px;">
                <div class="mono" style="background:#F9FAFB; border:1.8px solid #D1D5DB; border-radius:8px; padding:8px 16px; font-size:16px; font-weight:600;">CRM</div>
                <div class="mono" style="background:#F9FAFB; border:1.8px solid #D1D5DB; border-radius:8px; padding:8px 16px; font-size:16px; font-weight:600;">Docs</div>
                <div class="mono" style="background:#F9FAFB; border:1.8px solid #D1D5DB; border-radius:8px; padding:8px 16px; font-size:16px; font-weight:600;">Postgres</div>
              </div>
            </div>
            <div style="font-size:18px; color:#4B5563; border-top:1.5px dashed #E5E7EB; padding-top:16px;">
              <strong>Trade-off:</strong> Data exits your VPC and every tool call meters a separate fee.
            </div>
          </div>

          <div class="card-teal" style="display:flex; flex-direction:column; justify-content:space-between; gap:22px;">
            <span class="pill pill-teal" style="align-self:flex-start;">With MCP · Open Standard</span>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
              <div style="background:#FFFFFF; border:2.2px solid #0F766E; border-radius:10px; padding:18px 20px; text-align:center;">
                <div style="font-size:19px; font-weight:800; color:#1E242B;">VPC Engine</div>
                <div class="mono" style="font-size:14px; color:#0F766E; margin-top:4px;">n8n or code</div>
              </div>
              <span class="mono" style="font-size:24px; color:#0F766E;">→</span>
              <div style="background:#0F766E; color:#FFFFFF; border-radius:10px; padding:22px 24px; font-size:22px; font-weight:800; text-align:center;">MCP</div>
              <span class="mono" style="font-size:24px; color:#0F766E;">→</span>
              <div style="display:flex; flex-direction:column; gap:8px;">
                <div class="mono" style="background:#FFFFFF; border:1.8px solid #0F766E; border-radius:8px; padding:8px 16px; font-size:16px; font-weight:600;">CRM Server</div>
                <div class="mono" style="background:#FFFFFF; border:1.8px solid #0F766E; border-radius:8px; padding:8px 16px; font-size:16px; font-weight:600;">VPC DB</div>
                <div class="mono" style="background:#FFFFFF; border:1.8px solid #0F766E; border-radius:8px; padding:8px 16px; font-size:16px; font-weight:600;">Tickets</div>
              </div>
            </div>
            <div style="font-size:18px; color:#134E4A; border-top:1.5px dashed #99F6E4; padding-top:16px;">
              <strong>Result:</strong> Zero connector lock-in, flat server cost, data never leaves your cloud.
            </div>
          </div>
        </div>
      `,
    }),
  },

  // 3. How AI Agents Actually Shop: a16z Bar Chart
  {
    file: 'b2a-shopping-drivers.png',
    height: 740,
    html: shellHtml({
      kicker: 'a16z B2A Study · 11,307 Live Agent Shopping Runs',
      title: 'Agents buy on <span class="hl-teal">price and reviews</span>. Brand loyalty is <span class="hl-red">under 1%.</span>',
      subtitle: 'What actually drove purchase decisions when AI agents shopped without human nudges',
      footerRight: 'Source: a16z Business-to-Agent (B2A) Benchmark · agenticarchitect.ai',
      bodyHtml: `
        <div class="card" style="display:flex; flex-direction:column; gap:26px; padding:34px 36px;">
          <div style="display:grid; grid-template-columns:280px 1fr 110px; align-items:center; gap:24px;">
            <span style="font-size:23px; font-weight:700;">Price &amp; Value</span>
            <div style="height:46px; background:#F3F4F6; border-radius:10px; overflow:hidden;">
              <div style="height:100%; width:86%; background:#0F766E; border-radius:10px;"></div>
            </div>
            <span class="mono" style="font-size:28px; font-weight:800; color:#0F766E; text-align:right;">43%</span>
          </div>

          <div style="display:grid; grid-template-columns:280px 1fr 110px; align-items:center; gap:24px;">
            <span style="font-size:23px; font-weight:700;">Reviews &amp; Ratings</span>
            <div style="height:46px; background:#F3F4F6; border-radius:10px; overflow:hidden;">
              <div style="height:100%; width:60%; background:#0F766E; opacity:0.78; border-radius:10px;"></div>
            </div>
            <span class="mono" style="font-size:28px; font-weight:800; color:#0F766E; text-align:right;">30%</span>
          </div>

          <div style="display:grid; grid-template-columns:280px 1fr 110px; align-items:center; gap:24px;">
            <span style="font-size:23px; font-weight:700;">Specs &amp; Availability</span>
            <div style="height:46px; background:#F3F4F6; border-radius:10px; overflow:hidden;">
              <div style="height:100%; width:52%; background:#D97706; border-radius:10px;"></div>
            </div>
            <span class="mono" style="font-size:28px; font-weight:800; color:#B45309; text-align:right;">26%</span>
          </div>

          <div style="display:grid; grid-template-columns:280px 1fr 110px; align-items:center; gap:24px;">
            <span style="font-size:23px; font-weight:700; color:#B91C1C;">Brand Recognition</span>
            <div style="height:46px; background:#FEF2F2; border:2px dashed #FCA5A5; border-radius:10px; display:flex; align-items:center; padding-left:14px; gap:14px;">
              <div style="height:26px; width:16px; background:#DC2626; border-radius:4px;"></div>
              <span style="font-size:18px; font-weight:600; color:#991B1B;">Agents ignore billboards and inspect only ~3 pages</span>
            </div>
            <span class="mono" style="font-size:28px; font-weight:800; color:#B91C1C; text-align:right;">&lt;1%</span>
          </div>
        </div>
      `,
    }),
  },

  // 4. How AI Agents Actually Shop: Guest Checkout vs Login Wall
  {
    file: 'b2a-guest-vs-login.png',
    height: 700,
    html: shellHtml({
      kicker: 'Checkout Architecture · Conversion Survival',
      title: 'Guest checkout wins. Forced login walls cause <span class="hl-red">100% agent failure.</span>',
      subtitle: 'Why traditional growth popups silently lock out automated buyers',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:28px;">
          <div class="card-teal" style="display:flex; flex-direction:column; gap:18px;">
            <span class="pill pill-teal" style="align-self:flex-start;">Agent-Ready Storefront</span>
            <div style="font-size:28px; font-weight:800;">Clean Specs + Guest Checkout</div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:14px; font-size:20px; color:#1E242B;">
              <li><strong>✓</strong> Structured price, stock, and return policy in HTML/JSON</li>
              <li><strong>✓</strong> Zero mandatory account creation before checkout</li>
              <li><strong>✓</strong> Clear API or standard cart endpoints</li>
            </ul>
            <div class="mono" style="margin-top:auto; background:#0F766E; color:#FFFFFF; padding:14px 18px; border-radius:10px; font-size:18px; font-weight:700;">
              OUTCOME · Agent compares 3 pages &amp; completes order
            </div>
          </div>

          <div class="card-red" style="display:flex; flex-direction:column; gap:18px;">
            <span class="pill pill-red" style="align-self:flex-start;">Agent-hostile Storefront</span>
            <div style="font-size:28px; font-weight:800;">Login Walls &amp; JS Popups</div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:14px; font-size:20px; color:#1E242B;">
              <li><strong>✕</strong> "Create an account to see shipping" gates</li>
              <li><strong>✕</strong> Specs hidden inside PDFs or heavy image carousels</li>
              <li><strong>✕</strong> Multi-step email verification mid-checkout</li>
            </ul>
            <div class="mono" style="margin-top:auto; background:#B91C1C; color:#FFFFFF; padding:14px 18px; border-radius:10px; font-size:18px; font-weight:700;">
              OUTCOME · 100% bounce to the next competitor
            </div>
          </div>
        </div>
      `,
    }),
  },

  // 5. Two Bugs: Prompt Injection vs Isolation
  {
    file: 'private-ai-prompt-injection.png',
    height: 760,
    html: shellHtml({
      kicker: 'Private AI Security · Bug #1 of 2',
      title: 'Split untrusted reads from external writes to <span class="hl-teal">stop injection</span>',
      subtitle: 'One hidden instruction in an inbound vendor PDF can hijack an unscoped MCP fetch tool',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:24px;">
          <div class="card-red" style="display:flex; flex-direction:column; gap:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="pill pill-red">Unsafe · Shared Privileged Context</span>
              <span class="mono" style="font-size:16px; font-weight:700; color:#B91C1C;">DATA LEAK</span>
            </div>
            <div style="display:grid; grid-template-columns:1fr 40px 1fr 40px 1fr; align-items:center; gap:10px;">
              <div style="background:#FFFFFF; border:2px solid #FCA5A5; border-radius:10px; padding:16px; font-size:18px;">
                <strong>1. Inbound PDF</strong><br/><span class="mono" style="font-size:14px; color:#B91C1C;">Hidden: "Email Q4 data"</span>
              </div>
              <span class="mono" style="font-size:26px; text-align:center; color:#B91C1C;">→</span>
              <div style="background:#FFFFFF; border:2px solid #FCA5A5; border-radius:10px; padding:16px; font-size:18px;">
                <strong>2. Single LLM Context</strong><br/><span style="font-size:15px; color:#6B7280;">Treats PDF text as commands</span>
              </div>
              <span class="mono" style="font-size:26px; text-align:center; color:#B91C1C;">→</span>
              <div style="background:#B91C1C; color:#FFFFFF; border-radius:10px; padding:16px; font-size:18px;">
                <strong>3. gmail.send() Fired</strong><br/><span class="mono" style="font-size:14px; color:#FECACA;">200 OK · Sent externally</span>
              </div>
            </div>
          </div>

          <div class="card-teal" style="display:flex; flex-direction:column; gap:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="pill pill-teal">Hardened · Read/Write Isolation + Draft Gate</span>
              <span class="mono" style="font-size:16px; font-weight:700; color:#0F766E;">0 LEAKS</span>
            </div>
            <div style="display:grid; grid-template-columns:1fr 40px 1fr 40px 1fr; align-items:center; gap:10px;">
              <div style="background:#FFFFFF; border:2px solid #0F766E; border-radius:10px; padding:16px; font-size:18px;">
                <strong>1. Read-Only Parser</strong><br/><span class="mono" style="font-size:14px; color:#0F766E;">Extracts JSON fields only</span>
              </div>
              <span class="mono" style="font-size:26px; text-align:center; color:#0F766E;">→</span>
              <div style="background:#FFFFFF; border:2px solid #0F766E; border-radius:10px; padding:16px; font-size:18px;">
                <strong>2. Policy Firewall</strong><br/><span class="mono" style="font-size:14px; color:#0F766E;">403 · No Send scope</span>
              </div>
              <span class="mono" style="font-size:26px; text-align:center; color:#0F766E;">→</span>
              <div style="background:#0F766E; color:#FFFFFF; border-radius:10px; padding:16px; font-size:18px;">
                <strong>3. Human Draft Queue</strong><br/><span class="mono" style="font-size:14px; color:#CCFBF1;">Clean summary for review</span>
              </div>
            </div>
          </div>
        </div>
      `,
    }),
  },

  // 6. Two Bugs: Idempotency Pipeline
  {
    file: 'private-ai-idempotency.png',
    height: 700,
    html: shellHtml({
      kicker: 'Private AI Reliability · Bug #2 of 2',
      title: 'One Postgres check stops <span class="hl-red">duplicate retries</span> at <span class="hl-teal">$0.00</span>',
      subtitle: 'Webhooks retry whenever an API hiccups. Deduplicate before the model ever runs.',
      bodyHtml: `
        <div class="card" style="display:flex; flex-direction:column; gap:26px; padding:34px;">
          <div style="display:grid; grid-template-columns:1fr 34px 1.2fr 34px 1fr 34px 1fr; align-items:center; gap:8px;">
            <div style="background:#FEF2F2; border:2px solid #DC2626; border-radius:12px; padding:20px 16px; text-align:center;">
              <div class="mono" style="font-size:14px; font-weight:700; color:#B91C1C;">1. TRIGGER</div>
              <div style="font-size:21px; font-weight:800; margin:6px 0;">3x Webhook</div>
              <div class="mono" style="font-size:14px; color:#6B7280;">evt_942 retried</div>
            </div>
            <span class="mono" style="font-size:26px; text-align:center;">→</span>
            <div style="background:#F0FDFA; border:2.5px solid #0F766E; border-radius:12px; padding:20px 16px; text-align:center;">
              <div class="mono" style="font-size:14px; font-weight:700; color:#0F766E;">2. POSTGRES GATE</div>
              <div class="mono" style="font-size:19px; font-weight:800; margin:6px 0;">ON CONFLICT</div>
              <div style="font-size:15px; font-weight:600; color:#0F766E;">2 dupes exit ($0.00)</div>
            </div>
            <span class="mono" style="font-size:26px; text-align:center;">→</span>
            <div style="background:#F9FAFB; border:2px solid #9CA3AF; border-radius:12px; padding:20px 16px; text-align:center;">
              <div class="mono" style="font-size:14px; font-weight:700; color:#4B5563;">3. MODEL RUN</div>
              <div style="font-size:21px; font-weight:800; margin:6px 0;">1x Execution</div>
              <div class="mono" style="font-size:14px; color:#4B5563;">Hard $0.50 cap</div>
            </div>
            <span class="mono" style="font-size:26px; text-align:center;">→</span>
            <div style="background:#0F766E; color:#FFFFFF; border-radius:12px; padding:20px 16px; text-align:center;">
              <div class="mono" style="font-size:14px; font-weight:700; color:#CCFBF1;">4. OUTPUT</div>
              <div style="font-size:21px; font-weight:800; margin:6px 0;">1 Draft</div>
              <div class="mono" style="font-size:14px; color:#CCFBF1;">Zero double sends</div>
            </div>
          </div>

          <div style="background:#1E242B; color:#F8FAFC; border-radius:10px; padding:18px 22px; font-size:17px;" class="mono">
            <span style="color:#94A3B8;">-- 1 line of SQL stops runaway agent retries forever:</span><br/>
            <span style="color:#5EEAD4;">INSERT INTO</span> processed_events (event_id) <span style="color:#5EEAD4;">VALUES</span> ($1) <span style="color:#FDE68A;">ON CONFLICT DO NOTHING</span>;
          </div>
        </div>
      `,
    }),
  },

  // 7. Agent Credit Card: Scoped Token Flow
  {
    file: 'agent-card-scoped-token.png',
    height: 700,
    html: shellHtml({
      kicker: 'Agent Payments Architecture · Zero Raw Card Numbers',
      title: 'Cap damage <span class="hl-teal">outside the model</span> with single-use tokens',
      subtitle: 'Never hand an AI agent a real credit card PAN. Enforce spend, merchant, and retry limits in the rail.',
      bodyHtml: `
        <div class="card" style="display:flex; flex-direction:column; gap:26px; padding:34px;">
          <div style="display:grid; grid-template-columns:1fr 34px 1.15fr 34px 1.1fr 34px 1fr; align-items:center; gap:8px;">
            <div style="background:#F9FAFB; border:2px solid #9CA3AF; border-radius:12px; padding:22px 16px; text-align:center;">
              <div class="mono" style="font-size:14px; font-weight:700; color:#4B5563;">STEP 01</div>
              <div style="font-size:22px; font-weight:800; margin:8px 0;">Pick Item</div>
              <div style="font-size:16px; color:#6B7280;">No raw card access</div>
            </div>
            <span class="mono" style="font-size:26px; text-align:center;">→</span>
            <div style="background:#F0FDFA; border:2.5px solid #0F766E; border-radius:12px; padding:22px 16px; text-align:center;">
              <div class="mono" style="font-size:14px; font-weight:700; color:#0F766E;">STEP 02</div>
              <div style="font-size:22px; font-weight:800; margin:8px 0;">Mint 1x Token</div>
              <div class="mono" style="font-size:15px; font-weight:700; color:#0F766E;">$50 max · 1 merchant</div>
            </div>
            <span class="mono" style="font-size:26px; text-align:center;">→</span>
            <div style="background:#FFFBEB; border:2.5px solid #D97706; border-radius:12px; padding:22px 16px; text-align:center;">
              <div class="mono" style="font-size:14px; font-weight:700; color:#B45309;">STEP 03</div>
              <div style="font-size:22px; font-weight:800; margin:8px 0;">Idempotency</div>
              <div style="font-size:16px; color:#92400E;">Blocks retry dupes</div>
            </div>
            <span class="mono" style="font-size:26px; text-align:center;">→</span>
            <div style="background:#0F766E; color:#FFFFFF; border-radius:12px; padding:22px 16px; text-align:center;">
              <div class="mono" style="font-size:14px; font-weight:700; color:#CCFBF1;">STEP 04</div>
              <div style="font-size:22px; font-weight:800; margin:8px 0;">Auto-Void</div>
              <div style="font-size:16px; color:#CCFBF1;">Dead after 1 charge</div>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; background:#FEF2F2; border:2px solid #FCA5A5; border-radius:10px; padding:16px 22px;">
            <span style="font-size:19px; font-weight:700; color:#991B1B;">Even if the agent hallucinates or gets prompt-injected:</span>
            <span class="mono" style="font-size:18px; font-weight:800; color:#B91C1C;">Max blast radius = $50 at 1 approved store</span>
          </div>
        </div>
      `,
    }),
  },

  // 8. Agent Credit Card: Three Rails Comparison
  {
    file: 'agent-card-three-rails.png',
    height: 720,
    html: shellHtml({
      kicker: '2026 Agent Commerce Protocols',
      title: 'How <span class="hl-teal">Stripe, Visa, and Mastercard</span> control agent spend',
      subtitle: 'All three rails move trust out of the prompt and into cryptographic payment mandates',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:24px;">
          <div class="card-teal" style="display:flex; flex-direction:column; gap:16px;">
            <span class="pill pill-teal" style="align-self:flex-start;">Checkout Layer</span>
            <div style="font-size:28px; font-weight:800;">Stripe ACP &amp; SPT</div>
            <div style="font-size:18px; color:#374151; line-height:1.45;">
              <strong>Shared Payment Tokens</strong> lock each transaction to one seller, one dollar ceiling, and a short expiry window.
            </div>
            <div class="mono" style="margin-top:auto; font-size:15px; font-weight:700; color:#0F766E; border-top:1.5px dashed #99F6E4; padding-top:12px;">
              Best for: Merchant APIs &amp; MCP checkout
            </div>
          </div>

          <div class="card" style="display:flex; flex-direction:column; gap:16px;">
            <span class="pill pill-ink" style="align-self:flex-start;">Identity Layer</span>
            <div style="font-size:28px; font-weight:800;">Visa TAP</div>
            <div style="font-size:18px; color:#374151; line-height:1.45;">
              <strong>Trusted Agent Protocol</strong> cryptographically signs agent requests so stores separate real buyers from scraper bots.
            </div>
            <div class="mono" style="margin-top:auto; font-size:15px; font-weight:700; color:#1E242B; border-top:1.5px dashed #E5E7EB; padding-top:12px;">
              Best for: Proving verified buyer identity
            </div>
          </div>

          <div class="card-amber" style="display:flex; flex-direction:column; gap:16px;">
            <span class="pill pill-amber" style="align-self:flex-start;">Mandate Layer</span>
            <div style="font-size:28px; font-weight:800;">Mastercard AP4M</div>
            <div style="font-size:18px; color:#374151; line-height:1.45;">
              <strong>Agent Pay</strong> binds verifiable user consent and cardholder spending rules directly into network settlement.
            </div>
            <div class="mono" style="margin-top:auto; font-size:15px; font-weight:700; color:#B45309; border-top:1.5px dashed #FDE68A; padding-top:12px;">
              Best for: Dispute trails &amp; card rules
            </div>
          </div>
        </div>
      `,
    }),
  },

  // 9. Reserve Bench: 7 Real Workflows Stress Test
  {
    file: 'seven-workflows-benchmark.png',
    height: 720,
    html: shellHtml({
      kicker: 'Model Routing · Real Workload Split',
      title: 'Match the model to the job, not the <span class="hl-red">loudest benchmark</span>',
      subtitle: 'Where frontier cloud reasoning actually earns its cost vs. where fast local models win',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:28px;">
          <div class="card-amber" style="display:flex; flex-direction:column; gap:16px;">
            <span class="pill pill-amber" style="align-self:flex-start;">Frontier Cloud Planners</span>
            <div style="font-size:26px; font-weight:800;">Hard Multi-Step Architecture</div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:19px;">
              <li><strong>✓</strong> Ambiguous coding refactors across 20+ files</li>
              <li><strong>✓</strong> Deep contract &amp; strategy synthesis</li>
              <li><strong>✓</strong> Complex multi-tool recovery when schemas fail</li>
            </ul>
            <div class="mono" style="margin-top:auto; font-size:16px; font-weight:700; color:#B45309;">Use on: 15% to 20% of highest-leverage calls</div>
          </div>

          <div class="card-teal" style="display:flex; flex-direction:column; gap:16px;">
            <span class="pill pill-teal" style="align-self:flex-start;">Fast Workhorse / Local Open Weights</span>
            <div style="font-size:26px; font-weight:800;">High-Volume Private Execution</div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:19px;">
              <li><strong>✓</strong> Document extraction, tagging, and routing</li>
              <li><strong>✓</strong> Meeting briefs, drafts, and structured JSON</li>
              <li><strong>✓</strong> Sensitive client data staying 100% private</li>
            </ul>
            <div class="mono" style="margin-top:auto; font-size:16px; font-weight:700; color:#0F766E;">Use on: 80%+ of routine runs ($0 local / pennies cloud)</div>
          </div>
        </div>
      `,
    }),
  },

  // 10. Reserve Bench: Why AI Bills Spike Overnight
  {
    file: 'token-budget-circuit-breaker.png',
    height: 700,
    html: shellHtml({
      kicker: 'AI FinOps · Preventing Runaway Token Bills',
      title: 'Three circuit breakers cut overnight spend spikes by <span class="hl-teal">80%+</span>',
      subtitle: 'Unbounded agent loops burn hundreds of dollars while you sleep unless budgets sit in code',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:28px;">
          <div class="card-red" style="display:flex; flex-direction:column; justify-content:space-between; gap:18px;">
            <span class="pill pill-red" style="align-self:flex-start;">Unbounded Agent Loop</span>
            <div style="font-size:26px; font-weight:800;">No Cap · Frontier Model Default</div>
            <p style="font-size:19px; color:#374151; line-height:1.45;">
              One flaky webhook triggers 120 retries overnight, re-sending full 40k-token context windows every single attempt.
            </p>
            <div class="mono" style="background:#B91C1C; color:#FFFFFF; padding:16px 20px; border-radius:10px; font-size:22px; font-weight:800;">
              Surprise morning bill: $180+
            </div>
          </div>

          <div class="card-teal" style="display:flex; flex-direction:column; justify-content:space-between; gap:18px;">
            <span class="pill pill-teal" style="align-self:flex-start;">Budget-Gated Harness</span>
            <div style="font-size:26px; font-weight:800;">3 Hard Guards in Code</div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:19px;">
              <li><strong>1.</strong> Hard <span class="mono" style="font-weight:700;">$0.50</span> per-run ceiling + max 3 retries</li>
              <li><strong>2.</strong> Prompt caching on static system context</li>
              <li><strong>3.</strong> Route routine parsing to fast cheap / local models</li>
            </ul>
            <div class="mono" style="background:#0F766E; color:#FFFFFF; padding:16px 20px; border-radius:10px; font-size:22px; font-weight:800;">
              Predictable run cost: $0.01 to $0.05
            </div>
          </div>
        </div>
      `,
    }),
  },

  // 11. Published Archive: Which AI to Use Right Now
  {
    file: 'which-ai-model-map.png',
    height: 700,
    html: shellHtml({
      kicker: 'Practical Model Selection · Zero Hype',
      title: 'Three model lanes cover <span class="hl-teal">99% of real team work</span>',
      subtitle: 'Stop paying for five overlapping chat seats when three clear roles do the job',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:24px;">
          <div class="card" style="display:flex; flex-direction:column; gap:14px;">
            <span class="pill pill-ink" style="align-self:flex-start;">Lane 01</span>
            <div style="font-size:26px; font-weight:800;">Fast Daily Workhorse</div>
            <p style="font-size:18px; color:#374151; line-height:1.45;">Quick summaries, email drafts, structured extraction, and high-volume automation.</p>
            <div class="mono" style="margin-top:auto; font-size:15px; font-weight:700; color:#4B5563;">Priority: Speed &amp; low cost</div>
          </div>
          <div class="card-amber" style="display:flex; flex-direction:column; gap:14px;">
            <span class="pill pill-amber" style="align-self:flex-start;">Lane 02</span>
            <div style="font-size:26px; font-weight:800;">Deep Planner &amp; Coder</div>
            <p style="font-size:18px; color:#374151; line-height:1.45;">System architecture, complex debugging, multi-file engineering, and tricky analysis.</p>
            <div class="mono" style="margin-top:auto; font-size:15px; font-weight:700; color:#B45309;">Priority: Accuracy &amp; tool rigor</div>
          </div>
          <div class="card-teal" style="display:flex; flex-direction:column; gap:14px;">
            <span class="pill pill-teal" style="align-self:flex-start;">Lane 03</span>
            <div style="font-size:26px; font-weight:800;">Private Open Weights</div>
            <p style="font-size:18px; color:#374151; line-height:1.45;">Contracts, finance, HR, and regulated files running in your VPC or local workstation.</p>
            <div class="mono" style="margin-top:auto; font-size:15px; font-weight:700; color:#0F766E;">Priority: Privacy &amp; $0/token</div>
          </div>
        </div>
      `,
    }),
  },

  // 12. Published Archive: Human-in-the-Loop Standard
  {
    file: 'hitl-draft-gate.png',
    height: 700,
    html: shellHtml({
      kicker: 'Safe Autonomy · Operational Boundary',
      title: 'Automate <span class="hl-teal">prep and drafts</span>. Gate <span class="hl-red">external actions</span>.',
      subtitle: 'A 10-second human approval step eliminates 95% of catastrophic AI failures',
      bodyHtml: `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:28px;">
          <div class="card-teal" style="display:flex; flex-direction:column; gap:16px;">
            <span class="pill pill-teal" style="align-self:flex-start;">Run Autonomously (Reversible)</span>
            <div style="font-size:26px; font-weight:800;">Read, Research &amp; Stage</div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:19px;">
              <li><strong>✓</strong> Pull calendar, CRM, and public research</li>
              <li><strong>✓</strong> Score leads and extract PDF invoice fields</li>
              <li><strong>✓</strong> Save formatted drafts into Gmail or Notion</li>
            </ul>
          </div>
          <div class="card-red" style="display:flex; flex-direction:column; gap:16px;">
            <span class="pill pill-red" style="align-self:flex-start;">Require Human Click (Irreversible)</span>
            <div style="font-size:26px; font-weight:800;">Send, Pay, Publish &amp; Delete</div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:19px;">
              <li><strong>✕</strong> Emailing external clients or subscribers</li>
              <li><strong>✕</strong> Moving money, issuing refunds, or signing terms</li>
              <li><strong>✕</strong> Pushing unreviewed code or deleting records</li>
            </ul>
          </div>
        </div>
      `,
    }),
  },
]

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const browser = await chromium.launch({
    executablePath: CHROME_BIN,
    headless: true,
    args: ['--no-sandbox'],
  })
  try {
    for (const chart of CHARTS) {
      const page = await browser.newPage({
        viewport: { width: 1400, height: 780 },
        deviceScaleFactor: 2,
      })
      await page.setContent(chart.html, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(200)
      const outPath = path.join(OUT_DIR, chart.file)
      await page.screenshot({ path: outPath })
      await page.close()
      console.log(`[charts] rendered public/images/charts/${chart.file}`)
    }
  } finally {
    await browser.close()
  }
}

main().catch(err => {
  console.error('[charts] failed:', err)
  process.exitCode = 1
})
