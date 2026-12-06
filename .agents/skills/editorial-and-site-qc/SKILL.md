---
name: editorial-and-site-qc
description: Use when drafting, editing, or reviewing any essay, playbook, landing page, offer card, navigation link, or social distribution pack for agenticarchitect.ai or Substack, or before committing site and content changes.
---

# Editorial House Style & Site Quality Control

## Overview

`agenticarchitect.ai` is an architectural publication and advisory practice run by Sophia Stein, focused on **Sovereign AI**, **how breaking AI news reshapes workflow automation**, and **practical system architecture**.

Every essay, newsletter draft, and site edit must be genuinely easy to read, honest about trade-offs, free of AI writing tics, and verified against `scripts/brand-quality-gate.mjs` before completion.

## 1. Non-Negotiable Writing Rules

Apply every rule below to all blog posts, Substack issues, and site copy:

1. **Zero em-dashes and zero semicolons in prose:** Never use Unicode em-dashes (`\u2014`), spaced double-hyphens (` -- `), or semicolons (`;`) in prose. Use clean periods, commas, colons, or parentheses instead.
2. **Zero awkward scare quotes:** Never put quotation marks around everyday phrases, metaphors, or paraphrased concepts (for example, write `USB-C for AI tools`, not `"USB-C" moment`, and never wrap stats or phrases like `"33% arbitrary URL fetch"` in quotes). Reserve quotation marks strictly for real direct quotes from a named person/source or exact literal strings in code/UI.
3. **Short, clean titles and section headings:** Keep H1 titles and H2 headings crisp and readable (ideally 3 to 8 words). Avoid dense compound titles stacked with parentheses (`Concept A (And Concept B That Solves C)`).
4. **Minimal, necessary code only:** Never dump 25+ lines of boilerplate TypeScript, imports, or YAML just to look technical. If code teaches an exact point, show only the **3 to 8 lines** that matter and explain them in plain English. If prose and a diagram explain it better, skip the code block completely.
5. **Conversational, clear, and modern:** Write like a sharp friend explaining something genuinely interesting at a whiteboard, not like a compliance manual or a news digest. Use modern, concrete comparisons and real numbers (avoid outdated analogies like taxi meters).
6. **Honest, balanced positioning:** Never bash a tool or vendor just to set up a punchline. Always state clearly what existing, free, or low-cost tools (like Zapier or Make free/entry tiers) genuinely do well, and identify the exact volume, privacy, or cost threshold where switching makes sense.
7. **One unified conclusion that suits everyone:** Never end essays with AI-template persona rubrics (`What to Do Monday Morning`, `What Changes Depending on Your Seat`, or bulleted lists splitting readers into `PMs / Execs / Students`). End with one sharp, cohesive conclusion useful to any thoughtful reader.
8. **Visuals must explain, never decorate:** Never drop random abstract sculptures or generic AI stock photos with literal prompt-sounding captions into articles. Use clean diagrams (Mermaid or SVG) or custom editorial ink-and-wash explainer illustrations that directly illustrate the concept, paired with short plain-English captions.

## 2. Essay & Playbook Recipe (`content/blog/*.mdx`)

Every active `.mdx` essay must match this frontmatter and structure:

```mdx
---
title: "Short, Clear Title Under 70 Characters"
slug: kebab-case-slug
publishedDate: "YYYY-MM-DD"
description: "One-sentence summary (110 to 160 chars) stating the real question and takeaway."
briefing:
  - "First scannable takeaway in plain English."
  - "Second scannable takeaway with concrete numbers or mechanics."
  - "Third scannable takeaway showing the practical trade-off or guardrail."
track: "small-business"
tags: ["workflows", "sovereign-ai"]
---
```

### Required Essay Invariants
1. **`briefing` must be a 3-item YAML array** so `/blog/[slug]` renders the 30-Second Briefing cleanly.
2. **Unique staggered `publishedDate`:** Check existing dates in `content/blog/*.mdx` first. Never assign two essays the same calendar date.
3. **Word count sweet spot:** Aim for **750 to 1,250 words** (short 2 to 3 line paragraphs, visual or table break every ~250 words). Hard repo gate is `520..1,850` words excluding code/SVG blocks.
4. **Hub-and-spoke internal links (`>= 3`):** Link naturally to at least 3 valid internal routes or active `/blog/<slug>` essays.

## 3. Site Copy, Bio & Banned Legacy Terms

1. **Navigation Order:** `About` (`/about`) -> `Writing` (`/blog`) -> `Courses` (`/courses`) -> `Speaking & Teaching` (`/teaching`), plus `Work With Me` (`/work-with-me`).
2. **Approved bio facts:** Sophia currently leads AI workshops for engineering and business teams at Google, studied Computer Science at Columbia, worked in enterprise software consulting at McKinsey, spoke at Women Who Code (selected from 3,000+ submissions), and wrote *The Sovereign Stack*. Never imply she left Google (`Previously at Google`, `Before going independent`), and never write `personal capacity`, `views my own`, or `Founder, Agentic Architect`.
3. **Permanently banned legacy terms:** Never output `voice.md`, `icp.md`, `Brand Brain`, `AI Org Chart`, `Productive Friction`, `80/15/5`, `80/10/5`, `80/20`, `95/5`, `20/80`, `15/50/25/10`, `4-Bucket`, `4-Lane`, `3-Tier`, `4-Layer`, `5 Levels`, `6 Back-Office`, `Rung-2`, `Green/Amber/Red`, `Red-tier`, `Skool`, `Agentic Architect Lab`, `Founding Lab`, `8-Week Accelerator`, `VIP Audit`, `waitlist`, `60-Min Masterclass`, `Steal this starter spec`, `Reference Franchises`, `self-fixing documentation agent`, `CU Boulder`, `University of Colorado`, `Leeds School`, `ATLAS Institute`, `sudosoph`, `79 NPS`, `$70M`, or public price tags for Sophia's own services/courses.
4. **No BSW mentions** on `/teaching`, `/about`, or `/now`.
5. **Never auto-publish or auto-schedule** to Substack, Resend, or social channels without Sophia's explicit approval.

## 4. Mandatory Verification Gate Before Completion

Before committing any content or site edit, run:

```bash
node scripts/generate-blog-manifest.mjs && node scripts/brand-quality-gate.mjs && npx vitest run
```

All three commands must exit `0` with zero violations.
