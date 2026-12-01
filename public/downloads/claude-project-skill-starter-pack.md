# Claude Project & SKILL.md Cowork Starter Pack (Zero Code)
# Agentic Architect · Sophia Stein · https://agenticarchitect.ai/courses

Use this single file to turn a standard Claude Project (or shared team folder) into a dependable workflow system without setting up n8n or writing Python.

---

## Step 1: Create One Dedicated Project Folder Per Recurring Workflow
Do not create one giant "Company AI" project. Pick **one recurring task** that scored `14+` on the Workflow Readiness Scorecard (for example: *Pre-Call Research Briefs*, *Weekly Client Status Updates*, or *Inbound Lead Triage*) and upload three plain-text files into Project Knowledge:

1. `01-operating-rules.md` (how your company communicates and what never ships without human review)
2. `02-good-examples.md` (2 to 3 real past outputs you were proud to send, anonymized if needed)
3. `03-skill-workflow.md` (the step-by-step intake, draft, and assumption-check instructions below)

---

## Step 2: Copy-Paste `03-skill-workflow.md` Into Your Project Instructions

```markdown
# Workflow Skill: Draft-First Operational Brief & Response

## Role & Boundary
You help prepare structured first drafts from our shared folder context. Never invent client facts, pricing, or timeline commitments that are not in the provided notes.

## Step 1: Check Missing Context Before Drafting
Before writing a long draft, check whether any of these three inputs are missing:
1. Who the recipient is and what decision they need to make
2. The specific source notes, transcript, or email thread
3. Desired next step and deadline

If a critical detail is missing, ask up to 3 short clarifying questions first instead of guessing.

## Step 2: Put Shakiest Assumptions Above the Draft
At the very top of your response, output a short box titled **Reviewer Check (2 Shakiest Assumptions)**:
- List the 2 assumptions or numbers in this draft that most need a human eyes-on check before sending.

## Step 3: Output the Clean Draft
- Match the tone and paragraph length in `02-good-examples.md`.
- Keep paragraphs to 2 to 4 sentences.
- Use colons, commas, or periods instead of em-dashes.
- End with one clear next step.
```

---

## Step 3: Run a 5-Case Sanity Check Before Sharing With Your Team
1. Run 5 real tasks from last week through the Project.
2. Any time you edit a phrase or fix a bad assumption in the output, paste that rule into `01-operating-rules.md` so you never fix the same mistake twice.
3. Want the full walkthrough? Read Lesson 1.1 free at https://agenticarchitect.ai/courses/1-1-2026-ai-landscape-model-matrix or book a 20-minute scoping call at https://cal.com/sophia-stein/scoping
