'use client'

import { useState } from 'react'
import Link from 'next/link'
import { trackFunnelEvent } from '@/lib/attribution'

type CheckItem = {
  id: string
  label: string
  detail: string
  weight: number
  failureExample: string
  fixAction: string
}

const CHECKS: CheckItem[] = [
  {
    id: 'egress',
    label: 'Outbound network egress is blocked or allowlisted by default',
    detail: 'Verify from inside the sandbox that the agent cannot curl arbitrary public URLs.',
    weight: 22,
    failureExample:
      'Open egress turns a prompt injection or misrouted container into silent data exfiltration (the exact setup slip behind OpenAI’s EIM1 incident).',
    fixAction:
      'Lock container egress to an explicit allowlist and verify with a real failing fetch test before rollout.',
  },
  {
    id: 'scoped-auth',
    label: 'Agent runs on scoped per-user OAuth tokens (zero shared admin keys)',
    detail: 'Each run inherits only the minimum folder/tool scopes of the person invoking it.',
    weight: 22,
    failureExample:
      'Shared admin API keys collapse least privilege and destroy audit trails when a prompt touches HR, billing, or private client channels.',
    fixAction:
      'Replace static admin keys with short-lived, task-scoped OAuth tokens restricted to read and draft scopes.',
  },
  {
    id: 'step-cap',
    label: 'Hard turn count and per-run dollar circuit breaker enforced in code',
    detail: 'Not a polite line in the system prompt, an actual wrapper cap (e.g. 25 steps / $5 max).',
    weight: 18,
    failureExample:
      'Stuck retry loops or chattering multi-agent threads burn hundreds of dollars overnight while tests stay red.',
    fixAction:
      'Enforce hard max-step and max-spend abort guards in the orchestrator wrapper before starting any loop.',
  },
  {
    id: 'draft-first',
    label: 'External emails, deletes, and payouts stay behind human Draft-First review',
    detail: 'Agents stage drafts or pull requests instead of firing irreversible external actions.',
    weight: 16,
    failureExample:
      'One misread tone or hallucinated promise sent directly to a customer wipes out months of saved typing in five seconds.',
    fixAction:
      'Restrict tool permissions to compose/draft only and route every external action through a 10-second human approval gate.',
  },
  {
    id: 'untrusted-input',
    label: 'Inbound emails, PDFs, and web pages are treated as untrusted data',
    detail: 'External text cannot invoke privileged tools or override system instructions directly.',
    weight: 12,
    failureExample:
      'Hidden white-text instructions inside an inbound resume, ticket, or webpage hijack tool-calling agents automatically.',
    fixAction:
      'Separate untrusted content extraction from privileged tool execution and require structured JSON schemas between steps.',
  },
  {
    id: 'smoke-evals',
    label: 'Automated pass/fail smoke checks run before shipping prompt or tool changes',
    detail: 'A small golden set catches silent regressions before live users hit them.',
    weight: 10,
    failureExample:
      'Tweaking one prompt line fixes an edge case while silently breaking billing, auth, or formatting on routine runs.',
    fixAction:
      'Keep 10 to 20 real anonymized pass/fail test cases that run automatically whenever prompts, models, or tools change.',
  },
]

