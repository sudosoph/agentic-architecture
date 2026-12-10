---
name: editorial-and-site-qc
description: Use when drafting, editing, or reviewing any essay, newsletter issue, landing page, navigation link, or social hot take for agenticarchitect.ai or Substack, or before committing site and content changes.
---

# Editorial House Style, Cadence & Quality System

## Overview

`agenticarchitect.ai` and `agenticarchitectai.substack.com` form an independent, vendor-neutral publication and advisory practice run by Sophia Stein, focused on **Sovereign AI**, **workflow automation economics**, **model and benchmark reality checks**, **research teardowns**, and **Show HN builds vs. production reality**.

Every essay, live news dispatch, and site edit must pass **three gates** before shipping:
1. Deterministic code checks (`brand-quality-gate.mjs` + `editorial-scorecard.mjs`).
2. Blind adversarial reader critique (must score >= 21/25 before Sophia spends time reviewing).
3. Explicit human sign-off from Sophia (zero auto-publishing or auto-emailing, ever).

## 1. Asymmetric 2x/Week Cadence (Modeled on Stratechery, Pragmatic Engineer & Latent Space)

Never pre-schedule more than **2 weeks ahead** so breaking AI news is never blocked by canned drafts:

| Slot | Day & Time (MT) | Substack Section | Target Length & Visuals | Purpose |
|---|---|---|---|---|
| **Deep Dive** | Tuesday 9:00 AM | Main / Deep Dives | 850 to 1,150w, 1 to 2 clean 2-font annotated charts/diagrams | Bookmarkable architectural, economic, or landmark research breakdowns (a16z, SAP/n8n, private VPC security). |
| **The Signal** | Friday 9:00 AM | `The Signal` *(opt-outable section)* | 550 to 750w, 1 clean 2-font annotated visual | **Written live every Thursday** from the past 72 hours: 1 Sovereign AI/workflow move, 1 model/benchmark check, 1 viral Show HN build vs. Monday reality. |
| **Presence Drops** | Mon / Wed / Sat | Substack Notes + LinkedIn *(zero emails)* | 4 to 6 lines + 1 crisp diagram or real receipt | Real-time voice on breaking HN and AI news with zero inbox fatigue. |
| **Reserve Bench** | Unscheduled Drafts | Substack Drafts | Ready evergreen gems | Used only during travel or holiday weeks. Never blocks timely news. |

### Standing Draft-Only Automation Checkpoints (Mandatory Gmail Alert Before Anything Drops)
Every automated job below MUST write its draft/scorecard into Notion Hub (`4243ce0092f28126affef0289784d0f8`) AND send an email notification via the connected `gmail` CLI (NEVER Resend MCP `send-email`, whose global sender defaults to `hello@natalwealth.app`) to `sophiasteinco@gmail.com` with the direct Notion URL before anything is ever published or scheduled:
- **Weekdays 8:30 AM MT:** Daily Socials & Peer Reply Queue -> Notion + Gmail alert.
- **Mondays 9:00 AM MT:** Gmail Substack Stats + PostHog Scorecard -> Notion + Gmail alert.
- **Thursday 9:00 AM MT:** Runs `node scripts/weekly-research-radar.mjs` + 72-hour web search, drafts Friday's *The Signal*, runs `editorial-scorecard.mjs` + blind critic pass, drops into Notion + sends Gmail alert for approval.
- **Sunday 5:00 PM MT:** Pulls full weekly radar + lab/VC reports, drafts next Tuesday's *Deep Dive*, runs `editorial-scorecard.mjs` + blind critic pass, drops into Notion + sends Gmail alert for approval.

## 2. Non-Negotiable Writing Rules

0. **The Collision Rule (Never Just Recap One News Item):** Never write a plain summary of one HN thread, one benchmark, or one funding round. Always **collide 2 to 3 distinct signals** (for example, a viral Show HN build + a vendor MCP quirk + a VC research study or enterprise pricing shift) to uncover a fresh, non-obvious pattern nobody else connected yet. A reader who already skimmed HN yesterday must still finish your piece thinking, *"Wait, I never connected those two dots."*
1. **Zero em-dashes and zero semicolons in prose:** Never use Unicode em-dashes (`\u2014`), spaced double-hyphens (` -- `), or semicolons (`;`) in prose. Use clean periods, commas, colons, or parentheses.
2. **Zero awkward scare quotes:** Never wrap everyday metaphors or paraphrased phrases in quotation marks. Reserve quotation marks strictly for direct quotes from a named source or exact code/UI strings.
3. **Short, clean titles and headings:** Keep H1 titles (`<= 68 chars`) and H2 headings (`<= 62 chars`) crisp and breathable. No dense parenthetical stacks (`Concept A (And Concept B That Does C)`).
4. **Minimal, necessary code only:** Keep total fenced code lines `<= 20` per essay (3 to 8 focused lines where code teaches something prose cannot). Never dump 30+ lines of boilerplate.
5. **Honest, balanced positioning:** Always credit what free, cheap, or competing tools (such as Zapier Free or Make Core) genuinely do well before showing the exact cost, volume, or privacy threshold where switching pays off.
6. **Conversational, fun, and modern:** Write like a sharp friend at a whiteboard using real numbers and modern comparisons (no outdated analogies like taxi meters, no stiff compliance-manual phrasing).
7. **One unified conclusion for everyone:** Never end with AI-template persona rubrics (`What to Do Monday Morning`, `What Changes Depending on Your Seat`, or `PMs / Execs / Students` bullets).
8. **Visuals must be branded Agentic Architect Swiss Editorial Exhibits:** Render programmatically via `scripts/generate-editorial-charts.mjs` matching `app/globals.css` (geometric `AA` monogram + emerald masthead notch + `EXHIBIT XX` index + `1px` Swiss hairline rules + strictly 2 fonts: `Plus Jakarta Sans` and `JetBrains Mono`, big readable `40px` headlines and `18px` to `26px` labels). Use real plotted data charts, sharp `0px` orthogonal trust-boundary schematics, and Swiss hairline tables. **Permanently banned:** AI cartoon mascots (`editorial-*.jpg`), decorative 3D objects on stone inside Substack bodies, generic Claude-style rounded pastel cards with pill badges or `✓`/`✕` boxes, multi-font cursive soup, and robotic alt-text captions (`"Illustration comparing..."`, `"Architectural Diagram: Figure 1:"`). Always inspect every rendered PNG visually via `read_file` before shipping.
9. **Tier-1 Original Thought-Piece Standard (Rivaling `Stratechery`, `One Useful Thing`, `Every.to`, `Interconnects`):**
   - **Primary sources only:** Cite official vendor pricing/docs pages, SEC filings, lab system cards, arXiv papers, public GitHub repos, named VC research, or Agentic Architect's own measured tests. Never cite generic secondary SEO comparison blogs.
   - **One Real Receipt per Deep Dive:** Every Tuesday Deep Dive should include at least one firsthand empirical receipt (a real model stress test on messy everyday inputs, official pricing crossover math, a real local workflow run log, or aggregated reader poll data). Retire made-up hypothetical company vignettes (`"A 40-person operations team..."`).
   - **Falsifiable thesis + signature mental models:** Make a clear, falsifiable claim up front, steelman the opposing view fairly, and connect the insight to our recurring Agentic Architect lenses (*The Setup Multiplier*, *Draft-First Delegation*, *The Per-Step Cliff*, *Portable Company Memory*).

