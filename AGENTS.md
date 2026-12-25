<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agentic Architect · Permanent Standards & Anti-Patterns Log

Every session, subagent, and automated cron job in this workspace MUST follow these hard rules (also enforced by `scripts/brand-quality-gate.mjs` and `.agents/skills/editorial-and-site-qc/SKILL.md`):

## 0. Brand-First Identity & Audience Standard
- **Strict Publication Brand (`Agentic Architect`):** Keep the **entire** website (including `/about`, `/teaching`, `/work-with-me`, `/contact`, blog bylines, RSS, `llms.txt`, `humans.txt`, OpenGraph cards, footer, and charts/exhibits) AND Substack (`email_from_name`, copyright, hero text, subscribe page, welcome email, and signoffs) strictly branded as **Agentic Architect**. **Do NOT put Sophia's personal name, Boulder location, or personal resume breadcrumbs (Google, McKinsey, Columbia) anywhere on the site or Substack.**
- **Audience priority (Read & Take Courses, Including Non-Technical Readers):** Lead with clarity, zero-coding courses (`/courses`), model comparisons, and fun, high-leverage concepts (AI management, cross-domain AI-led teams, sovereign AI, and practical everyday workflows). **Stop recycling niche BSW or PDF-invoice-parsing tropes.**
- **Real Human Voice (Zero AI Slop / Corporate Clichés):** Write like a sharp peer talking over coffee or in Slack (calibrated against Toby Mather / `deliberateceo.substack.com`, Sebastian Raschka, Simon Willison, Ethan Mollick, and Gergely Orosz). Favor falsifiable takes that another smart operator can disagree with, sticky coined shorthand, and real setup teardowns over neutral news recaps. **BANNED permanently:** `"sticks on Monday morning"`, `"Monday morning"`, `"Monday takeaway"`, `"below the waterline"`, `"waterline"`, `"plain-English"` filler repetition, `"You do not have an X problem, you have a Y problem"` negation formulas, `"Tool adoption is an operating habit, not a presentation"` LinkedIn-bro aphorisms, and forced engagement-bait closing questions. Keep Notes short, blunt, and conversational with natural contractions (`don't`, `won't`, `it's`).

## 1. Visual & Diagram Standard (Substack, Blog & Socials)
- **Banned permanently:** Stacked white CSS card/box slide charts (boring PowerPoint-looking rectangles), glossy 3D objects on stone, generic AI stock photos, busy multi-box corporate slides, mixed monospace/sans font soup, `EXHIBIT XX · FIELD NOTES · SF` metadata headers, outdated conference tags, and rounded pastel SaaS cards with pill badges or drop shadows.
- **Approved House System (Magazine Prestige + Authentic Lab Receipts):**
  - **Essay Hero Covers & Social Cards (`public/images/art/<slug>.jpg`):** Bold *Every.to* / *The Atlantic* mixed-media vintage engraving + risograph halftone editorial cover art (`16:9`) in Agentic Architect's unified palette (deep obsidian ink `#15181E`, forest emerald `#106952`, warm cream paper `#F5F1E8`, sharp vermilion `#D9532F` accent). Strictly **zero text, zero letters, zero watermarks** overlaid on the art.
  - **Authentic Lab Terminal Receipts (when appropriate in technical pieces):** Real dark-mode terminal captures (`public/images/charts/*-terminal-receipt.png`) showing real command output (`ollama ps`, live benchmarks, verbatim side-by-side model failures) with crisp monospace alignment.
  - **Publication Data Plots (only when comparing real numbers):** Gridless *Financial Times* / *Economist* horizontal bar or slope charts on warm cream paper (`#F6F2EB`), emerald top rule, serif headline, direct inline annotations, quiet `AA Agentic Architect` mark on bottom right, and **zero card boxes or drop shadows**.
  - **Clean visible captions:** Never dump robotic alt-text (`"Illustration comparing..."`, `"Architectural Diagram: Figure 1:"`) into visible Substack captions. Use a crisp 1-line human takeaway or omit the caption when the visual speaks for itself.

## 2. Real-Tool Video Standard (Zero Mocks, \$0 OSS Stack)
- **Banned permanently:** Coded fake/mock HTML UIs (`demo-apps/*.html`) pretending to run AI or MCP tools, slow 3-second blank intro slates, and single static bottom caption bars.
- **Required format:** Run **actual live software** on Sophia's 91 GB RAM workstation at **\$0 API spend** (local Ollama `gemma4:31b` / `qwen3.8:27b` + self-hosted Docker `n8n` + official `@modelcontextprotocol/inspector` + `agy` CLI on her paid Gemini subscription). Never ask her to buy separate API keys for demos.
- **Required editing:** 0-second hook, word-level synced animated subtitles (`faster-whisper` or word-boundary JSON), fast 2 to 4-second visual cuts, and real human voice (auto-trimmed of silence) or her chosen voice.

## 3. Pre-Ship Verification & Proactive Cross-Checking
- **Eyes-on inspection required:** Always visually inspect every rendered PNG diagram, Substack draft, or video frame with `read_file` or browser view before claiming it is ready. Never trust exit code `0` alone.
- **Medium-specific peer research first:** Before designing any new channel format (YouTube, Skool, LinkedIn video), research top live creators in that exact medium first.
- **Zero auto-publishing & clean alert sender:** Every recurring job is strictly draft-only + Gmail notification to `sophiasteinco@gmail.com` with the direct Notion URL before anything drops. **NEVER** use the Resend MCP `send-email` tool for internal alerts (its global MCP default sender is `hello@natalwealth.app`, an unrelated project). Send internal alerts via the connected `gmail` CLI (`sophiasteinco@gmail.com`) instead, while site API routes (`app/api/subscribe/route.ts`, `app/api/contact/route.ts`) always send explicitly from `Agentic Architect <hello@agenticarchitect.ai>`.

