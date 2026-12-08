// AUTO-GENERATED: regenerated on every build via scripts/generate-curriculum-manifest.mjs
import type { ModuleFrontmatter } from './curriculum'

export const curriculumModules: Array<{
  slug: string
  frontmatter: ModuleFrontmatter
  html: string
  toc: { id: string; text: string }[]
}> = [
  {
    "slug": "1-1-2026-ai-landscape-model-matrix",
    "frontmatter": {
      "curriculumId": "foundations",
      "moduleCode": "1.1",
      "title": "How to Pick the Right AI Model for Each Job",
      "summary": "A plain guide to the four kinds of AI models, what each does well, and how to match everyday writing, research, and meeting work without overpaying.",
      "durationMinutes": 6,
      "unlocked": true,
      "artifact": "Everyday Task-to-AI Audit Prompt",
      "learningOutcomes": [
        "Tell the four main kinds of AI models apart without tracking weekly benchmark hype",
        "Match everyday writing, research, meeting prep, and sensitive files to the right tool",
        "Judge AI tools by finished, verified output quality instead of headline claims"
      ],
      "upsellBridge": "Want hands-on live practice building everyday workflows without coding? Inspect Track 01 on /courses#tracks.",
      "slug": "1-1-2026-ai-landscape-model-matrix"
    },
    "html": "<p>The most common question in team AI sessions is simple: \"Which AI is the best right now?\" It is a fair question with a frustrating answer, because the best model for untangling a messy quarterly strategy memo is slow and wasteful for summarizing daily meeting notes or sorting incoming requests.</p>\n<p>You do not need to memorize model names or chase weekly leaderboard drops. Model names change every few months, while the four categories underneath stay remarkably steady.</p>\n<h2 id=\"the-four-kinds-of-ai-models-you-will-actually-use\">The four kinds of AI models you will actually use</h2>\n<p>Nearly every model you encounter across ChatGPT, Claude, Gemini, and private open-weight tools falls into one of four jobs:</p>\n<div class=\"table-scroll\"><table>\n<thead>\n<tr>\n<th align=\"left\">Kind of model</th>\n<th align=\"left\">Best for</th>\n<th align=\"left\">Poor fit</th>\n<th align=\"left\">Relative speed &#x26; cost</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td align=\"left\"><strong>Everyday workhorse</strong></td>\n<td align=\"left\">Drafting emails, summarizing meetings, turning rough notes into memos, working with your uploaded examples</td>\n<td align=\"left\">Rare high-stakes analysis with subtle edge cases</td>\n<td align=\"left\">Fast / medium</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>Deep reasoning model</strong></td>\n<td align=\"left\">Ambiguous planning, reviewing dense contracts, debugging tricky spreadsheets, catching logical gaps</td>\n<td align=\"left\">Quick daily edits or high-volume sorting</td>\n<td align=\"left\">Slower / highest</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>Fast lightweight model</strong></td>\n<td align=\"left\">Sorting, tagging, pulling clean fields out of long lists, running repetitive background steps</td>\n<td align=\"left\">Open-ended writing or nuanced judgment</td>\n<td align=\"left\">Fastest / lowest</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>Private open-weight model</strong></td>\n<td align=\"left\">Confidential client or internal data that cannot leave your network, steady high-volume batches</td>\n<td align=\"left\">Teams with nobody to host or maintain it</td>\n<td align=\"left\">Hardware + maintenance</td>\n</tr>\n</tbody>\n</table></div>\n<p>Most people make one of two expensive mistakes. They either use a heavy reasoning model for everything (waiting 45 seconds for a 3-sentence email reply), or they rely on a fast lightweight model for a complex client proposal and spend an hour fixing shallow phrasing.</p>\n<h2 id=\"why-tools-now-act-on-your-files-not-just-chat\">Why tools now act on your files, not just chat</h2>\n<p>Modern AI workspaces are no longer empty text boxes. Features like Claude Projects, ChatGPT Projects, Gemini Gems, and desktop assistants can read folders, follow saved checklists, and produce formatted files you can actually hand to a colleague.</p>\n<p>That shift changes where quality comes from:</p>\n<ul>\n<li><strong>In a blank chat window</strong>, results depend on how cleverly you phrase a single prompt.</li>\n<li><strong>In a shared project folder</strong>, results depend on giving the tool a one-page overview of your work, three real examples you already like, and clear rules on what it must never guess.</li>\n</ul>\n<p>It also changes the safety bar. Any tool that can draft emails or touch live calendars should start in <strong>draft-only mode</strong>, where AI prepares the work and a human reviews it in ten seconds before anything goes out. See <a href=\"/blog/the-hitl-standard\">the guide to human-in-the-loop review</a> for exact boundaries.</p>\n<h2 id=\"measure-finished-work-not-subscription-features\">Measure finished work, not subscription features</h2>\n<p>Do not judge an AI tool by how impressive a single demo looks. Judge it by two plain numbers on a real task from your own week:</p>\n<ol>\n<li><strong>How much editing does the draft still need?</strong> If you rewrite 70% of every draft, the model either lacks your examples or is too lightweight for the job.</li>\n<li><strong>How reliable is it across five messy real inputs?</strong> Take five real meeting transcripts, status updates, or customer emails from last month and run the same instructions across all five. A good setup handles messy, incomplete input by asking a question instead of inventing facts.</li>\n</ol>\n<p>When teams run that simple five-example test, two patterns show up almost immediately: one strong everyday workhorse covers most knowledge work, and paying for four overlapping AI subscriptions rarely beats using one well-configured workspace. For current tool-by-tool comparisons, read <a href=\"/blog/which-ai-to-use-right-now\">Which AI to Use Right Now</a>.</p>\n<h2 id=\"a-clean-five-minute-weekly-audit\">A clean five-minute weekly audit</h2>\n<p>Pick one recurring chore from your own calendar, such as Monday meeting prep, weekly client status emails, or research summaries:</p>\n<ol>\n<li><strong>Split the chore into three plain steps:</strong> gather notes, draft output, final review.</li>\n<li><strong>Assign each step:</strong> let a fast or workhorse model gather and draft, reserve a reasoning model only when the stakes or ambiguity are high, and keep final sign-off human.</li>\n<li><strong>Check data sensitivity before pasting:</strong> keep public and general internal drafts in standard paid workspaces (with model training turned off), and keep confidential client or financial files inside private or zero-retention setups.</li>\n</ol>\n<p>Use the <strong>1-click copy audit prompt below</strong> to map your own five weekly tasks in under five minutes. If you want to practice this live with a small group, join the interest list for <a href=\"/courses#tracks\">Track 01: Everyday AI Workflows</a>.</p>",
    "toc": [
      {
        "id": "the-four-kinds-of-ai-models-you-will-actually-use",
        "text": "The four kinds of AI models you will actually use"
      },
      {
        "id": "why-tools-now-act-on-your-files-not-just-chat",
        "text": "Why tools now act on your files, not just chat"
      },
      {
        "id": "measure-finished-work-not-subscription-features",
        "text": "Measure finished work, not subscription features"
      },
      {
        "id": "a-clean-five-minute-weekly-audit",
        "text": "A clean five-minute weekly audit"
      }
    ]
  },
  {
    "slug": "1-2-privacy-shadow-ai-security",
    "frontmatter": {
      "curriculumId": "foundations",
      "moduleCode": "1.2",
      "title": "Privacy, Shadow AI & Infrastructure Security Tradeoffs",
      "summary": "Understand exactly what happens to company data across consumer chat, Claude Enterprise / 3P cloud gateways, zero-data-retention APIs, and private open-weight nodes.",
      "durationMinutes": 40,
      "unlocked": false,
      "artifact": "Data Classification & Boundary Matrix & Enterprise AI Boundary Checklist",
      "learningOutcomes": [
        "Distinguish consumer opt-out toggles, Enterprise SaaS plans, 3P cloud inference (Bedrock/Vertex/Foundry), Zero-Data-Retention (ZDR) APIs, and local open-weight compute",
        "Eliminate Shadow AI leaks without blocking staff productivity",
        "Audit local MCP extensions (.mcpb) and cloud-synced folder access on employee machines"
      ],
      "upsellBridge": "Need a formal HIPAA, SOC2, or board-level AI boundary audit? Scope a 2-Week Architecture Diagnostic on /fractional-ai-cto.",
      "slug": "1-2-privacy-shadow-ai-security"
    },
    "html": "<h2 id=\"five-very-different-data-boundaries-vendors-blur-together\">Five Very Different Data Boundaries Vendors Blur Together</h2>\n<p>When a vendor says <em>\"We don't train on your data,\"</em> security review is only 20% finished. Retention for abuse monitoring, conversation history residency, local filesystem scopes, and sub-processor logs vary dramatically across five deployment modes:</p>\n<div class=\"table-scroll\"><table>\n<thead>\n<tr>\n<th align=\"left\">Deployment Mode</th>\n<th align=\"left\">Training Opt-Out</th>\n<th align=\"left\">Abuse / Trust-Safety Retention</th>\n<th align=\"left\">History Residency</th>\n<th align=\"left\">Appropriate Data Tier</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td align=\"left\"><strong>1. Free / Consumer Plus Plans</strong></td>\n<td align=\"left\">Often opt-in by default</td>\n<td align=\"left\">30+ days human-reviewable logs</td>\n<td align=\"left\">Vendor consumer cloud</td>\n<td align=\"left\"><strong>Green Only:</strong> Public marketing copy, synthetic examples</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>2. Team / Enterprise SaaS (<code>Claude Enterprise</code>, <code>ChatGPT Enterprise</code>)</strong></td>\n<td align=\"left\">Contractual no-training</td>\n<td align=\"left\">Configurable retention windows + SSO/SCIM + <code>.mcpb</code> extension admin controls</td>\n<td align=\"left\">Vendor enterprise tenant</td>\n<td align=\"left\"><strong>Amber:</strong> Internal ops, SOPs, standard commercial workflows</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>3. Desktop Client over 3P Cloud (<code>Bedrock</code>, <code>Google Cloud</code>, <code>Foundry</code>)</strong></td>\n<td align=\"left\">Covered by existing cloud BAA / DPA</td>\n<td align=\"left\">Zero vendor abuse-log retention when ZDR enabled</td>\n<td align=\"left\">Local managed device + your cloud VPC</td>\n<td align=\"left\"><strong>Amber / Regulated Red:</strong> Healthcare BAA, enterprise finance, legal</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>4. Direct API with Zero Data Retention (<code>ZDR</code>)</strong></td>\n<td align=\"left\">Contractual zero training</td>\n<td align=\"left\">Zero payload persistence past HTTP response</td>\n<td align=\"left\">Your own Postgres / audit store</td>\n<td align=\"left\"><strong>Regulated Red:</strong> Bespoke internal harnesses &#x26; customer apps</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>5. Sovereign Self-Hosted / Local Open Weights (<code>vLLM</code>, <code>llama.cpp</code> over Tailscale)</strong></td>\n<td align=\"left\">Mathematically zero external egress</td>\n<td align=\"left\">Zero third-party packets</td>\n<td align=\"left\">100% inside your physical node or private VPS</td>\n<td align=\"left\"><strong>Strict Red:</strong> M&#x26;A, trade secrets, unredacted PHI/privileged files</td>\n</tr>\n</tbody>\n</table></div>\n<h2 id=\"new-late-2026-attack-surface-local-cowork--desktop-mcp-hosts\">New Late-2026 Attack Surface: Local Cowork &#x26; Desktop MCP Hosts</h2>\n<p>Giving desktop AI apps direct access to local folders unlocked massive productivity for non-coders, while introducing three concrete operational risks IT and founders must govern:</p>\n<ol>\n<li><strong>Over-broad folder mounts:</strong> Never mount <code>~/</code> or an entire shared company Google Drive root. Create a dedicated workspace folder containing only the project's active context and working files.</li>\n<li><strong>Unhydrated cloud-sync hangs &#x26; accidental syncs:</strong> Mounting OneDrive or Google Drive virtual directories can either stall local <code>stdio</code> MCP servers during bulk reads or sync unreviewed AI scratch files straight into shared client folders.</li>\n<li><strong>Ungoverned MCP servers:</strong> Require vetted <code>.mcpb</code> packages or explicit admin allowlists rather than copy-pasting random community <code>npx</code> commands that inherit developer environment variables.</li>\n</ol>\n<h2 id=\"replacing-20-page-legal-pdfs-with-a-1-page-data-classification-policy\">Replacing 20-Page Legal PDFs With a 1-Page Data Classification Policy</h2>\n<p>Employees use \"Shadow AI\" (personal accounts on phones or personal tabs) when IT blocks everything without providing an approved path. Publish a single-page traffic-light table naming the exact approved tool for Green, Amber, and Red data so staff move fast inside safe walls.</p>",
    "toc": [
      {
        "id": "five-very-different-data-boundaries-vendors-blur-together",
        "text": "Five Very Different Data Boundaries Vendors Blur Together"
      },
      {
        "id": "new-late-2026-attack-surface-local-cowork--desktop-mcp-hosts",
        "text": "New Late-2026 Attack Surface: Local Cowork & Desktop MCP Hosts"
      },
      {
        "id": "replacing-20-page-legal-pdfs-with-a-1-page-data-classification-policy",
        "text": "Replacing 20-Page Legal PDFs With a 1-Page Data Classification Policy"
      }
    ]
  },
  {
    "slug": "1-3-co-intelligent-intake-skills",
    "frontmatter": {
      "curriculumId": "foundations",
      "moduleCode": "1.3",
      "title": "Breaking the Search-Bar Mindset: Co-Intelligent Workflows & Structured Intake",
      "summary": "Move from treating AI like Google Search to co-intelligent workflows that interview you for missing context, challenge weak assumptions, and produce executive-ready deliverables on pass one.",
      "durationMinutes": 55,
      "unlocked": false,
      "artifact": "Co-Intelligent Project Brief & Structured Intake Workflow Kit",
      "learningOutcomes": [
        "Replace one-line ad-hoc prompts with structured intake skills that gather constraints before generating",
        "Use Socratic AI interviews to extract unwritten SOPs from senior operators in 20 minutes",
        "Package durable organizational instructions into open-standard SKILL.md folders and workspace rules"
      ],
      "upsellBridge": "Want your leadership and functional teams trained live to codify company-wide Skills? Explore Corporate Labs on /teaching.",
      "slug": "1-3-co-intelligent-intake-skills"
    },
    "html": "<h2 id=\"why-ad-hoc-prompting-manufactures-hallucinations\">Why Ad-Hoc Prompting Manufactures Hallucinations</h2>\n<p>Watch how most employees use AI at work: they type <em>\"Draft a Q4 vendor renewal negotiation memo for Acme\"</em> or <em>\"Scope a client onboarding plan\"</em> in twelve words.</p>\n<p>Because language models are trained to be helpful immediately, <strong>an under-specified prompt forces the model to invent the missing 85% of reality</strong>: your pricing boundaries, legal walk-away clauses, historical margin targets, and stakeholder context. People call the result a \"hallucination,\" when in reality it is <strong>unconstrained guesswork caused by zero structured intake</strong>.</p>\n<h2 id=\"structured-intake-architecture\">Structured Intake Architecture</h2>\n<p>High-reliability AI systems flip the interaction pattern. Instead of generating on Turn 1, the workflow enforces a clean intake sequence:</p>\n<ol>\n<li><strong>Audit missing context against a required schema.</strong></li>\n<li><strong>Interview the human first</strong> (3 to 5 targeted Socratic questions, challenging vague assumptions).</li>\n<li><strong>Confirm constraints and edge cases explicitly.</strong></li>\n<li><strong>Only then execute against codified rules and templates.</strong></li>\n</ol>\n<p>This pattern works natively across open-standard <strong><code>SKILL.md</code> directories</strong> (portable instruction, script, and reference folders) and protocol-level <strong>MCP <code>Elicitation</code></strong> (where an MCP server pauses tool execution to request structured clarification from the human operator).</p>\n<h2 id=\"copy-paste-template-the-socratic-intake--process-extraction-skill\">Copy-Paste Template: The Socratic Intake &#x26; Process Extraction Skill</h2>\n<p>Save this reusable <code>SKILL.md</code> inside any Claude Cowork, Claude Code, OpenCode, or workspace project folder to turn undocumented institutional knowledge into repeatable SOPs:</p>\n<pre><code class=\"language-markdown\">---\nname: socratic-process-architect\ndescription: Interviews a subject-matter expert before drafting any deliverable or SOP, surfacing edge cases, failure modes, and hard business boundaries.\n---\n\n# Socratic Process &#x26; Deliverable Architect\n\n## Hard Gate (Never Skip)\nDo NOT draft the final document, policy, contract memo, or workflow on your first turn.\n\n## Step 1: Diagnostic Interview (One Focused Round)\nInspect the user's request against existing workspace files, then ask 3 to 5 specific questions covering:\n1. **Success &#x26; Failure Definition:** What specific error would make this output unusable in front of a client, CFO, or regulator?\n2. **Hard Thresholds:** What caps, timeline SLAs, or non-negotiable terms apply?\n3. **The 10% Edge Case:** Walk me through the last time this process went sideways in real life. What signal warned you?\n4. **Approval Boundary:** Which actions stay strictly draft-only for human sign-off?\n\n## Step 2: Play Back &#x26; Codify\nSummarize the extracted rules in 6 bullet points. Once confirmed, generate:\n1. The requested deliverable grounded strictly in stated facts (marking any unknown `[NEEDS VERIFICATION]`).\n2. A reusable `rules/&#x3C;workflow-name>.md` checklist so nobody has to re-explain these rules next week.\n</code></pre>\n<h2 id=\"documenting-organizational-playbooks-in-one-week\">Documenting Organizational Playbooks in One Week</h2>\n<p>Have each department lead (Sales, Finance, Legal, Delivery) spend <strong>25 minutes</strong> being interviewed by this skill while walking through one recurring task. By Friday, your company owns documented, machine-readable operating playbooks that previously lived only inside senior employees' heads.</p>",
    "toc": [
      {
        "id": "why-ad-hoc-prompting-manufactures-hallucinations",
        "text": "Why Ad-Hoc Prompting Manufactures Hallucinations"
      },
      {
        "id": "structured-intake-architecture",
        "text": "Structured Intake Architecture"
      },
      {
        "id": "copy-paste-template-the-socratic-intake--process-extraction-skill",
        "text": "Copy-Paste Template: The Socratic Intake & Process Extraction Skill"
      },
      {
        "id": "documenting-organizational-playbooks-in-one-week",
        "text": "Documenting Organizational Playbooks in One Week"
      }
    ]
  },
  {
    "slug": "1-4-agentic-workspaces-for-non-coders",
    "frontmatter": {
      "curriculumId": "foundations",
      "moduleCode": "1.4",
      "title": "Role-by-Role Job Automation: Folder Workspaces Across Research, Calls, Data & Decks",
      "summary": "Turn folder-based agentic workspaces (Claude Cowork, Cursor, workspace connectors, and visual triggers) into your personal AI Chief of Staff across inbox prep, call synthesis, spreadsheets, and interactive prototypes without Python.",
      "durationMinutes": 50,
      "unlocked": false,
      "artifact": "Monday Morning Role Automation Stack + 20-Minute Prototype Blueprint",
      "learningOutcomes": [
        "Operate folder-native agentic workspaces without knowing Python or command-line plumbing",
        "Combine deterministic workspace connectors (Calendar, Docs, Sheets, Gmail Drafts) with codified Skills",
        "Enforce Level-2 Draft-First approval gates on every external communication or financial record"
      ],
      "upsellBridge": "Want hands-on guidance installing workspace automations alongside your team? Explore the Courses on /courses or inquire on /work-with-me.",
      "slug": "1-4-agentic-workspaces-for-non-coders"
    },
    "html": "<h2 id=\"coding-agents-are-actually-general-work-engines\">Coding Agents Are Actually General Work Engines</h2>\n<p>For two years, non-technical founders, GMs, Chiefs of Staff, and analysts assumed tools like <code>Claude Code</code>, <code>Cursor</code>, and local MCP workspaces were strictly for software engineers.</p>\n<p>With unified <strong>Chat + Cowork</strong> desktop workspaces and visual folder mounts, any operator who can organize files in a folder can run a multi-step agentic system. Business work <em>is</em> structured text and tables: CSV exports, vendor PDFs, meeting transcripts, Markdown policies, and email drafts.</p>\n<h2 id=\"folder-architecture-for-non-engineers\">Folder Architecture for Non-Engineers</h2>\n<p>Instead of scattering context across fifty browser tabs, structure a clean local or cloud-synced project directory:</p>\n<pre><code class=\"language-text\">company-ops-workspace/\n  AGENTS.md                  # Global ground rules, refusal boundaries, tone\n  skills/\n    socratic-intake/SKILL.md # Interviews user before drafting proposals\n    vendor-audit/SKILL.md    # Compares invoices against contracted rates\n  rules/\n    pricing-and-slas.md      # Approved tiers, discount floors, payment terms\n    data-classification.md   # Data sensitivity and boundary rules\n  inbox-staging/             # Incoming transcripts, CSVs, or RFPs to process\n  deliverables-drafts/       # Human-reviewed outputs before sending\n</code></pre>\n<h2 id=\"enforcing-the-5-level-autonomy-standard\">Enforcing the 5-Level Autonomy Standard</h2>\n<p>Never jump from manual work straight to unattended execution. Assign an explicit autonomy level to every connected tool:</p>\n<ol>\n<li><strong>Level 1 (Read &#x26; Synthesize):</strong> Summarize, compare, and flag anomalies across files with zero external writes.</li>\n<li><strong>Level 2 (Stage in Drafts - The Default Sweet Spot):</strong> Prepare the full proposal, spreadsheet audit, or <code>create-draft</code> email reply, pausing for a 15-second human inspection and Send click.</li>\n<li><strong>Level 3 (Scoped Internal Write):</strong> Update internal CRM notes, Slack triage channels, or task boards automatically with full undo logs.</li>\n<li><strong>Level 4 (Threshold-Gated External Action):</strong> Auto-confirm routine scheduling or low-dollar renewals strictly below a hardcoded cap; route everything else to Level 2.</li>\n<li><strong>Level 5 (Closed-Loop Verified Execution):</strong> Reserved exclusively for pipelines backed by deterministic pass/fail verifiers and cost circuit breakers.</li>\n</ol>",
    "toc": [
      {
        "id": "coding-agents-are-actually-general-work-engines",
        "text": "Coding Agents Are Actually General Work Engines"
      },
      {
        "id": "folder-architecture-for-non-engineers",
        "text": "Folder Architecture for Non-Engineers"
      },
      {
        "id": "enforcing-the-5-level-autonomy-standard",
        "text": "Enforcing the 5-Level Autonomy Standard"
      }
    ]
  },
  {
    "slug": "1-5-org-upskilling-ending-productivity-hoarding",
    "frontmatter": {
      "curriculumId": "foundations",
      "moduleCode": "1.5",
      "title": "Turning Personal Wins Into Team Velocity: AI-First Habits & L&D Rollout",
      "summary": "Convert individual workflow breakthroughs into shared team playbooks, overcome employee replacement anxiety ('productivity hoarding'), and become the high-leverage AI champion inside your company.",
      "durationMinutes": 40,
      "unlocked": false,
      "artifact": "90-Day Team AI Velocity Playbook & Executive Buy-In Brief",
      "learningOutcomes": [
        "Diagnose and eliminate employee 'productivity hoarding' caused by replacement anxiety",
        "Move teams from passive lunch-and-learns to shared departmental Skill libraries",
        "Run a monthly 45-minute AI Operating Review tracking throughput, error rates, and cycle times"
      ],
      "upsellBridge": "Rolling this charter out across 15 to 250+ employees? Book a Corporate Enablement Lab (/teaching) or Fractional CAIO call (/fractional-ai-cto).",
      "slug": "1-5-org-upskilling-ending-productivity-hoarding"
    },
    "html": "<h2 id=\"why-75-of-enterprise-seat-rollouts-stall-productivity-hoarding\">Why 75% of Enterprise Seat Rollouts Stall: \"Productivity Hoarding\"</h2>\n<p>Across mid-market and enterprise rollouts, leadership buys AI licenses, runs a 60-minute \"Intro to Prompting\" webinar, and sees flat P&#x26;L impact three months later.</p>\n<p>Often, individual employees <em>are</em> saving four hours a week, <strong>and deliberately hiding it</strong>. When workers fear that admitting a task now takes 15 minutes instead of 4 hours will trigger headcount cuts or piled-on busywork, they keep their prompts private. Organizational capability stays at zero.</p>\n<h2 id=\"three-structural-fixes-that-unlock-shared-adoption\">Three Structural Fixes That Unlock Shared Adoption</h2>\n<ol>\n<li><strong>Reward Contributed <code>Skills</code>, Not Secret Time Saved:</strong> Make promoting a tested workflow or <code>SKILL.md</code> into the team's shared repository a visible career and bonus multiplier, exactly like an engineer contributing reusable internal tooling.</li>\n<li><strong>Guarantee Capacity Reinvestment:</strong> State clearly from the CEO/COO seat what reclaimed hours fund: higher client touch, faster deal turnaround, eliminating weekend fire drills, or expanding revenue per team without burnout.</li>\n<li><strong>Replace Generic Training With Functional Build Sprints:</strong> Never put Legal, Finance, Marketing, and Engineering in the same generic \"ChatGPT 101\" lecture. Train shared core foundations (Modules 1.1 to 1.3) in 90 minutes, then split immediately into department-specific workflow labs where every participant ships one governed artifact on real work.</li>\n</ol>\n<h2 id=\"the-90-day-ai-operating-cadence\">The 90-Day AI Operating Cadence</h2>\n<ul>\n<li><strong>Days 1 to 30 (Audit &#x26; Guardrails):</strong> Publish the 1-page data boundary policy, select 1 flagship process per department, and run Socratic extraction interviews to document tribal rules.</li>\n<li><strong>Days 31 to 60 (Pilot &#x26; Golden Rubric):</strong> Wire Level-2 Draft-First workflows in each department and test against 25 historical cases before broadening access.</li>\n<li><strong>Days 61 to 90 (Shared Skill Repo &#x26; FinOps Review):</strong> Consolidate working <code>Skills</code> into a versioned company library, cancel redundant SaaS point tools, and track <strong>cycle-time compression</strong> (for example: <em>RFP turnaround cut from 4 days to 3 hours</em>) rather than self-reported time surveys.</li>\n</ul>",
    "toc": [
      {
        "id": "why-75-of-enterprise-seat-rollouts-stall-productivity-hoarding",
        "text": "Why 75% of Enterprise Seat Rollouts Stall: \"Productivity Hoarding\""
      },
      {
        "id": "three-structural-fixes-that-unlock-shared-adoption",
        "text": "Three Structural Fixes That Unlock Shared Adoption"
      },
      {
        "id": "the-90-day-ai-operating-cadence",
        "text": "The 90-Day AI Operating Cadence"
      }
    ]
  },
  {
    "slug": "2-1-vertical-ai-build-vs-buy-framework",
    "frontmatter": {
      "curriculumId": "departments",
      "moduleCode": "2.1",
      "title": "Buy, Configure, or Build: Choosing AI Tools Your Team Can Share",
      "summary": "How to spot thin AI wrappers before signing annual contracts, decide what to buy versus configure yourself, and keep company knowledge portable.",
      "durationMinutes": 6,
      "unlocked": true,
      "artifact": "5-Question Thin Wrapper Vendor Checklist",
      "learningOutcomes": [
        "Choose cleanly between buying a specialist product, configuring a shared workspace, or building a lean workflow",
        "Spot thin AI wrappers before signing an annual per-seat contract",
        "Keep company rules, templates, and examples portable across every department"
      ],
      "upsellBridge": "Want a live executive sprint on vendor audits and safe team rollout? Inspect Track 03 on /courses#tracks.",
      "slug": "2-1-vertical-ai-build-vs-buy-framework"
    },
    "html": "<p>Across most growing companies, AI adoption does not fail from lack of interest. It fragments. Marketing buys two writing tools, sales adds a call assistant and an outreach tool, and operations tests three separate workflow apps. Six months later, the team pays for half a dozen overlapping subscriptions that cannot share company context, and people still copy-paste notes between tabs by hand.</p>\n<h2 id=\"three-practical-options-not-a-binary-choice\">Three practical options, not a binary choice</h2>\n<p>Most teams debate \"build versus buy\" as if those are the only two choices. In real work, there are three clear paths, and healthy teams combine them intentionally:</p>\n<ol>\n<li><strong>Buy a specialist product</strong> when the vendor brings something you cannot recreate quickly: licensed industry or legal data, strict compliance certifications your customers require, or core infrastructure like payroll, e-signature, or enterprise search.</li>\n<li><strong>Configure a shared AI workspace</strong> (such as Claude Projects, ChatGPT Projects, or Gemini Gems) when the real value comes from your own company rules, pricing logic, tone, and best past examples. This covers roughly 80% of everyday knowledge work without adding another vendor contract.</li>\n<li><strong>Build a lean workflow</strong> (using visual automation tools or lightweight code) when a high-volume task connects multiple internal systems or handles sensitive private data that should never bounce across multi-tenant SaaS apps. Read <a href=\"/blog/why-sap-backed-n8n-and-when-zapier-wins\">Why SAP Just Paid $5.2B for a Workflow Tool</a> for the deeper billing trade-offs.</li>\n</ol>\n<h2 id=\"how-to-spot-a-thin-wrapper-in-ten-minutes\">How to spot a thin wrapper in ten minutes</h2>\n<p>A thin wrapper takes the exact same underlying model you already pay for, puts a tidy form in front of it, and charges an annual per-seat fee. Sometimes a focused interface is genuinely worth paying for. Often it locks your team's best templates inside a silo you cannot export.</p>\n<p>Before approving any new AI software renewal or pilot, ask five direct questions:</p>\n<ul>\n<li><strong>What data or capability do you provide that a general workspace cannot?</strong> Look for proprietary databases, real workflow integrations, or verified compliance rather than \"custom prompts.\"</li>\n<li><strong>Which underlying models process our data, and are prompts retained or used for training?</strong> Require written zero-training and retention terms, not verbal assurances. See <a href=\"/blog/ai-vendor-data-liability-and-seat-compression\">AI Vendor Data Liability and Seat Compression</a>.</li>\n<li><strong>Can we export all our rules, prompts, templates, and history in plain text or CSV if we leave?</strong> If the answer is no, your institutional knowledge is trapped.</li>\n<li><strong>Can our other tools read and trigger outputs automatically?</strong> Closed screens create manual copy-paste work later.</li>\n<li><strong>Could a capable team member replicate 80% of this inside our existing AI workspace in one afternoon?</strong> Test that honestly before signing a 12-month contract.</li>\n</ul>\n<h2 id=\"keep-company-knowledge-in-one-portable-home\">Keep company knowledge in one portable home</h2>\n<p>The hidden cost of tool sprawl is rarely the subscription fee alone. It is drift. Sales updates positioning in one app, customer success uses outdated product specs in another, and leadership writes in a third tone altogether.</p>\n<p>Two simple operating rules stop that drift:</p>\n<ul>\n<li><strong>Maintain one shared source of truth</strong> (a single folder in Google Drive, Notion, or your workspace containing your plain-English company overview, product facts, audience notes, and 3 to 5 gold-standard examples of finished work).</li>\n<li><strong>Update once, reuse everywhere.</strong> Whenever a product detail, policy, or pricing rule changes, update that single shared folder so every team workspace and workflow stays aligned.</li>\n</ul>\n<h2 id=\"run-a-30-minute-subscription-check-this-week\">Run a 30-minute subscription check this week</h2>\n<p>List every AI tool your team pays for today alongside who actually used it in the past 30 days. Flag any tool that overlaps with your core workspace or cannot export your team's instructions. Moving even two overlapping tools back into a shared workspace usually improves output consistency while cutting recurring spend immediately.</p>\n<p>Grab the <strong>1-click copy Vendor Vetting Checklist below</strong> before your next software renewal, or explore <a href=\"/courses#tracks\">Track 03: AI Strategy &#x26; Safe Rollout for Team Leads</a> and <a href=\"/blog/why-team-ai-trainings-fail-and-what-sticks\">Why Every Company AI Workshop Dies by Friday</a>.</p>",
    "toc": [
      {
        "id": "three-practical-options-not-a-binary-choice",
        "text": "Three practical options, not a binary choice"
      },
      {
        "id": "how-to-spot-a-thin-wrapper-in-ten-minutes",
        "text": "How to spot a thin wrapper in ten minutes"
      },
      {
        "id": "keep-company-knowledge-in-one-portable-home",
        "text": "Keep company knowledge in one portable home"
      },
      {
        "id": "run-a-30-minute-subscription-check-this-week",
        "text": "Run a 30-minute subscription check this week"
      }
    ]
  },
  {
    "slug": "2-2-marketing-brand-growth-systems",
    "frontmatter": {
      "curriculumId": "departments",
      "moduleCode": "2.2",
      "title": "Brand Omnipresence, Demand Engines & AI-Reinvented Offers",
      "summary": "Build a research-backed executive media engine, ship multimodal client assets at 10x speed, and embed new AI capabilities directly into your products and services to command higher margins.",
      "durationMinutes": 45,
      "unlocked": false,
      "artifact": "Omnipresent Demand Engine + AI-Enabled Offer & Pricing Redesign Workbook",
      "learningOutcomes": [
        "Identify which vertical marketing/SEO platforms justify their subscription versus thin wrappers that produce generic slop",
        "Engineer an Interview-First voice-note/brief-to-omnichannel harness grounded in real customer calls and primary research",
        "Detect AI-bot engagement noise and focus distribution on high-intent buyer channels"
      ],
      "upsellBridge": "Want a custom multi-channel research and content engine built inside your own workspace? Scope a Forward Deployed Build on /work-with-me.",
      "slug": "2-2-marketing-brand-growth-systems"
    },
    "html": "<h2 id=\"why-90-of-ai-marketing-saas-hurts-brand-equity\">Why 90% of \"AI Marketing SaaS\" Hurts Brand Equity</h2>\n<p>Buying a <code>$99/month</code> \"1-click AI blog and LinkedIn generator\" produces the exact median phrasing your buyers have trained their eyes to skip, and triggers anti-slop classifiers across search engines and newsletter networks.</p>\n<h2 id=\"marketing-build-vs-buy-breakdown\">Marketing Build-vs-Buy Breakdown</h2>\n<ul>\n<li><strong>Worth Buying / Connecting:</strong> Primary search, SERP, and competitive intelligence data APIs (<code>Semrush</code>, <code>Ahrefs</code>, <code>Tavily</code> / <code>Exa</code> live research), design/video asset infrastructure where human art direction stays in control, and verified analytics/attribution (<code>PostHog</code>, <code>Umami</code>).</li>\n<li><strong>Skip &#x26; Build Bespoke In-House:</strong> Generic \"AI brand copywriters,\" automated social comment bots (which destroy executive trust in seconds), and rigid content-repurposing SaaS wrappers.</li>\n</ul>\n<h2 id=\"architecture-of-an-in-house-interview-driven-content-harness\">Architecture of an In-House Interview-Driven Content Harness</h2>\n<ol>\n<li><strong>Signal Ingestion:</strong> Pull real customer discovery questions from call transcripts, support tickets, and curated industry RSS/forum radars.</li>\n<li><strong>Structured Author Interview (10 Mins):</strong> Before drafting a word, an intake skill asks your subject-matter expert 4 sharp questions to extract one contrarian point of view, one real number or scar, and one concrete trade-off.</li>\n<li><strong>Multi-Format Compilation + Human Polish:</strong> Compile the long-form canonical essay, newsletter edition, and platform-native summaries against strict style rules (zero cliches, real citations), staging drafts for human cold-open writing and final approval.</li>\n</ol>\n<h2 id=\"embedding-ai-into-what-you-sell-offer--pricing-reinvention\">Embedding AI Into What You Sell (Offer &#x26; Pricing Reinvention)</h2>\n<p>Beyond marketing your existing business, evaluate how new multimodal and reasoning releases upgrade <strong>the product or service your customers pay for</strong>:</p>\n<ul>\n<li><strong>Service &#x26; Advisory Firms:</strong> Package internal diagnostic scripts, benchmark databases, and custom client vaults into high-margin diagnostic sprints and recurring intelligence retainers instead of billing strictly by the hour.</li>\n<li><strong>Software &#x26; Mid-Market Companies:</strong> Shift from passive dashboards to outcome-oriented workflows where the software prepares completed drafts, reconciliations, or campaign packs ready for one-click customer approval.</li>\n</ul>",
    "toc": [
      {
        "id": "why-90-of-ai-marketing-saas-hurts-brand-equity",
        "text": "Why 90% of \"AI Marketing SaaS\" Hurts Brand Equity"
      },
      {
        "id": "marketing-build-vs-buy-breakdown",
        "text": "Marketing Build-vs-Buy Breakdown"
      },
      {
        "id": "architecture-of-an-in-house-interview-driven-content-harness",
        "text": "Architecture of an In-House Interview-Driven Content Harness"
      },
      {
        "id": "embedding-ai-into-what-you-sell-offer--pricing-reinvention",
        "text": "Embedding AI Into What You Sell (Offer & Pricing Reinvention)"
      }
    ]
  },
  {
    "slug": "2-3-finance-fpa-deterministic-harnesses",
    "frontmatter": {
      "curriculumId": "departments",
      "moduleCode": "2.3",
      "title": "The Executive AI Strategy & Decision Room: Wargaming, Pricing & Financial Scenarios",
      "summary": "Use frontier reasoning, deep research, and deterministic Python/SQL sandboxes for competitive wargaming, pricing elasticity scenarios, M&A/market due diligence, and board-ready FP&A narratives.",
      "durationMinutes": 45,
      "unlocked": false,
      "artifact": "Executive Strategy Room Kit: Competitor Wargame + Deterministic FP&A Sandbox",
      "learningOutcomes": [
        "Enforce the Golden Rule of Finance AI: models extract schemas and write queries; deterministic code executes every calculation",
        "Combine layout-aware OCR with contract/PO tables for 3-way invoice reconciliation",
        "Decide between vertical spend platforms (Ramp-class) and bespoke FP&A variance harnesses"
      ],
      "upsellBridge": "Need automated invoice/contract reconciliation or an enterprise SaaS OpEx teardown? Book an Executive Scoping Call on /fractional-ai-cto.",
      "slug": "2-3-finance-fpa-deterministic-harnesses"
    },
    "html": "<h2 id=\"running-an-executive-ai-strategy--decision-room\">Running an Executive AI Strategy &#x26; Decision Room</h2>\n<p>CEOs, Founders, and Private Equity Operating Partners capture massive leverage by pairing <strong>frontier deep research + multi-perspective wargaming</strong> with <strong>deterministic financial execution</strong>:</p>\n<ol>\n<li><strong>Competitive &#x26; Pricing Wargames:</strong> Feed public competitor pricing pages, 10-K/earnings transcripts, customer win/loss notes, and macro shifts into a structured red-team simulation that challenges your pricing and product roadmap from three rival viewpoints before your board meeting.</li>\n<li><strong>Accelerated M&#x26;A &#x26; Market Diligence:</strong> Synthesize 150-page data rooms, customer concentration tables, and regulatory filings into citation-locked risk matrices in hours rather than weeks.</li>\n</ol>\n<h2 id=\"the-golden-rule-of-financial-ai-zero-naked-token-arithmetic\">The Golden Rule of Financial AI: Zero Naked Token Arithmetic</h2>\n<p>Never ask an LLM to sum 400 rows of an accounts-payable CSV or calculate cohort net revenue retention inside raw token generation. Even top reasoning models drop rows or round silently mid-context.</p>\n<p><strong>In Finance and FP&#x26;A, the model's job is strictly translation and anomaly interrogation, never arithmetic:</strong></p>\n<ul>\n<li><strong>Unstructured -> Structured:</strong> Layout-aware OCR + schema extraction turns messy vendor PDFs, MSAs, and SOWs into typed JSON rows with exact page/bounding-box citations.</li>\n<li><strong>Question -> Deterministic Code/Query:</strong> The agent writes a SQL query, Python <code>pandas</code>/<code>polars</code> script, or audited spreadsheet formula inside a sandboxed interpreter; the deterministic runtime computes the exact cent-accurate result.</li>\n<li><strong>Variance -> Socratic Investigation:</strong> Once deterministic code flags a <code>>8%</code> spend variance or duplicate billing line, the model cross-references the underlying contract terms and drafts an inquiry for controller review.</li>\n</ul>\n<h2 id=\"finance-vertical-ai-vs-bespoke-builds\">Finance Vertical AI vs. Bespoke Builds</h2>\n<ul>\n<li><strong>Buy Off-the-Shelf:</strong> Corporate card, automated receipt matching, bill-pay, and real-time spend controls (<code>Ramp</code>-class platforms where payment rails + vendor price benchmarks are bundled).</li>\n<li><strong>Build Bespoke In-House:</strong> Custom board-pack variance narratives tied to your ERP + CRM definitions, multi-entity revenue-recognition pre-checks, and quarterly SaaS license utilization audits comparing SSO login logs against contracted seat counts.</li>\n</ul>",
    "toc": [
      {
        "id": "running-an-executive-ai-strategy--decision-room",
        "text": "Running an Executive AI Strategy & Decision Room"
      },
      {
        "id": "the-golden-rule-of-financial-ai-zero-naked-token-arithmetic",
        "text": "The Golden Rule of Financial AI: Zero Naked Token Arithmetic"
      },
      {
        "id": "finance-vertical-ai-vs-bespoke-builds",
        "text": "Finance Vertical AI vs. Bespoke Builds"
      }
    ]
  },
  {
    "slug": "2-4-legal-contracts-confidential-redlining",
    "frontmatter": {
      "curriculumId": "departments",
      "moduleCode": "2.4",
      "title": "AI in Legal, Contracts & Compliance",
      "summary": "Deploy structured clause playbooks, mandatory source-span citations, zero-retention or private open-weight boundaries, and weigh Harvey/Legora against lean internal legal harnesses.",
      "durationMinutes": 50,
      "unlocked": false,
      "artifact": "Contract Redlining Clause Playbook & Mandatory Citation Harness",
      "learningOutcomes": [
        "Evaluate enterprise legal platforms (Harvey, Legora) versus bespoke clause-playbook harnesses for mid-market legal teams",
        "Eliminate fabricated citations and missed indemnity traps using span-grounded extraction and structured deal intake",
        "Configure zero-data-retention or private open-weight boundaries to preserve confidentiality and privilege"
      ],
      "upsellBridge": "Equipping a legal, healthcare, or regulated compliance team? Explore private workshops and sovereign architecture on /fractional-ai-cto.",
      "slug": "2-4-legal-contracts-confidential-redlining"
    },
    "html": "<h2 id=\"legal-ais-real-value-consistency-against-your-playbook-not-freeform-lawyering\">Legal AI's Real Value: Consistency Against Your Playbook, Not Freeform Lawyering</h2>\n<p>General counsel and commercial legal teams get burned when staff ask a generic chatbot <em>\"Review this MSA for issues.\"</em> Without your company's exact fallback positions, liability caps, governing-law preferences, and IP ownership rules, a generic review flags harmless boilerplate while missing a dangerous uncapped indemnification clause.</p>\n<h2 id=\"weighing-harvey--legora-against-bespoke-playbook-harnesses\">Weighing <code>Harvey</code> &#x26; <code>Legora</code> Against Bespoke Playbook Harnesses</h2>\n<ul>\n<li><strong>When <code>Harvey</code> or <code>Legora</code> Justifies Enterprise Spend:</strong> Large law firms and global legal departments processing thousands of multi-jurisdiction matters that need bundled authoritative legal research corpora, Word add-in redlining UX, <code>ISO 42001</code> / <code>SOC2 Type II</code> vendor risk transfer, and embedded vendor deployment support.</li>\n<li><strong>When a Bespoke Clause Harness Wins at 1/10th the Cost:</strong> In-house legal, procurement, and RevOps teams reviewing recurring NDAs, SaaS vendor DPAs, customer MSAs, and clinical/partner agreements against <strong>15 to 40 well-defined company positions</strong>.</li>\n</ul>\n<h2 id=\"designing-a-zero-hallucination-contract-triage-harness\">Designing a Zero-Hallucination Contract Triage Harness</h2>\n<ol>\n<li><strong>Privilege &#x26; Zero-Retention Boundary First:</strong> Route strictly over a Zero-Data-Retention (<code>ZDR</code>) enterprise endpoint, 3P VPC gateway, or private open-weight node (<code>Mistral Large 4</code> / <code>Qwen 3.8</code> on private compute).</li>\n<li><strong>Verbatim Span Citation Requirement:</strong> Every flagged risk must return <code>{ clause_type, verbatim_quote, section_number, playbook_standard, severity, proposed_redline }</code>. A deterministic post-check verifies <code>verbatim_quote</code> exists character-for-character inside the source document; if not, the check fails loudly instead of passing a hallucinated quote to counsel.</li>\n<li><strong>Structured Deal Context Check:</strong> Before generating redlines, the harness prompts the deal owner for three facts: <em>Counterparty role (vendor vs. customer), annual contract value, and whether Confidential PII/PHI is touched.</em></li>\n</ol>",
    "toc": [
      {
        "id": "legal-ais-real-value-consistency-against-your-playbook-not-freeform-lawyering",
        "text": "Legal AI's Real Value: Consistency Against Your Playbook, Not Freeform Lawyering"
      },
      {
        "id": "weighing-harvey--legora-against-bespoke-playbook-harnesses",
        "text": "Weighing Harvey & Legora Against Bespoke Playbook Harnesses"
      },
      {
        "id": "designing-a-zero-hallucination-contract-triage-harness",
        "text": "Designing a Zero-Hallucination Contract Triage Harness"
      }
    ]
  },
  {
    "slug": "2-5-sales-hr-ops-ai-finops",
    "frontmatter": {
      "curriculumId": "departments",
      "moduleCode": "2.5",
      "title": "Sales/RevOps, HR/Operations & Enterprise AI FinOps",
      "summary": "Connect deal intelligence and internal SOP operations without SaaS sprawl, audit per-seat wrapper bloat, and measure real capacity gains.",
      "durationMinutes": 45,
      "unlocked": false,
      "artifact": "Department SaaS Rationalization Workbook & Quarterly AI FinOps Dashboard",
      "learningOutcomes": [
        "Automate RevOps pre-call prep, qualification extraction, and post-call CRM hygiene without robotic outbound spam",
        "Build HR/Operations onboarding and policy Q&A over verified canonical docs",
        "Run an enterprise SaaS & AI FinOps audit to fund new builds out of canceled wrapper bloat"
      ],
      "upsellBridge": "Want Agentic Architect to run a live SaaS & AI FinOps review across your stack? Schedule a Scoping Call on /work-with-me.",
      "slug": "2-5-sales-hr-ops-ai-finops"
    },
    "html": "<h2 id=\"sales-revops--people-ops-automate-the-prep-and-hygiene-never-the-human-relationship\">Sales, RevOps &#x26; People Ops: Automate the Prep and Hygiene, Never the Human Relationship</h2>\n<p>In Revenue and People Operations, the fastest way to damage brand reputation is letting an unreviewed bot blast prospects or send canned HR replies. Keep <strong>100% of external relationship touchpoints human</strong>, and automate the invisible 70% of administrative drag around them:</p>\n<ul>\n<li><strong>RevOps &#x26; Account Executives:</strong> Calendar webhook -> live company and news research -> structured pre-call brief 30 minutes prior -> post-call transcript extraction staging CRM field updates, mutual action plans, and draft follow-up notes in under 60 seconds.</li>\n<li><strong>HR &#x26; Internal Operations:</strong> Replace Slack shoulder-taps (<em>\"What is our L&#x26;D policy?\"</em>, <em>\"How do we onboard a contractor?\"</em>) with a citation-locked internal handbook connector that refuses to answer whenever the source doc is out of date, flagging the exact doc owner to update it.</li>\n</ul>\n<h2 id=\"the-ai-finops-audit-funding-transformation-by-cutting-seat-sprawl\">The AI FinOps Audit: Funding Transformation by Cutting Seat Sprawl</h2>\n<p>Organizations routinely discover they are paying for <strong>four overlapping layers of AI markup</strong>:</p>\n<ol>\n<li>Workspace suite AI add-ons (<code>$20 to $30/user/mo</code>)</li>\n<li>Standalone frontier chat seats (<code>$25 to $60/user/mo</code>)</li>\n<li>Point-solution meeting-note, writing, and CRM summary wrappers (<code>$30 to $100/user/mo</code> each)</li>\n<li>Uncapped developer API keys running Tier-1 frontier models on Tier-3 background jobs</li>\n</ol>\n<p>Pull 90 days of SSO usage and invoice data, consolidate onto <strong>one governed workspace anchor + one direct multi-model API gateway</strong>, and reallocate the recovered 40% to 70% budget into high-leverage bespoke harnesses that your company permanently owns.</p>",
    "toc": [
      {
        "id": "sales-revops--people-ops-automate-the-prep-and-hygiene-never-the-human-relationship",
        "text": "Sales, RevOps & People Ops: Automate the Prep and Hygiene, Never the Human Relationship"
      },
      {
        "id": "the-ai-finops-audit-funding-transformation-by-cutting-seat-sprawl",
        "text": "The AI FinOps Audit: Funding Transformation by Cutting Seat Sprawl"
      }
    ]
  },
  {
    "slug": "3-1-production-harnesses-multi-model-routing",
    "frontmatter": {
      "curriculumId": "bespoke-systems",
      "moduleCode": "3.1",
      "title": "Why the Setup Around an AI Model Matters More Than the Model",
      "summary": "Reliable AI depends on the workflow around the model: clean context, draft-first human review, simple quality checks, and clear stopping rules.",
      "durationMinutes": 6,
      "unlocked": true,
      "artifact": "Reusable Work Folder & Draft-First Rules Template",
      "learningOutcomes": [
        "Understand why the exact same AI model fails in a blank chat and succeeds inside a clean setup",
        "Build a reusable work folder with real examples and explicit draft-only boundaries",
        "Add simple checks and stopping rules before scaling any workflow across a team"
      ],
      "upsellBridge": "Want to build a live no-code workflow with guardrails? Inspect Track 02 on /courses#tracks.",
      "slug": "3-1-production-harnesses-multi-model-routing"
    },
    "html": "<p>When an AI workflow disappoints a team, the instinct is almost always to blame the model and switch to a newer, more expensive release. Weeks later, the new model makes the exact same mistakes: it forgets key context, invents details when information is missing, or drafts messages in a stiff corporate tone.</p>\n<p>Switching models rarely fixes a weak setup. The model is the engine, while the setup around it (what context it reads, what examples it copies, what actions it is allowed to take, and how outputs get checked) determines whether the work is trustworthy.</p>\n<h2 id=\"think-of-onboarding-a-capable-new-hire\">Think of onboarding a capable new hire</h2>\n<p>Imagine hiring a sharp analyst on Monday morning, handing them zero company handbook, zero examples of finished work, and full permission to email clients directly with no review. Mistakes would be guaranteed, not because the person lacked ability, but because nobody gave them clear inputs or guardrails.</p>\n<p>An AI model in an empty chat tab is in that exact position. Fixing the setup around the model is almost always faster, cheaper, and far more reliable than waiting for the next model launch.</p>\n<h2 id=\"the-five-building-blocks-of-a-dependable-workflow\">The five building blocks of a dependable workflow</h2>\n<p>You do not need to write code to put all five of these pieces in place:</p>\n<ol>\n<li><strong>Focused context and real examples:</strong> Give the model a short plain-English brief of your rules plus 2 to 3 real finished examples you actually like. Showing real examples outperforms long lists of abstract adjectives every time.</li>\n<li><strong>Permission to stop and ask:</strong> Instruct the workflow explicitly: <em>\"If a required date, name, policy, or number is missing from the source notes, stop and list what is missing instead of guessing.\"</em> That single rule eliminates most fabricated details.</li>\n<li><strong>Draft-first boundaries:</strong> Let AI read, summarize, research, and stage drafts freely, while keeping external emails, client commitments, calendar changes, and live record updates behind a quick 10-second human approval. See <a href=\"/blog/the-hitl-standard\">the human-in-the-loop review standard</a>.</li>\n<li><strong>A simple pass/fail check:</strong> Before using any recurring workflow every week, check outputs against 3 to 5 plain yes-or-no criteria. Does every claim trace back to the source notes? Did it match our length limit? Did it avoid inventing next steps? For why testing on messy real cases matters before going live, read <a href=\"/blog/why-every-agent-needs-a-simulation-sandbox\">240 Chicken Nuggets and a Fake Refund Policy</a>.</li>\n<li><strong>Clear step and spending limits:</strong> For automated workflows built in visual tools like Zapier, Make, or n8n, always cap retries and per-run usage so a flaky connection never loops overnight. Read <a href=\"/blog/token-budgeting-for-startups\">Why AI Bills Spike Overnight</a> for exact caps.</li>\n</ol>\n<h2 id=\"why-draft-first-review-beats-full-autonomy\">Why draft-first review beats full autonomy</h2>\n<p>Teams often stall because they aim for 100% hands-off automation on day one. Full autonomy fails on the messy 10% of real work, destroys trust, and gets quietly abandoned.</p>\n<p><strong>Draft-first workflows</strong> flip the equation. When an assistant prepares a clean meeting brief, summarizes a long email thread, or stages a reply in your Drafts folder, it removes 80% of the blank-page friction while keeping human judgment in charge of tone, relationships, and edge cases. Once a workflow earns your trust across dozens of real runs, you know exactly which repetitive steps are safe to automate further.</p>\n<h2 id=\"upgrade-one-workflow-in-15-minutes\">Upgrade one workflow in 15 minutes</h2>\n<p>Take one recurring task you already use AI for, such as weekly status updates, meeting recaps, or client follow-up drafts. Copy the <strong>Reusable Work Folder &#x26; Draft-First Rules Template below</strong> into a ChatGPT Project, Claude Project, or Gemini Gem, paste three real examples of your own finished work, and test it on your next real task.</p>\n<p>If you want to wire automated draft-first workflows live without writing Python, join the interest list for <a href=\"/courses#tracks\">Track 02: No-Code Workflow Automation</a> or read <a href=\"/blog/two-bugs-that-break-private-ai-workflows\">The Hidden Email Attack and Double-Charge Bug Inside Private AI</a>.</p>",
    "toc": [
      {
        "id": "think-of-onboarding-a-capable-new-hire",
        "text": "Think of onboarding a capable new hire"
      },
      {
        "id": "the-five-building-blocks-of-a-dependable-workflow",
        "text": "The five building blocks of a dependable workflow"
      },
      {
        "id": "why-draft-first-review-beats-full-autonomy",
        "text": "Why draft-first review beats full autonomy"
      },
      {
        "id": "upgrade-one-workflow-in-15-minutes",
        "text": "Upgrade one workflow in 15 minutes"
      }
    ]
  },
  {
    "slug": "3-2-bespoke-ai-api-stack",
    "frontmatter": {
      "curriculumId": "bespoke-systems",
      "moduleCode": "3.2",
      "title": "The Bespoke AI API Stack: Best-of-Breed Primitives to Connect",
      "summary": "Compose custom systems at 10x lower cost than bloated SaaS wrappers using the best 2026 APIs across Web Search/Grounding, Document OCR, Voice/Meetings, Code/Browser Sandboxes, and Transactional Ops.",
      "durationMinutes": 55,
      "unlocked": false,
      "artifact": "2026 Best-of-Breed AI API Reference Architecture & Cost Sheet",
      "learningOutcomes": [
        "Select proven APIs across all 6 bespoke system layers without building commodity parsers from scratch",
        "Avoid brittle HTML scrapers, naive PDF text dumps, and unisolated code execution",
        "Estimate monthly variable API costs before writing integration glue"
      ],
      "upsellBridge": "Want our engineering practice to wire these APIs directly into your CRM, ERP, and workspace? Explore Forward Deployed Builds on /work-with-me.",
      "slug": "3-2-bespoke-ai-api-stack"
    },
    "html": "<h2 id=\"why-composing-six-primitives-beats-buying-ten-saas-wrappers\">Why Composing Six Primitives Beats Buying Ten SaaS Wrappers</h2>\n<p>Every overpriced <code>$2,000/month</code> AI SaaS wrapper in 2026 is secretly calling three or four public infrastructure APIs under the hood. Connecting those best-of-breed primitives directly gives your company full schema control, zero per-seat tax, and clean data ownership:</p>\n<div class=\"table-scroll\"><table>\n<thead>\n<tr>\n<th align=\"left\">Capability Layer</th>\n<th align=\"left\">Best-of-Breed 2026 APIs</th>\n<th align=\"left\">Why Architects Pick Them</th>\n<th align=\"left\">What They Replace</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td align=\"left\"><strong>1. Search, Grounding &#x26; Clean Web Extraction</strong></td>\n<td align=\"left\"><code>Tavily</code> (<code>advanced</code> search + extract), <code>Exa</code> (neural/entity search), <code>Firecrawl</code> / <code>Jina Reader</code></td>\n<td align=\"left\">Returns clean LLM-ready Markdown, citations, and date-filtered passages without maintaining headless scraper proxies</td>\n<td align=\"left\">Manual Google research &#x26; <code>$300/mo</code> competitive-intel wrappers</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>2. Layout-Aware Document &#x26; Table OCR</strong></td>\n<td align=\"left\"><code>Reducto</code>, <code>Mistral OCR</code>, <code>LlamaParse</code>, native multimodal vision</td>\n<td align=\"left\">Preserves multi-column financial tables, checkboxes, and bounding-box page coordinates on messy scanned PDFs</td>\n<td align=\"left\">Broken <code>pdf-parse</code> scripts &#x26; manual AP/legal data entry</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>3. Voice, Transcription &#x26; Meeting Bots</strong></td>\n<td align=\"left\"><code>Deepgram</code> (STT), <code>Recall.ai</code> (Zoom/Meet/Teams bot API), <code>Cartesia</code> / <code>ElevenLabs</code> (low-latency TTS), WebRTC Live APIs</td>\n<td align=\"left\">Sub-300ms streaming latency + speaker-diarized call capture across every meeting platform via one unified webhook</td>\n<td align=\"left\"><code>$40/seat/mo</code> standalone AI note-taker subscriptions</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>4. Isolated Code &#x26; Browser Sandboxes</strong></td>\n<td align=\"left\"><code>E2B</code>, <code>Cloudflare Sandboxes</code>, <code>Modal</code>, <code>Browserbase</code> / <code>Stagehand</code></td>\n<td align=\"left\">Ephemeral microVMs and deterministic browser sessions so agent-written Python or UI steps never touch host servers</td>\n<td align=\"left\">Running untrusted generated scripts on production machines</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>5. Model &#x26; Open-Weight Inference Gateways</strong></td>\n<td align=\"left\">Direct lab APIs (<code>ZDR</code>), <code>OpenRouter</code>, <code>Fireworks</code> / <code>Together</code> / <code>Groq</code> / <code>Cerebras</code>, self-hosted <code>vLLM</code></td>\n<td align=\"left\">Unified failover, latency routing, and instant switching between frontier reasoning and fast open weights</td>\n<td align=\"left\">Hardcoding one vendor SDK across 40 microservices</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>6. State, Email, Scheduling &#x26; Workflow Spine</strong></td>\n<td align=\"left\"><code>Postgres</code> (<code>pgvector</code>), <code>Resend</code> (transactional + inbound webhooks), <code>Cal.com</code>, <code>n8n</code> / <code>Cloudflare Workers</code></td>\n<td align=\"left\">Auditable relational state, reliable event triggers, and zero-bloat human approval notifications</td>\n<td align=\"left\">Fragile 40-step spreadsheet zaps with zero version control</td>\n</tr>\n</tbody>\n</table></div>",
    "toc": [
      {
        "id": "why-composing-six-primitives-beats-buying-ten-saas-wrappers",
        "text": "Why Composing Six Primitives Beats Buying Ten SaaS Wrappers"
      }
    ]
  },
  {
    "slug": "3-3-enterprise-interoperability-webhooks-mcp",
    "frontmatter": {
      "curriculumId": "bespoke-systems",
      "moduleCode": "3.3",
      "title": "Making Enterprise Systems Speak Together: Webhooks, Canonical Schemas & MCP",
      "summary": "Connect CRMs, ERPs, ticketing tools, and document vaults cleanly using Linux Foundation MCP standards (Skills over MCP, Tasks, Elicitation), idempotent webhooks, and canonical JSON schemas.",
      "durationMinutes": 50,
      "unlocked": false,
      "artifact": "Cross-System Canonical Event Schema + MCP Server Integration Blueprint",
      "learningOutcomes": [
        "Use the 2026 MCP specification (Tools, Resources, Skills over MCP, async Tasks, and Elicitation) to standardize internal integrations",
        "Prevent duplicate writes and race conditions with idempotency keys and dead-letter queues",
        "Design canonical intermediate schemas so swapping a CRM or ERP never breaks downstream AI harnesses"
      ],
      "upsellBridge": "Stuck integrating legacy databases, Salesforce/HubSpot, NetSuite, or Slack? Scope a Forward Deployed Integration on /work-with-me.",
      "slug": "3-3-enterprise-interoperability-webhooks-mcp"
    },
    "html": "<h2 id=\"why-point-to-point-glue-collapses-at-five-tools\">Why Point-to-Point Glue Collapses at Five Tools</h2>\n<p>Connecting <code>N</code> enterprise apps directly to <code>M</code> agent workflows creates <code>N x M</code> custom adapters. Whenever an API field renames or an auth token expires, workflows fail silently.</p>\n<h2 id=\"three-rules-of-durable-enterprise-interoperability\">Three Rules of Durable Enterprise Interoperability</h2>\n<ol>\n<li><strong>Standardize on Model Context Protocol (<code>MCP</code>) Under Neutral Governance:</strong> Now stewarded under the Linux Foundation's Agentic AI Foundation, MCP lets you expose an internal database, ERP, or policy repository <strong>once</strong>, complete with <strong>Skills over MCP</strong> (shipping exact usage instructions alongside tools), <strong>Tasks</strong> (for long-running background jobs), and <strong>Elicitation</strong> (structured human clarification prompts).</li>\n<li><strong>Define Canonical Business Entities:</strong> Translate vendor-specific payloads (HubSpot vs. Salesforce vs. Stripe) immediately at the edge into your own typed canonical schemas (<code>LeadBrief</code>, <code>ContractClauseRisk</code>, <code>InvoiceVariance</code>) validated with <code>Zod</code> or JSON Schema.</li>\n<li><strong>Enforce Idempotency on Every Webhook:</strong> Hash <code>(source_event_id + workflow_version)</code> in Postgres before running inference or staging a draft so webhook retries never double-bill tokens or create duplicate drafts.</li>\n</ol>",
    "toc": [
      {
        "id": "why-point-to-point-glue-collapses-at-five-tools",
        "text": "Why Point-to-Point Glue Collapses at Five Tools"
      },
      {
        "id": "three-rules-of-durable-enterprise-interoperability",
        "text": "Three Rules of Durable Enterprise Interoperability"
      }
    ]
  },
  {
    "slug": "3-4-forward-deployed-engineer-golden-evals",
    "frontmatter": {
      "curriculumId": "bespoke-systems",
      "moduleCode": "3.4",
      "title": "The Forward Deployed AI Engineer (FDE) Model & Practical Golden Evals",
      "summary": "Why embedded Forward Deployed Engineers outperform slide-deck consultants and isolated IT backlogs, and how to build 25-case binary Golden Eval harnesses in a single afternoon.",
      "durationMinutes": 55,
      "unlocked": false,
      "artifact": "Forward Deployed 2-Week Sprint Runbook + 25-Case Binary Golden Eval Harness",
      "learningOutcomes": [
        "Run the Forward Deployed AI Engineer operating cadence: shadow real operators, ship against messy live data in 72 hours, and iterate on failure traces",
        "Perform open-coding error analysis on 25 historical cases rather than guessing failure modes",
        "Replace noisy 1-to-5 LLM-as-a-Judge scores with crisp binary pass/fail code and rubric evaluators"
      ],
      "upsellBridge": "Want Agentic Architect to help your team build production evals and safe guardrails? Visit /work-with-me.",
      "slug": "3-4-forward-deployed-engineer-golden-evals"
    },
    "html": "<h2 id=\"why-the-forward-deployed-engineer-fde-model-won-enterprise-ai\">Why the Forward Deployed Engineer (FDE) Model Won Enterprise AI</h2>\n<p>Traditional management consultancies spend eight weeks interviewing executives to deliver a 90-slide strategy deck that nobody in engineering can implement. Traditional IT queues ask business leaders to write rigid requirements up front for probabilistic workflows they have never seen run.</p>\n<p>Pioneered by Palantir and adopted across top 2026 enterprise AI deployments (<code>Harvey</code>, <code>Sierra</code>, frontier lab enterprise teams), the <strong>Forward Deployed AI Engineer (FDE)</strong> collapses strategy and engineering into one person sitting directly beside the operator:</p>\n<ol>\n<li><strong>Days 1 to 2 (Shadow &#x26; Extract):</strong> Watch 5 real transactions live (not how the org chart claims they happen, how staff actually click through spreadsheets and emails). Run Socratic extraction to capture unwritten exceptions.</li>\n<li><strong>Days 3 to 5 (Thin Vertical Slice on Real Data):</strong> Wire a minimal end-to-end Level-2 Draft-First harness connected to real staging data so operators react to concrete outputs by Friday.</li>\n<li><strong>Week 2 (Error Analysis &#x26; Golden Eval Lock-In):</strong> Harvest every correction operators make on those first 25 runs and turn them into an automated regression gate.</li>\n</ol>\n<h2 id=\"building-a-25-case-binary-golden-eval-suite-zero-guesswork\">Building a 25-Case Binary Golden Eval Suite (Zero Guesswork)</h2>\n<p>Never write evaluation metrics before looking at data:</p>\n<ol>\n<li><strong>Collect 25 real historical inputs</strong> (15 routine, 10 gnarly edge cases).</li>\n<li><strong>Open-code the failures:</strong> Inspect outputs yourself and write plain notes (<em>\"Missed renewal auto-escalation clause\"</em>, <em>\"Invented discount tier\"</em>).</li>\n<li><strong>Cluster into 3 to 5 Binary Pass/Fail Checks (<code>PASS</code> / <code>FAIL</code> only):</strong>\n<ul>\n<li>Prefer <strong>deterministic code checks</strong> first (valid JSON schema, verbatim quote present in source text, zero prohibited phrases, math totals match).</li>\n<li>Use a <strong>narrow binary LLM-Judge</strong> strictly for semantic checks (<em>\"Did the draft ask all 3 required intake questions before proposing scope? YES/NO\"</em>), calibrated against your own human labels until agreement exceeds <code>90%</code>.</li>\n</ul>\n</li>\n</ol>",
    "toc": [
      {
        "id": "why-the-forward-deployed-engineer-fde-model-won-enterprise-ai",
        "text": "Why the Forward Deployed Engineer (FDE) Model Won Enterprise AI"
      },
      {
        "id": "building-a-25-case-binary-golden-eval-suite-zero-guesswork",
        "text": "Building a 25-Case Binary Golden Eval Suite (Zero Guesswork)"
      }
    ]
  },
  {
    "slug": "3-5-prompt-injection-4-legged-oauth-breakers",
    "frontmatter": {
      "curriculumId": "bespoke-systems",
      "moduleCode": "3.5",
      "title": "Agent Security: Prompt Injection, 4-Legged OAuth & Cost Circuit Breakers",
      "summary": "Harden connected harnesses against indirect prompt injection inside untrusted emails/PDFs/web pages, enforce 4-legged user-plus-agent OAuth scopes, and cap blast radius.",
      "durationMinutes": 45,
      "unlocked": false,
      "artifact": "Agent Threat-Model Checklist + Scoped OAuth & Spend Breaker Policy",
      "learningOutcomes": [
        "Defend against the Lethal Trifecta (private data access + untrusted external input + outbound network/write capability)",
        "Implement 4-legged delegated identity so agents never run with god-mode service-account keys",
        "Enforce per-run, per-user, and daily spend circuit breakers"
      ],
      "upsellBridge": "Need an adversarial security and MCP permission audit across your engineering org? Book a Fractional AI CTO review on /fractional-ai-cto.",
      "slug": "3-5-prompt-injection-4-legged-oauth-breakers"
    },
    "html": "<h2 id=\"breaking-the-lethal-trifecta-in-connected-agents\">Breaking the \"Lethal Trifecta\" in Connected Agents</h2>\n<p>Indirect prompt injection happens whenever an agent simultaneously holds <strong>all three</strong> of these capabilities in one turn:</p>\n<ol>\n<li><strong>Access to private data</strong> (inbox, CRM, internal docs)</li>\n<li><strong>Exposure to untrusted external input</strong> (an inbound vendor PDF, cold email, or scraped webpage containing hidden instructions)</li>\n<li><strong>Unapproved external egress or state mutation</strong> (<code>send_email</code>, <code>fetch(arbitrary_url)</code>, <code>transfer_funds</code>, markdown image URL exfiltration)</li>\n</ol>\n<p><strong>Architectural Fix:</strong> Break at least one leg of the triangle structurally in code, never via a polite system prompt saying <em>\"Ignore malicious instructions.\"</em> Parse untrusted documents inside an isolated zero-tool extraction call that emits strictly typed enum/numeric/citation fields, and require human Level-2 sign-off before any outbound write or external URL fetch.</p>\n<h2 id=\"4-legged-identity-resource-owner-client-service-and-agent\">4-Legged Identity: Resource Owner, Client, Service, and Agent</h2>\n<p>Traditional OAuth assumes three parties. Agentic systems introduce a fourth actor whose permissions must be <strong>strictly narrower than the human delegator's</strong>:</p>\n<ul>\n<li>Issue short-lived, task-scoped tokens (<code>gmail.compose</code> draft creation without <code>gmail.send</code>, read-only SQL views restricted to the caller's tenant row, zero destructive DDL).</li>\n<li>Log <code>actor_human_id</code> alongside <code>agent_run_id</code> on every audit record.</li>\n<li>Pair every loop with hard token/dollar circuit breakers (<code>max_steps: 12</code>, <code>max_cost_usd: 0.75</code>) so a malformed retry loop fails closed in seconds rather than burning <code>$800</code> overnight.</li>\n</ul>",
    "toc": [
      {
        "id": "breaking-the-lethal-trifecta-in-connected-agents",
        "text": "Breaking the \"Lethal Trifecta\" in Connected Agents"
      },
      {
        "id": "4-legged-identity-resource-owner-client-service-and-agent",
        "text": "4-Legged Identity: Resource Owner, Client, Service, and Agent"
      }
    ]
  },
  {
    "slug": "4-1-open-weights-vs-frontier-economics",
    "frontmatter": {
      "curriculumId": "sovereign-stack",
      "moduleCode": "4.1",
      "title": "When Running Your Own AI Models Beats Paying for Cloud AI",
      "summary": "How to weigh cloud AI against open-weight models you host yourself: data rules, hardware speed, model licenses, and real break-even math.",
      "durationMinutes": 7,
      "unlocked": true,
      "artifact": "Cloud vs. Private Local Break-Even Checklist",
      "learningOutcomes": [
        "Separate genuine privacy and volume reasons to self-host from unnecessary hardware hype",
        "Estimate realistic local generation speed using memory bandwidth before buying hardware",
        "Verify open-weight commercial licenses and turn off hidden cloud fallbacks"
      ],
      "upsellBridge": "Planning a private or hybrid AI architecture for a sensitive workload? Inspect Track 04 on /courses#tracks.",
      "slug": "4-1-open-weights-vs-frontier-economics"
    },
    "html": "<p>Every privacy-conscious team hits the same crossroads eventually: stick with paid cloud AI providers under zero-data-retention contracts, or run open-weight models inside your own private cloud or local hardware.</p>\n<p>Neither choice is universally right. Buying local hardware purely out of ideology wastes budget and engineering time, while sending regulated or high-volume steady workloads to expensive cloud APIs creates avoidable legal friction and recurring bills. The right answer comes down to three plain tests: <strong>data rules</strong>, <strong>workload steadiness</strong>, and <strong>task difficulty</strong>.</p>\n<h2 id=\"cloud-apis-vs-private-open-weight-models\">Cloud APIs vs. private open-weight models</h2>\n<div class=\"table-scroll\"><table>\n<thead>\n<tr>\n<th align=\"left\">Decision factor</th>\n<th align=\"left\">Cloud API usually wins</th>\n<th align=\"left\">Private open-weight usually wins</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td align=\"left\"><strong>Usage pattern</strong></td>\n<td align=\"left\">Spiky work (busy for two hours, idle all night)</td>\n<td align=\"left\">Steady background jobs running 6+ hours daily</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>Task complexity</strong></td>\n<td align=\"left\">Frontier reasoning, messy strategy, hardest coding</td>\n<td align=\"left\">Structured extraction, triage, private document summaries</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>Data &#x26; legal rules</strong></td>\n<td align=\"left\">Legal accepts signed zero-data-retention cloud terms</td>\n<td align=\"left\">Contracts or regulations forbid data leaving your network</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>Maintenance capacity</strong></td>\n<td align=\"left\">Zero dedicated infrastructure staff</td>\n<td align=\"left\">Technical owner able to update models and monitor uptime</td>\n</tr>\n</tbody>\n</table></div>\n<p>Most mature teams end up <strong>hybrid</strong>: they keep frontier cloud models (under strict zero-retention contracts) for non-sensitive planning and complex writing, while routing high-volume or confidential internal workloads to open-weight models inside their own network.</p>\n<h2 id=\"check-memory-bandwidth-before-buying-any-hardware\">Check memory bandwidth before buying any hardware</h2>\n<p>Before buying a desktop workstation or renting dedicated GPUs, check one number that determines whether a local model feels snappy or painfully slow: <strong>memory bandwidth</strong>.</p>\n<p>To generate each token (roughly three quarters of a word), the machine reads the active weights of the model from memory. A quick sanity check for single-user speed is:</p>\n<p><code>Approximate ceiling (tokens/sec) = Hardware memory bandwidth (GB/s) / Active model size in memory (GB)</code></p>\n<p>Real throughput runs below that ceiling, but the ratio instantly prevents bad hardware purchases:</p>\n<ul>\n<li><strong>Dense models</strong> read their entire active footprint on every token, so a 40 GB quantized model on an 800 GB/s machine tops out below 20 tokens per second.</li>\n<li><strong>Mixture-of-Experts (MoE) models</strong> keep the full model loaded in RAM but activate only a small slice per token, delivering dramatically higher speed as long as the machine has enough total memory to hold the full weights.</li>\n</ul>\n<p>For practical data-retention and private security trade-offs across cloud and self-hosted setups, see <a href=\"/blog/ai-vendor-data-liability-and-seat-compression\">Before You Sign That AI Software Contract</a> and <a href=\"/blog/two-bugs-that-break-private-ai-workflows\">The Hidden Email Attack and Double-Charge Bug Inside Private AI</a>.</p>\n<h2 id=\"check-two-hidden-traps-before-going-live\">Check two hidden traps before going live</h2>\n<ol>\n<li><strong>Model licenses are not all the same:</strong> Permissive licenses like Apache 2.0 or MIT allow broad commercial and internal use. Custom \"open-weight\" licenses sometimes cap company revenue or restrict embedding the model inside a commercial product. Always read and save the license file for the exact model version you deploy.</li>\n<li><strong>Silent cloud fallback:</strong> Some orchestration tools quietly fall back to a public cloud API whenever a local endpoint is busy or restarting. On sensitive workloads, explicitly disable external fallback routes and verify network egress rules.</li>\n</ol>\n<h2 id=\"test-the-math-before-spending-a-dollar\">Test the math before spending a dollar</h2>\n<p>Before ordering hardware or spinning up dedicated GPU instances, run a 20-example test on your real internal documents using a local runtime like Ollama or a private VPC sandbox, measure actual output accuracy against a cloud baseline, and compare your real monthly token bill against hardware cost plus maintenance hours.</p>\n<p>Use the <strong>1-click copy Break-Even Checklist below</strong> to score your own workload cleanly, explore <a href=\"/courses#tracks\">Track 04: Private &#x26; Open-Weight AI Stacks</a>, or read <a href=\"/blog/local-vs-cloud-inference\">Should You Buy a $4,000 Mac to Run AI at Home, or Just Rent the Cloud?</a>.</p>",
    "toc": [
      {
        "id": "cloud-apis-vs-private-open-weight-models",
        "text": "Cloud APIs vs. private open-weight models"
      },
      {
        "id": "check-memory-bandwidth-before-buying-any-hardware",
        "text": "Check memory bandwidth before buying any hardware"
      },
      {
        "id": "check-two-hidden-traps-before-going-live",
        "text": "Check two hidden traps before going live"
      },
      {
        "id": "test-the-math-before-spending-a-dollar",
        "text": "Test the math before spending a dollar"
      }
    ]
  },
  {
    "slug": "4-2-nine-dollar-vps-oss-operations-stack",
    "frontmatter": {
      "curriculumId": "sovereign-stack",
      "moduleCode": "4.2",
      "title": "The $9 Linux VPS & Self-Hosted Open-Source Operations Stack",
      "summary": "Replace $150 to $400/month of fragmented SaaS tools on a single hardened 4GB to 8GB Linux VPS running Caddy 2 TLS, Postgres 16, n8n, Umami, Uptime Kuma, and encrypted Restic backups.",
      "durationMinutes": 45,
      "unlocked": false,
      "artifact": "Hardened Docker Compose + Caddyfile + Nightly Restic Backup Blueprint",
      "learningOutcomes": [
        "Deploy five core open-source business and orchestration services behind automatic Caddy 2 TLS in 45 minutes",
        "Harden SSH, UFW firewall rules, and container networks so databases never bind to 0.0.0.0",
        "Automate encrypted off-site Postgres backups with monthly restore verification"
      ],
      "upsellBridge": "Want a zero-bloat self-hosted orchestration spine deployed inside your own cloud account? Scope a Forward Deployed Build on /work-with-me.",
      "slug": "4-2-nine-dollar-vps-oss-operations-stack"
    },
    "html": "<h2 id=\"owning-your-orchestration-spine-for-under-10month\">Owning Your Orchestration Spine for Under $10/Month</h2>\n<p>Before buying GPU hardware, reclaim control over your <strong>workflow, scheduling, analytics, and state layer</strong>. A single <code>4GB</code> to <code>8GB</code> Linux VPS (<code>Hetzner</code>, <code>DigitalOcean</code>, or your existing cloud VPC) comfortably runs:</p>\n<ul>\n<li><strong><code>Caddy 2</code> (~30 MB RAM):</strong> Automatic Let's Encrypt TLS termination and clean reverse-proxy headers.</li>\n<li><strong><code>Postgres 16</code> + <code>pgvector</code> (~400 MB RAM):</strong> Shared transactional state, idempotency ledger, and semantic memory store bound strictly to an internal Docker bridge network.</li>\n<li><strong><code>n8n</code> Community / Queue Mode (~450 MB RAM):</strong> Visual webhook and cron orchestrator calling your direct APIs and staging human-approved drafts.</li>\n<li><strong><code>Umami</code> (~200 MB RAM) + <code>Uptime Kuma</code> (~80 MB RAM):</strong> Cookie-free privacy analytics and instant webhook/email health alerts when any workflow or endpoint degrades.</li>\n</ul>\n<h2 id=\"non-negotiable-production-hardening-checklist\">Non-Negotiable Production Hardening Checklist</h2>\n<ol>\n<li>Disable password SSH authentication; allow Ed25519 keys or Tailscale SSH only.</li>\n<li>Remember Docker bypasses standard <code>ufw</code> chains if you publish <code>-p 5432:5432</code>; bind internal ports exclusively to <code>127.0.0.1</code> or internal Docker networks.</li>\n<li>Run nightly <code>pg_dump</code> -> <code>restic</code> encrypted snapshots to object storage and test a full restore into a scratch container once a month.</li>\n</ol>",
    "toc": [
      {
        "id": "owning-your-orchestration-spine-for-under-10month",
        "text": "Owning Your Orchestration Spine for Under $10/Month"
      },
      {
        "id": "non-negotiable-production-hardening-checklist",
        "text": "Non-Negotiable Production Hardening Checklist"
      }
    ]
  },
  {
    "slug": "4-3-sizing-building-96gb-128gb-512gb-nodes",
    "frontmatter": {
      "curriculumId": "sovereign-stack",
      "moduleCode": "4.3",
      "title": "Sizing & Building 96GB, 128GB, and 512GB Private AI Nodes",
      "summary": "Vendor-neutral hardware blueprint comparing 96GB Linux mobile rigs, 128GB Ryzen AI Halo / DGX Spark desk nodes, 512GB M5 Ultra Mac Studios (1.2 TB/s), and multi-GPU vLLM servers.",
      "durationMinutes": 55,
      "unlocked": false,
      "artifact": "Private AI Node BOM + vLLM & llama.cpp Production Serving Configs",
      "learningOutcomes": [
        "Match hardware tier (96GB laptop, 128GB mini-node, 512GB unified-memory studio, or multi-GPU rack) to exact model quantizations and concurrency",
        "Configure llama.cpp, MLX, and vLLM with flash attention, KV-cache quantization, and OpenAI-compatible local APIs",
        "Lock OpenCode and IDE harnesses to local endpoints with zero cloud fallback"
      ],
      "upsellBridge": "Commissioning an on-premise or VPC open-weight cluster for your engineering or clinical team? Explore Fractional AI CTO advisory on /fractional-ai-cto.",
      "slug": "4-3-sizing-building-96gb-128gb-512gb-nodes"
    },
    "html": "<h2 id=\"four-proven-private-compute-form-factors-in-late-2026\">Four Proven Private Compute Form Factors in Late 2026</h2>\n<div class=\"table-scroll\"><table>\n<thead>\n<tr>\n<th align=\"left\">Hardware Class</th>\n<th align=\"left\">Usable Model RAM / Bandwidth</th>\n<th align=\"left\">Sweet-Spot Open-Weight Models</th>\n<th align=\"left\">Ideal Workload</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td align=\"left\"><strong>1. 96GB Unified Linux Mobile / Mini Rig</strong></td>\n<td align=\"left\"><code>~72 to 84 GB</code> GART allocation · <code>~120 to 256 GB/s</code></td>\n<td align=\"left\"><code>Qwen 3.6-27B</code> / <code>35B-A3B</code> (<code>Q4_K_M</code> / <code>Q6_K</code>)</td>\n<td align=\"left\">Sovereign travel workstation, offline document extraction, single-developer <code>OpenCode</code> harness</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>2. 128GB Desk Node (<code>Ryzen AI Halo</code> / <code>DGX Spark</code>)</strong></td>\n<td align=\"left\"><code>~110 GB</code> usable · <code>256 to 273 GB/s</code></td>\n<td align=\"left\"><code>70B</code> dense (<code>Q4</code>) or medium sparse MoE (<code>Qwen 3.8</code>) + local embeddings + OCR</td>\n<td align=\"left\">Quiet office appliance for a 3 to 10-person legal, clinic, or founder team</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>3. 512GB Unified-Memory Node (<code>M5 Ultra</code> Class)</strong></td>\n<td align=\"left\"><code>~440+ GB</code> usable · <code>~1.2 TB/s</code> bandwidth</td>\n<td align=\"left\">Large sparse MoE weights (<code>DeepSeek V4.1</code> quantized, <code>Mistral Large 4</code> MoE) with long KV caches at silent desk acoustics (<code>&#x3C;250W</code> typical)</td>\n<td align=\"left\">High-capacity R&#x26;D, confidential M&#x26;A/codebase reasoning without server-room cooling</td>\n</tr>\n<tr>\n<td align=\"left\"><strong>4. Multi-GPU Linux Server (<code>vLLM</code> / <code>SGLang</code>)</strong></td>\n<td align=\"left\"><code>96 to 640+ GB</code> HBM/GDDR7 · <code>1.8 to 8+ TB/s</code></td>\n<td align=\"left\">Continuous-batched <code>Qwen 3.8</code>, <code>Mistral Large 4</code>, <code>DeepSeek V4.1</code> serving 15 to 100+ concurrent internal seats</td>\n<td align=\"left\">Organization-wide private API gateway where multi-user time-to-first-token (<code>TTFT</code>) matters</td>\n</tr>\n</tbody>\n</table></div>\n<h2 id=\"hardening-local-serving--eliminating-silent-cloud-fallbacks\">Hardening Local Serving &#x26; Eliminating Silent Cloud Fallbacks</h2>\n<p>Serve an OpenAI-compatible local endpoint on loopback (<code>127.0.0.1:8000</code>) via <code>vLLM</code> or <code>llama-server</code> with explicit context limits and KV-cache quantization enabled, then audit every developer and workflow config (<code>OpenCode</code>, <code>Continue</code>, <code>n8n</code>) to confirm <strong>zero default fallback API keys</strong> exist in environment files. In regulated environments, block outbound traffic to public LLM domains at the DNS/firewall layer on the inference subnet so misconfigured scripts fail closed immediately.</p>",
    "toc": [
      {
        "id": "four-proven-private-compute-form-factors-in-late-2026",
        "text": "Four Proven Private Compute Form Factors in Late 2026"
      },
      {
        "id": "hardening-local-serving--eliminating-silent-cloud-fallbacks",
        "text": "Hardening Local Serving & Eliminating Silent Cloud Fallbacks"
      }
    ]
  },
  {
    "slug": "4-4-zero-port-tailscale-mesh-networking",
    "frontmatter": {
      "curriculumId": "sovereign-stack",
      "moduleCode": "4.4",
      "title": "Zero-Exposed-Port Networking Over Tailscale & Private Team Access",
      "summary": "Connect laptops, cloud webhooks, and office inference nodes over WireGuard-based Tailscale meshes with ACL tags, Tailscale Serve automatic HTTPS, and zero public firewall ports.",
      "durationMinutes": 40,
      "unlocked": false,
      "artifact": "Tailscale ACL Policy JSON + Zero-Port Private AI Gateway Config",
      "learningOutcomes": [
        "Expose local vLLM / llama.cpp and internal workspace UIs strictly to authenticated tailnet devices with zero public router port-forwarding",
        "Write least-privilege Tailscale ACL tags separating developer laptops, CI runners, and inference nodes",
        "Bridge cloud webhook receivers safely to private compute without opening inbound WAN ports"
      ],
      "upsellBridge": "Need zero-trust mesh networking and private inference wired cleanly for a distributed team? Book a scoping call on /work-with-me.",
      "slug": "4-4-zero-port-tailscale-mesh-networking"
    },
    "html": "<h2 id=\"never-port-forward-8000-or-11434-to-the-public-internet\">Never Port-Forward <code>8000</code> or <code>11434</code> to the Public Internet</h2>\n<p>Tens of thousands of self-hosted inference servers sit exposed on Shodan because teams opened router ports or bound inference servers to <code>0.0.0.0</code> without authentication.</p>\n<p>With <strong>Tailscale Serve</strong> (built on WireGuard), your private inference node keeps <strong>zero inbound WAN ports open</strong>:</p>\n<ol>\n<li>Bind <code>vLLM</code> or <code>llama-server</code> strictly to <code>127.0.0.1:8000</code>.</li>\n<li>Publish it solely inside your encrypted tailnet with automatic TLS certificates (<code>tailscale serve --bg 8000</code>).</li>\n<li>Enforce <strong>Tailscale ACL tags</strong> (<code>tag:ai-node</code>, <code>tag:ops-worker</code>, <code>tag:staff-laptop</code>) so inference nodes can accept port <code>443</code> requests from authorized workers while being blocked from initiating lateral connections back into employee machines.</li>\n</ol>",
    "toc": [
      {
        "id": "never-port-forward-8000-or-11434-to-the-public-internet",
        "text": "Never Port-Forward 8000 or 11434 to the Public Internet"
      }
    ]
  },
  {
    "slug": "4-5-hybrid-routing-regulated-governance",
    "frontmatter": {
      "curriculumId": "sovereign-stack",
      "moduleCode": "4.5",
      "title": "Hybrid Cloud/Private Routing & Regulated Production Governance",
      "summary": "Combine fast cloud APIs for standard and internal workloads with private zero-egress nodes for confidential PHI, legal, and IP data behind a single policy-aware internal gateway.",
      "durationMinutes": 45,
      "unlocked": false,
      "artifact": "Policy-Aware Hybrid LLM Gateway Spec & Audit Trail Schema",
      "learningOutcomes": [
        "Route Green, Amber, and Red workloads automatically across public APIs, ZDR enterprise endpoints, and private open-weight nodes",
        "Maintain immutable audit logs (model version, prompt hash, data tier, human approver) without logging raw PII/PHI",
        "Deliver a complete Board & Security Committee Sovereign AI Readiness Pack"
      ],
      "upsellBridge": "Ready to put governed hybrid AI into production with executive oversight? Explore Fractional CAIO / AI CTO engagements on /fractional-ai-cto.",
      "slug": "4-5-hybrid-routing-regulated-governance"
    },
    "html": "<h2 id=\"the-pragmatic-endgame-hybrid-policy-routing\">The Pragmatic Endgame: Hybrid Policy Routing</h2>\n<p>Almost no serious organization runs 100% public consumer cloud or 100% air-gapped local hardware. The highest-performing architecture in late 2026 is a <strong>Policy-Aware Hybrid Router</strong>:</p>\n<pre><code class=\"language-text\">[Workflow Request + Data Tier Tag]\n   ├── Tier = GREEN (Public web research, public copy)\n   │      └──> Fast / Workhorse Cloud API (lowest cost per verified task)\n   ├── Tier = AMBER (Internal SOPs, standard CRM/ERP ops)\n   │      └──> Contractual ZDR Enterprise API or 3P VPC Gateway (Bedrock / Vertex)\n   └── Tier = RED (Unredacted PHI, privileged M&#x26;A/contracts, core IP)\n          └──> Private Tailscale / VPC Open-Weight Node (Zero external egress)\n</code></pre>\n<h2 id=\"immutable-auditability-without-creating-a-toxic-data-honeypot\">Immutable Auditability Without Creating a Toxic Data Honeypot</h2>\n<p>Security and compliance committees (<code>HIPAA</code>, <code>SOC2 Type II</code>, <code>ISO 42001</code>, <code>EU AI Act</code>) need proof of governance without a central log database full of raw patient or client secrets. Log <strong>cryptographic content hashes, schema classification tags, model/harness git SHA, token cost, binary verifier outcome, and the approving human's identity</strong> so every automated and human-gated decision is 100% reconstructable during an audit.</p>",
    "toc": [
      {
        "id": "the-pragmatic-endgame-hybrid-policy-routing",
        "text": "The Pragmatic Endgame: Hybrid Policy Routing"
      },
      {
        "id": "immutable-auditability-without-creating-a-toxic-data-honeypot",
        "text": "Immutable Auditability Without Creating a Toxic Data Honeypot"
      }
    ]
  }
]