## 3. How We Measure Whether Content Is Truly Must-Read

### Pre-Send Gate (Objective + Adversarial)
1. Run `node scripts/editorial-scorecard.mjs <file>` (must pass 10/10 objective checks).
2. Run a blind adversarial critique grading 1 to 5 on five criteria (**must score >= 21/25**, else rewrite automatically before showing Sophia):
   - **Original Collision:** Does it creatively combine 2+ distinct signals into a fresh thesis nobody else wrote, rather than recapping one HN headline?
   - **So What?:** Does paragraph 1 hook a busy PM or CTO in 10 seconds?
   - **Fairness:** Does it acknowledge where simpler/competing options still win?
   - **Forwardability:** Can a reader paste one visual or 2-sentence takeaway into Slack and look sharp?
   - **Fun & Human:** Does it feel genuinely enjoyable to read?

### Post-Send Ground Truth (Weekly Monday Scorecard)
Track real reader behavior across **Substack** and **PostHog** to double down on winning pillars and cut flat ones:
- **Substack Reply Rate (Primary Cult-Following Signal):** Target >= 1% of opens replying (or 3+ thoughtful human replies per issue). Replies cannot be faked by AI inbox scrapers.
- **Restacks & Shares per 100 Opens:** Measures true Slack/social forwardability.
- **Section-Level Unsubscribe Ratio:** Compare Tuesday *Deep Dives* vs. Friday *The Signal* unsubs so cadence stays energizing, never spammy.
- **PostHog Median Scroll Depth & Engaged Read Time (> 2 min):** Verifies readers are actually finishing essays on `agenticarchitect.ai` rather than bouncing.
- **Inbound Conversions by Pillar:** Track which pillar drives `/about`, `/sovereign-stack`, `/work-with-me`, and `Subscribe` conversions.

## 4. Site Copy, Bio & Banned Legacy Terms

1. **Navigation Order:** `About` (`/about`) -> `Writing` (`/blog`) -> `Courses` (`/courses`) -> `Speaking & Teaching` (`/teaching`), plus `Work With Me` (`/work-with-me`). Keep article pages pure reading (zero calculator widgets or table dashboard toolbars) and keep the footer lean (<= 10 links).
2. **Approved bio facts:** Sophia currently leads AI workshops for engineering and business teams at Google, worked earlier at McKinsey, studied Computer Science at Columbia, spoke at Women Who Code, and wrote *The Sovereign Stack*. Never imply she left Google (`Previously at Google`, `Before going independent`), and never write `personal capacity`, `views my own`, or `Founder, Agentic Architect`.
3. **Permanently banned legacy terms:** Never output `voice.md`, `icp.md`, `Brand Brain`, `AI Org Chart`, `Productive Friction`, `80/15/5`, `80/10/5`, `80/20`, `95/5`, `20/80`, `15/50/25/10`, `4-Bucket`, `4-Lane`, `3-Tier`, `4-Layer`, `5 Levels`, `6 Back-Office`, `Rung-2`, `Green/Amber/Red`, `Red-tier`, `Skool`, `Agentic Architect Lab`, `Founding Lab`, `8-Week Accelerator`, `VIP Audit`, `waitlist`, `60-Min Masterclass`, `Steal this starter spec`, `Reference Franchises`, `self-fixing documentation agent`, `CU Boulder`, `University of Colorado`, `Leeds School`, `ATLAS Institute`, `sudosoph`, `79 NPS`, `$70M`, or public price tags for Sophia's own services/courses.
4. **No BSW mentions** on `/teaching`, `/about`, or `/now`.

## 5. Mandatory Verification Gate Before Completion

Before committing any site or essay change, run:

```bash
node scripts/generate-blog-manifest.mjs && node scripts/brand-quality-gate.mjs && npx vitest run
```

All three commands must exit `0` with zero violations.
