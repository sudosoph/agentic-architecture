# Inside the Rig Blueprint #01: Production Multi-Agent Harnesses
**Published by Agentic Architect (`https://agenticarchitect.ai`)**

How real teams running 30% to 1,000+ agent pull requests per week wire their systems, and how a 1-to-10 person team can steal the exact same pattern for $100 to $500/month.

---

## 1. Three Real Production Rigs Compared

| Rig | Team / Scale | Core Architecture | Key Bottleneck Solved |
|---|---|---|---|
| **Stripe "Minions"** | 30M-line codebase, 1,000+ merged agent PRs/week | 10-second isolated devboxes + curated internal `Toolshed` (500+ scoped tools) + mandatory CI checks | Stops agents from breaking shared dev environments or wandering outside approved tools |
| **Ramp "Inspect"** | 30% to 50% of all PRs written by background agents | Internal background runner triggered from Slack/Linear + deep company telemetry context | Moves work off developers' laptops into asynchronous reviewable PRs |
| **OpenClaw / Steinberger Swarm** | ~3-person team running ~100 parallel coding agents (~$1.3M/mo research burn) | Long-horizon autonomous runs (10 to 60 min) with agents reporting PR reviews, bugs, and regressions into Discord | Proves parallel autonomy works when deterministic tests and Discord triage absorb output |

---

## 2. The 4-Part Pattern Every Winning Rig Shares

1. **Isolated Workspace Per Run:** Every agent task starts in a clean sandbox or fresh Git worktree. Research agents never share live memory or folders with builder agents.
2. **Curated Tool Shelf (Not Open Internet):** Agents only see the exact 3 to 10 tools needed for that job, routed through one gateway enforcing permissions and spend limits.
3. **Deterministic Plumbing Around LLM Steps:** Plain scripts, webhooks, or CI pipelines handle triggers, retries, and state checks. The model only does reasoning, synthesis, or code edits.
4. **Hard Verification Before Human Eyes:** Automated lint, unit tests, schema checks, or diff summaries filter bad runs out before a human reviewer ever gets pinged.

---

## 3. The Lean $150-$500/Month Starter Rig (For 1-to-10 Person Teams)

You do not need $1.3M/month in token spend to get 80% of this leverage:

* **Trigger Layer ($0):** GitHub Issue label, Slack slash command, or scheduled cron job.
* **Isolation Layer ($0):** Local Git worktrees or ephemeral Docker containers (1 task = 1 clean workspace).
* **Model Tiering ($100-$350/mo):**
  * Fast/cheap or local open models (`Ollama` / Haiku-class / Flash-class) for intake classification, log parsing, and summarization.
  * Frontier reasoning models (Claude / GPT / Gemini flagship) strictly for hard planning, architecture, and final diffs.
* **Safety & Cost Guards ($0):** Hard `max_turns = 8`, hard per-run budget cap (`$1.00`), draft-PR-only write permissions.
* **Review Queue ($0):** One daily Slack/Discord digest listing only runs whose automated checks passed.

---

*Read the full teardown at `https://agenticarchitect.ai/blog/inside-the-rig-production-agent-setups`.*
