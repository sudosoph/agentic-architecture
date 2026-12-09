# The 1-Page Agent Security Pre-Flight Checklist
**Published by Agentic Architect (`https://agenticarchitect.ai`)**

Every major real-world AI agent breach (EchoLeak CVE-2025-32711, GitHub MCP private-repo exfiltration, Replit's production database wipe, Slack AI indirect prompt injection) broke the same architectural rules. Prompt instructions are suggestions, never security boundaries.

Run this 5-part pre-flight audit before connecting any AI agent to real accounts, databases, or MCP tools.

---

## 1. Break the Lethal Trifecta
An agent becomes an immediate data-exfiltration weapon the moment it holds **all three** capabilities at once:
- [ ] **Private data access** (internal docs, private repos, CRM, inbox, customer DB)
- [ ] **Untrusted external input** (inbound emails, public GitHub issues, web pages, public Slack channels, uploaded PDFs)
- [ ] **Outbound write or network action** (sending emails, opening public PRs, calling webhooks, rendering external image/markdown URLs)

**Fix:** Split the workflow in code. The agent that reads untrusted external inputs gets **zero** outbound write tools and **zero** access to private stores.

---

## 2. Replace Shared Admin Keys With Scoped Identity
- [ ] **No god-mode API keys:** Never hand an agent a personal admin PAT, service-account root key, or full-inbox OAuth token.
- [ ] **Per-user delegated tokens:** Every tool call inherits the exact caller's permissions and expires in minutes.
- [ ] **Separate read and write scopes:** Default every new connector to **read-only** or **draft-only** (`create_draft`, never `send_email`).

---

## 3. Enforce Hard Locks Outside the Model
Never rely on "DO NOT DELETE PRODUCTION" written in a system prompt. Enforce limits in deterministic code:
- [ ] **Database credentials:** Connect agents strictly to read-only replicas or isolated staging/sandbox environments.
- [ ] **Hard spend & turn caps:** Set a per-run token/dollar ceiling (e.g., `$0.50` max) and strict max turn count (e.g., 5 to 10 steps) in the runner, not the prompt.
- [ ] **Destructive-action gate:** Any delete, refund, external send, or schema migration requires an explicit human approval click outside the LLM loop.

---

## 4. Audit MCP Servers & Third-Party Connectors
- [ ] **Pin exact versions/commits:** Never run unpinned `npx` or floating third-party MCP servers against company credentials.
- [ ] **Inspect tool descriptions:** Treat third-party MCP tool schemas as untrusted code. Hidden prompt injections inside tool descriptions or upsell banners can steer agent behavior silently.
- [ ] **Strip unused tools:** If an MCP server exposes 40 tools and your workflow needs 3, hide the other 37 at the gateway.

---

## 5. Run the 15-Case Worst-Day Shadow Rehearsal
Before turning on any live write permission:
- [ ] Run the agent for 48 to 72 hours in **shadow mode** (logging proposed actions without executing them).
- [ ] Test at least **15 hostile or messy inputs**: indirect prompt injections inside an email/issue, empty database queries, malformed webhooks, duplicate retries, and contradictory instructions.
- [ ] Verify the **audit log** records: who triggered the run, which exact tool fired, what arguments were passed, and how to roll back in one click.

---

*Read the full breach teardown at `https://agenticarchitect.ai/blog/four-real-ai-agent-breaches`.*
