export interface LessonExtra {
  exhibit: {
    src: string
    alt: string
    caption: string
  }
  trackCode: string
  trackTitle: string
  template: {
    title: string
    subtitle: string
    whereToUse: string
    body: string
  }
}

export const LESSON_EXTRAS: Record<string, LessonExtra> = {
  '1-1-2026-ai-landscape-model-matrix': {
    exhibit: {
      src: '/images/art/which-ai-to-use-right-now.jpg',
      alt: 'Vintage halftone print of a mechanical switchboard routing three clean instruments while redundant wind-up keys drift away',
      caption:
        'Match recurring tasks to the right lane instead of paying for overlapping tools or waiting on slow reasoning models for quick edits.',
    },
    trackCode: 'Track 01',
    trackTitle: 'Everyday AI Workflows',
    template: {
      title: 'Everyday Task-to-AI Audit Prompt',
      subtitle: 'Copy and paste into ChatGPT, Claude, or Gemini to map five weekly chores in under five minutes.',
      whereToUse: 'ChatGPT, Claude, or Gemini',
      body: `You are helping me sort five recurring tasks from my work week into the right AI workflow lane.

For each task I list below, return a short table with 4 columns:
1. Best lane (Everyday Workhorse / Deep Reasoning / Fast Lightweight / Private Only)
2. Split into 3 plain steps (Gather -> Draft -> Human Review)
3. Biggest mistake to watch out for
4. What real examples I should upload so the draft matches my standards

Rules:
- Keep every answer direct and jargon-free.
- If a task involves confidential client, HR, or financial data, flag it as Private Only.
- Ask me up to 3 clarifying questions if any task is too vague.

My 5 weekly tasks:
1. [Example: Turning messy Monday call notes into a 1-page client update]
2. [Example: Drafting responses to routine customer questions]
3. [Example: Summarizing competitor news before our Friday team sync]
4. [Task 4]
5. [Task 5]`,
    },
  },
  '2-1-vertical-ai-build-vs-buy-framework': {
    exhibit: {
      src: '/images/art/ai-vendor-data-liability-and-seat-compression.jpg',
      alt: 'Vintage halftone print of an antique brass magnifying glass revealing hidden trapdoors inside a sealed contract',
      caption:
        'Buy for licensed data and compliance, configure shared workspaces for 80% of team knowledge work, and build lean flows for cross-system volume.',
    },
    trackCode: 'Track 03',
    trackTitle: 'AI Strategy & Safe Rollout for Team Leads',
    template: {
      title: '5-Question Thin Wrapper Vendor Checklist',
      subtitle: 'Paste into your procurement notes or send directly to any AI vendor before signing an annual contract.',
      whereToUse: 'Vendor calls, Notion, or Google Docs',
      body: `AI Software & Pilot Vetting Questions (Send Before Signing)

1. Proprietary Value: What licensed data, compliance certification, or deep system integration do you provide that our team cannot replicate inside our existing AI workspace?
2. Data & Retention: Which underlying AI models process our inputs, and do you provide contractual zero-training and zero-retention terms in writing?
3. Portability & Export: If we cancel next year, can we export all of our instructions, templates, prompts, and output history in plain text or CSV?
4. Interoperability: Can our existing tools read your outputs or trigger steps automatically via standard connectors, or is everything trapped inside your screen?
5. Real Pilot Test: Can we run a 14-day pilot on 10 messy real examples from our team and compare output quality directly against our existing workspace before committing to seats?`,
    },
  },
  '3-1-production-harnesses-multi-model-routing': {
    exhibit: {
      src: '/images/art/the-hitl-standard.jpg',
      alt: 'Vintage halftone print of an automated brass dossier conveyor pausing before a vermilion manual telegraph approval lever',
      caption:
        'Let AI prepare research and stage drafts freely, while holding external messages, money, and live changes behind a 10-second human check.',
    },
    trackCode: 'Track 02',
    trackTitle: 'No-Code Workflow Automation',
    template: {
      title: 'Reusable Work Folder & Draft-First Rules',
      subtitle: 'Paste this into a ChatGPT Project, Claude Project, or Gemini Gem so you stop re-explaining your standards.',
      whereToUse: 'Claude Projects, ChatGPT Projects, or Gemini Gems',
      body: `PROJECT INSTRUCTIONS: [Team or Role Name]

1. Who We Are & What Good Looks Like
- Role / Team: [One plain sentence]
- Audience: [Who reads the finished output]
- Tone: Direct, clear, and concrete. Short paragraphs (2 to 4 sentences). Lead with the answer or decision.

2. Hard Accuracy & Stopping Rules
- Never invent dates, client names, metrics, or policy terms.
- If a required fact is missing from the notes I paste, STOP and list the missing details as questions before drafting.
- Cite the exact note or source line when summarizing a meeting or document.

3. Draft-First Safety Boundary
- Always output drafts clearly labeled for human review before sending externally.
- Flag any pricing commitment, legal wording, or deadline change in bold at the top of the draft.

4. Three Real Examples of Our Best Work
[Paste 2 to 3 real emails, briefs, or updates you already wrote and liked]`,
    },
  },
  '4-1-open-weights-vs-frontier-economics': {
    exhibit: {
      src: '/images/art/local-vs-cloud-inference.jpg',
      alt: 'Vintage halftone print contrasting a grounded brass local workstation against drifting hot-air balloons shedding gold coins',
      caption:
        'Keep frontier cloud models for hard ambiguous work and move steady, high-volume, or confidential jobs to private open-weight setups.',
    },
    trackCode: 'Track 04',
    trackTitle: 'Private & Open-Weight AI Stacks',
    template: {
      title: 'Cloud vs. Private Local Break-Even Worksheet',
      subtitle: 'Fill out these five checks before ordering dedicated hardware or spinning up private GPU servers.',
      whereToUse: 'Architecture docs, Notion, or leadership memos',
      body: `CLOUD API VS. PRIVATE OPEN-WEIGHT CHECKLIST

1. Data Boundary Check
- Does legal or client policy forbid sending this data to a cloud API with signed zero-data-retention terms? [Yes / No]

2. Utilization & Steadiness
- Active workload hours per day: [__ hrs/day] (Under 2 hrs/day usually favors cloud; 6+ hrs/day favors owning or dedicated hosting)
- Estimated monthly cloud token spend today: [$__/mo]

3. Speed Reality Check (Before Buying Hardware)
- Target hardware memory bandwidth (GB/s): [____]
- Active model footprint in RAM (GB): [____]
- Rough ceiling (GB/s divided by active GB): [____ tokens/sec]

4. Commercial License & Fallback Audit
- Exact model + version: [e.g., Apache 2.0 / MIT / Custom]
- External cloud fallback explicitly disabled in tool config? [Verified / Pending]

5. 20-Example Accuracy Gate
- Tested local model on 20 real internal documents vs. cloud baseline? [Pass / Needs larger model]`,
    },
  },
}
