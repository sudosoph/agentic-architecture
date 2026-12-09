<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agentic Architect · Permanent Standards & Anti-Patterns Log

Every session, subagent, and automated cron job in this workspace MUST follow these hard rules (also enforced by `scripts/brand-quality-gate.mjs` and `.agents/skills/editorial-and-site-qc/SKILL.md`):

## 0. Brand-First Identity & Audience Standard
- **Strict Publication Brand (`Agentic Architect`):** Keep the **entire** website (including `/about`, `/teaching`, `/work-with-me`, `/contact`, blog bylines, RSS, `llms.txt`, `humans.txt`, OpenGraph cards, footer, and charts/exhibits) AND Substack (`email_from_name`, copyright, hero text, subscribe page, welcome email, and signoffs) strictly branded as **Agentic Architect**. **Do NOT put Sophia's personal name, Boulder location, or personal resume breadcrumbs (Google, McKinsey, Columbia) anywhere on the site or Substack.**
- **Audience priority (Read & Take Courses, Including Non-Technical Readers):** Lead with clarity, zero-coding courses (`/courses`), model comparisons, and fun, high-leverage concepts (AI management, cross-domain AI-led teams, sovereign AI, and practical everyday workflows). **Stop recycling niche BSW or PDF-invoice-parsing tropes.**
- **Real Human Voice (Zero AI Slop / Corporate Clichés):** Write like a sharp peer talking over coffee or in Slack (calibrated against Sebastian Raschka, Simon Willison, Ethan Mollick, and Gergely Orosz). **BANNED permanently:** `"sticks on Monday morning"`, `"Monday morning"`, `"Monday takeaway"`, `"plain-English"` filler repetition, `"You do not have an X problem, you have a Y problem"` negation formulas, `"Tool adoption is an operating habit, not a presentation"` LinkedIn-bro aphorisms, and forced engagement-bait closing questions. Let the Swiss Exhibit carry the structure and keep Notes short, blunt, and conversational with natural contractions (`don't`, `won't`, `it's`).

## 1. Visual & Diagram Standard (Substack, Blog & Socials)
- **Banned permanently:** Cartoon AI art (`editorial-*.jpg` smiling laptops, scared robots, talking paper), decorative 3D objects on stone (`studio-*.jpg` inserted into Substack bodies), boring 4-box PowerPoint flowcharts, and **generic Claude/AI rounded pastel SaaS cards with pill badges, drop shadows, or `✓`/`✕` bullet lists**.
- **Approved format:** Branded **Agentic Architect Swiss Editorial Exhibits** rendered programmatically at 2x Retina (`scripts/generate-editorial-charts.mjs`), directly matching `app/globals.css` and `components/nav.tsx`:
  - **Signature brand masthead:** Geometric `AA` monogram logo + top emerald notch (`#0D6E52`) + `1px` Swiss hairline rules + `EXHIBIT XX` monospace index + `agenticarchitect.ai` footer.
  - **Max 2 fonts only:** `Plus Jakarta Sans` (display/body) + `JetBrains Mono` (numbers, code, axes, exhibit indices). Never mix cursive/handwriting/serif font soup.
  - **Real data plots & sharp `0px` orthogonal blueprints:** Plotted curves, horizontal Economist-style bar charts, sharp right-angle architectural schematics with trust boundaries, and crisp hairline tables. Zero rounded pastel cards, zero pill badges, zero drop shadows.
  - **Big, mobile-readable text:** Headlines `40px`, labels/numbers `18px` to `26px`, concise copy with zero overlapping text.
  - **Clean visible captions:** Never dump robotic alt-text (`"Illustration comparing..."`, `"Architectural Diagram: Figure 1:"`) into visible Substack captions. Use a crisp 1-line human takeaway or omit the caption when the exhibit title is self-explanatory.

## 2. Real-Tool Video Standard (Zero Mocks, \$0 OSS Stack)
- **Banned permanently:** Coded fake/mock HTML UIs (`demo-apps/*.html`) pretending to run AI or MCP tools, slow 3-second blank intro slates, and single static bottom caption bars.
- **Required format:** Run **actual live software** on Sophia's 91 GB RAM workstation at **\$0 API spend** (local Ollama `gemma4:31b` / `qwen3.8:27b` + self-hosted Docker `n8n` + official `@modelcontextprotocol/inspector` + `agy` CLI on her paid Gemini subscription). Never ask her to buy separate API keys for demos.
- **Required editing:** 0-second hook, word-level synced animated subtitles (`faster-whisper` or word-boundary JSON), fast 2 to 4-second visual cuts, and real human voice (auto-trimmed of silence) or her chosen voice.

## 3. Pre-Ship Verification & Proactive Cross-Checking
- **Eyes-on inspection required:** Always visually inspect every rendered PNG diagram, Substack draft, or video frame with `read_file` or browser view before claiming it is ready. Never trust exit code `0` alone.
- **Medium-specific peer research first:** Before designing any new channel format (YouTube, Skool, LinkedIn video), research top live creators in that exact medium first.
- **Zero auto-publishing:** Every recurring job is strictly draft-only + Gmail notification to `sophiasteinco@gmail.com` with the direct Notion URL before anything drops.

