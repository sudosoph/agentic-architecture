# AI Workflow Audit Checklist (1-Page Executive Rubric)
Agentic Architecture LLC · Sophia Stein · https://agenticarchitect.ai/work-with-me
Book a 20-minute scoping call: https://cal.com/sophia-stein/scoping

Use this scorecard before renewing AI seats or starting a new automation build. Any workflow that fails two or more checks below is a strong candidate for a focused Two-Week AI Diagnostic.

---

## 1. Tool & Billing Hygiene
- [ ] **Per-step billing check:** Have you calculated what your Zapier, Make, or SaaS seat costs look like if volume grows 3x next quarter?
- [ ] **Overlap audit:** Are two or more teams paying for separate chat wrappers, meeting recorders, or extraction tools that do the same job?
- [ ] **Model fit:** Are routine classification, extraction, and drafting tasks routed to fast low-cost models instead of defaulting every call to the most expensive frontier model?

## 2. Data, Security & Action Boundaries
- [ ] **Prompt-injection isolation:** If a workflow reads untrusted PDFs, inbound emails, or web pages, are write tools (send email, transfer funds, update CRM) separated from the read step?
- [ ] **Zero-data-retention check:** Are client contracts, financial records, and internal source code strictly on zero-data-retention APIs or private open-weight endpoints?
- [ ] **Scoped permissions:** Does every agent or integration run on a dedicated least-privilege token with hard spend caps and rate limits, never a personal admin key?
- [ ] **Idempotency & retry safety:** If a network call times out and retries three times, will it duplicate an invoice, send three customer emails, or charge a card twice?

## 3. Reliability & Team Ownership
- [ ] **Golden test set:** Do you have at least 10 to 20 real historical inputs with expected pass/fail outputs you can re-run whenever a model or prompt changes?
- [ ] **Human-in-the-loop gate:** Do external-facing outputs (emails, tickets, PRs, payments) land in a review queue or draft state before firing?
- [ ] **Plain-English handoff:** Could a teammate who did not build the workflow debug a failure and update a prompt in under 15 minutes using your written runbook?
- [ ] **Account ownership:** Does every prompt, script, eval test, and workflow definition live in your own Git repo and cloud accounts?

---

## How to Score Your Stack
- **9 to 11 checked:** Your foundation is solid. Keep reviewing quarterly as models shift.
- **5 to 8 checked:** You likely have silent cost leaks or brittle single-person workflows. Pick your highest-volume recurring process and harden it with tests and clear boundaries.
- **0 to 4 checked:** Pause new vendor purchases. Start with a fixed-scope **Two-Week AI Diagnostic** to map your stack, cut redundant spend, and ship one tested reference workflow your team owns.

Questions or want a second pair of eyes on your score?
Schedule a 20-minute call: https://cal.com/sophia-stein/scoping
