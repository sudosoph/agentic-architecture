<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agentic Architect · Permanent Standards & Anti-Patterns Log

Every session, subagent, and automated cron job in this workspace MUST follow these hard rules (also enforced by `scripts/brand-quality-gate.mjs` and `.agents/skills/editorial-and-site-qc/SKILL.md`):

## 1. Visual & Diagram Standard (Substack, Blog & Socials)
- **Banned permanently:** Cartoon AI art (`editorial-*.jpg` smiling laptops, scared robots, talking paper), decorative 3D objects on stone (`studio-*.jpg` inserted into Substack bodies), and boring 4-box PowerPoint flowcharts.
- **Approved format:** Clean, scannable, mobile-first **2-font annotated graphics** rendered programmatically at 2x Retina (`scripts/generate-editorial-charts.mjs`).
  - **Max 2 fonts only:** `Inter` (clean sans) + `JetBrains Mono` (numbers, code, receipts). Never mix cursive/handwriting/serif font soup.
  - **Big, mobile-readable text:** Headlines `>= 40px`, labels/numbers `20px` to `28px`, minimum body text `17px`. Keep copy crisp and concise (half the words, one clear concept per graphic).
  - **Clean visible captions:** Never dump robotic alt-text (`"Illustration comparing..."`, `"Architectural Diagram: Figure 1:"`) into visible Substack captions. Use a crisp 1-line human takeaway or omit the caption when the graphic title is self-explanatory.

## 2. Real-Tool Video Standard (Zero Mocks, \$0 OSS Stack)
- **Banned permanently:** Coded fake/mock HTML UIs (`demo-apps/*.html`) pretending to run AI or MCP tools, slow 3-second blank intro slates, and single static bottom caption bars.
- **Required format:** Run **actual live software** on Sophia's 91 GB RAM workstation at **\$0 API spend** (local Ollama `gemma4:31b` / `qwen3.8:27b` + self-hosted Docker `n8n` + official `@modelcontextprotocol/inspector` + `agy` CLI on her paid Gemini subscription). Never ask her to buy separate API keys for demos.
- **Required editing:** 0-second hook, word-level synced animated subtitles (`faster-whisper` or word-boundary JSON), fast 2 to 4-second visual cuts, and real human voice (auto-trimmed of silence) or her chosen voice.

## 3. Pre-Ship Verification & Proactive Cross-Checking
- **Eyes-on inspection required:** Always visually inspect every rendered PNG diagram, Substack draft, or video frame with `read_file` or browser view before claiming it is ready. Never trust exit code `0` alone.
- **Medium-specific peer research first:** Before designing any new channel format (YouTube, Skool, LinkedIn video), research top live creators in that exact medium first.
- **Zero auto-publishing:** Every recurring job is strictly draft-only + Gmail notification to `sophiasteinco@gmail.com` with the direct Notion URL before anything drops.