export function AgentBlastRadiusGrader() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    egress: false,
    'scoped-auth': false,
    'step-cap': true,
    'draft-first': true,
    'untrusted-input': false,
    'smoke-evals': false,
  })
  const [copied, setCopied] = useState(false)

  function toggle(id: string) {
    setChecked(prev => {
      const next = { ...prev, [id]: !prev[id] }
      trackFunnelEvent('demo_interacted', {
        slug: 'tools-blast-radius',
        control: id,
      })
      return next
    })
  }

  const score = CHECKS.reduce((sum, item) => sum + (checked[item.id] ? item.weight : 0), 0)
  const missing = CHECKS.filter(item => !checked[item.id])

  let grade = 'F'
  let badge = 'HIGH BLAST RADIUS'
  let tone = 'text-pressure border-pressure/40 bg-pressure/5'
  let summary =
    'One bad prompt injection or stuck retry loop can leak data, message outsiders, or run up a surprise bill. Lock egress, scoped tokens, and draft-first review before running unattended.'

  if (score >= 90) {
    grade = 'A'
    badge = 'PRODUCTION READY'
    tone = 'text-accent border-accent/40 bg-accent/5'
    summary =
      'Strong containment. Even if a model hallucinates or hits a hostile prompt, damage stays bounded inside draft queues and strict spend caps.'
  } else if (score >= 72) {
    grade = 'B'
    badge = 'GUARDED (MINOR GAPS)'
    tone = 'text-accent border-accent/40 bg-accent/5'
    summary =
      'Solid core boundaries. Close the remaining unchecked items below before handing this agent higher-value accounts or broader team access.'
  } else if (score >= 50) {
    grade = 'C'
    badge = 'FRAGILE IN PRODUCTION'
    tone = 'text-fg border-fg/40 bg-surface'
    summary =
      'Fine for supervised internal testing, too risky for unattended runs. Prioritize the top missing locks below before scaling usage.'
  } else if (score >= 30) {
    grade = 'D'
    badge = 'EXPOSED SANDBOX'
    tone = 'text-pressure border-pressure/40 bg-pressure/5'
    summary =
      'Serious exposure. This setup relies on the model behaving politely instead of enforcing permissions and spend limits in code.'
  }

  const topRisk = missing[0]

  async function handleCopyChecklist() {
    const md = [
      `## Agent Blast-Radius Pre-Flight Check (Score: ${score}/100 · Grade ${grade})`,
      ...CHECKS.map(
        c => `- [${checked[c.id] ? 'x' : ' '}] **${c.label}** (${checked[c.id] ? 'Verified' : `Fix: ${c.fixAction}`})`,
      ),
      '',
      'Graded at https://agenticarchitect.ai/tools#blast-radius-grader',
    ].join('\n')

    try {
      await navigator.clipboard.writeText(md)
      setCopied(true)
      trackFunnelEvent('demo_interacted', {
        slug: 'tools-blast-radius',
        control: 'copy-pr-checklist',
      })
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Ignore clipboard restriction
    }
  }

  return (
    <section
      id="blast-radius-grader"
      aria-label="60-Second Agent Blast-Radius and Sandbox Grader"
      className="border border-border bg-surface divide-y divide-border scroll-mt-24"
    >
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
              Tool 02 · Pre-Flight Safety Audit
            </p>
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
              60-Second Agent Blast-Radius &amp; Sandbox Grader
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Check only the controls actually enforced in code or infrastructure today, not wishes
              inside a system prompt.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {CHECKS.map(item => {
              const isOn = Boolean(checked[item.id])
              return (
                <label
                  key={item.id}
                  className="py-3.5 flex items-start gap-3 cursor-pointer select-none group"
                >
                  <input
                    type="checkbox"
                    checked={isOn}
                    onChange={() => toggle(item.id)}
                    className="mt-1 h-4 w-4 accent-[#0D6E52] cursor-pointer shrink-0"
                  />
                  <span className="space-y-0.5">
                    <span className="block text-sm font-medium text-fg group-hover:text-accent transition-colors leading-snug">
                      {item.label}
                    </span>
                    <span className="block text-xs text-muted leading-relaxed">{item.detail}</span>
                  </span>
                </label>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6 border border-border bg-bg p-6">
          <div className="space-y-5">
            <div className={`border p-4 space-y-2 ${tone}`}>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-semibold tracking-[0.06em]">{badge}</p>
                <span className="font-mono text-xs font-bold tabular-nums">{score}/100</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold tracking-[-0.03em] text-fg">
                  Grade {grade}
                </span>
                <span className="text-xs text-muted">
                  {CHECKS.length - missing.length} of {CHECKS.length} locks active
                </span>
              </div>
              <p className="text-xs text-muted leading-relaxed">{summary}</p>
            </div>

            {topRisk ? (
              <div className="space-y-2 border-t border-border pt-4">
                <p className="font-mono text-[11px] font-medium text-accent">
                  #1 PRIORITY FIX BEFORE UNATTENDED RUNS
                </p>
                <p className="text-xs font-semibold text-fg leading-snug">{topRisk.fixAction}</p>
                <p className="text-xs text-muted leading-relaxed">{topRisk.failureExample}</p>
              </div>
            ) : (
              <div className="space-y-2 border-t border-border pt-4">
                <p className="font-mono text-[11px] font-medium text-accent">ALL 6 LOCKS VERIFIED</p>
                <p className="text-xs text-muted leading-relaxed">
                  Re-run this check whenever you add a new MCP connector, swap models, or expand
                  team permissions.
                </p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-border space-y-3">
            <button
              type="button"
              onClick={handleCopyChecklist}
              className="w-full press-scale rounded bg-fg text-bg px-4 py-2.5 text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              {copied ? 'Copied Markdown PR checklist' : 'Copy Markdown PR checklist'}
            </button>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <Link
                href="/blog/four-real-ai-agent-breaches"
                className="font-medium text-fg hover:text-accent underline underline-offset-3"
              >
                4 real breach postmortems →
              </Link>
              <Link
                href="/blog/when-ai-agents-held-a-wedding"
                className="font-medium text-muted hover:text-fg underline underline-offset-3"
              >
                EIM1 sandbox breakdown →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
