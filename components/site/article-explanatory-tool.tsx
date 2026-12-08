'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import type { BlogTrack } from '@/lib/mdx'
import { SITE_CONFIG } from '@/lib/site-config'
import { trackFunnelEvent } from '@/lib/attribution'

export type ExplanatoryToolMode =
  | 'model-routing-calculator'
  | 'governance-autonomy-matrix'
  | 'task-readiness-roi-scorer'
  | 'build-vs-buy-advisor'
  | 'private-compute-breakeven'

const SLUG_TOOL_MAP: Record<string, ExplanatoryToolMode> = {
  // 1. Model routing, wrapper consolidation & token cost math
  'which-ai-to-use-right-now': 'model-routing-calculator',
  'seven-workflow-model-stress-test': 'model-routing-calculator',
  'multi-agent-orchestration-frontier': 'model-routing-calculator',
  'token-budgeting-for-startups': 'model-routing-calculator',
  'cost-quality-pareto-coding-agents': 'model-routing-calculator',
  'gemini-4-neon-vs-deepseek-v4': 'model-routing-calculator',
  'mixing-and-matching-open-weight-models': 'model-routing-calculator',

  // 2. Governance, privacy, autonomy gates & connector vetting
  'ai-vendor-data-liability-and-seat-compression': 'governance-autonomy-matrix',
  'the-hitl-standard': 'governance-autonomy-matrix',
  'why-every-agent-needs-a-simulation-sandbox': 'governance-autonomy-matrix',
  'eval-harness-catches-regressions': 'governance-autonomy-matrix',
  'eu-ai-act-deadline': 'governance-autonomy-matrix',
  'mcp-server-audit-2026': 'governance-autonomy-matrix',
  'mcp-101': 'governance-autonomy-matrix',
  'two-bugs-that-break-private-ai-workflows': 'governance-autonomy-matrix',
  'why-sap-backed-n8n-and-when-zapier-wins': 'build-vs-buy-advisor',
  'the-4-legged-identity': 'governance-autonomy-matrix',
  'instinct-ai-vs-tab-review': 'governance-autonomy-matrix',

  // 3. Task readiness, back-office workflows & team enablement ROI
  'agent-ready-tasks': 'task-readiness-roi-scorer',
  'ai-back-office': 'task-readiness-roi-scorer',
  'ai-chief-of-staff': 'task-readiness-roi-scorer',
  'easy-ai-brand-and-workflow-setup': 'task-readiness-roi-scorer',
  'why-team-ai-trainings-fail-and-what-sticks': 'task-readiness-roi-scorer',
  'the-zero-inbox-agent': 'task-readiness-roi-scorer',
  'cold-email-agent': 'task-readiness-roi-scorer',
  'automated-competitive-intelligence': 'task-readiness-roi-scorer',
  'solo-founder-1m-arr': 'task-readiness-roi-scorer',
  'document-ocr-for-agents': 'task-readiness-roi-scorer',

  // 4. Executive build-vs-buy, embedded sprints & org structure
  'vertical-ai-vs-bespoke-api-harnesses': 'build-vs-buy-advisor',
  'forward-deployed-ai-engineering': 'build-vs-buy-advisor',
  'hire-ai-agency-vs-in-house': 'build-vs-buy-advisor',
  'death-of-the-junior-dev': 'build-vs-buy-advisor',
  'vibe-coding-for-founders': 'build-vs-buy-advisor',

  // 5. Private compute physics, cloud vs. local break-even & harness loops
  'mac-studio-512gb-vs-dgx-spark': 'private-compute-breakeven',
  'local-vs-cloud-inference': 'private-compute-breakeven',
  'three-ways-to-run-open-weight-models': 'private-compute-breakeven',
  'autonomous-ai-rig-tailscale-guide': 'private-compute-breakeven',
  'loop-engineering': 'task-readiness-roi-scorer',
  'coding-agent-infrastructure': 'private-compute-breakeven',
  'long-term-memory-for-agents': 'private-compute-breakeven',
}

export function getToolModeForSlug(slug: string, track?: BlogTrack): ExplanatoryToolMode {
  const mapped = SLUG_TOOL_MAP[slug]
  if (mapped) return mapped
  if (track === 'models-rigs') return 'private-compute-breakeven'
  if (track === 'small-business') return 'task-readiness-roi-scorer'
  return 'governance-autonomy-matrix'
}

export function ArticleExplanatoryTool({
  slug,
  track,
}: {
  slug: string
  track?: BlogTrack
}) {
  const mode = getToolModeForSlug(slug, track)
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/blog/${slug}`
  const [copiedMemo, setCopiedMemo] = useState(false)

  // State for Mode 1: Model Routing & Wrapper Consolidation
  const [teamSeats, setTeamSeats] = useState(15)
  const [wrappersPerSeat, setWrappersPerSeat] = useState(4)
  const [dailyRuns, setDailyRuns] = useState(250)

  // State for Mode 2: Governance & Autonomy Diagnostic
  const [dataTier, setDataTier] = useState<'green' | 'amber' | 'red'>('amber')
  const [actionScope, setActionScope] = useState<'read' | 'draft' | 'write'>('draft')

  // State for Mode 3: Task Readiness & Weekly Capacity Scorer
  const [weeklyRuns, setWeeklyRuns] = useState(30)
  const [minsPerRun, setMinsPerRun] = useState(18)
  const [reversibility, setReversibility] = useState(4)

  // State for Mode 4: Build-vs-Buy & Execution Path Advisor
  const [dept, setDept] = useState<'ops' | 'finance' | 'legal' | 'eng'>('ops')
  const [differentiator, setDifferentiator] = useState<'commodity' | 'cross-system' | 'core-ip'>(
    'cross-system',
  )

  // State for Mode 5: Private Compute vs. ZDR API Break-Even Sizer
  const [dailyMillionTokens, setDailyMillionTokens] = useState(25)
  const [strictZeroEgress, setStrictZeroEgress] = useState(false)

  async function copyDecisionMemo(memoText: string) {
    try {
      await navigator.clipboard.writeText(`${memoText}\nReference: ${canonicalUrl}`)
      setCopiedMemo(true)
      trackFunnelEvent('demo_interacted', { slug, control: mode })
      setTimeout(() => setCopiedMemo(false), 2000)
    } catch {
      // Ignore restricted clipboard
    }
  }

  if (mode === 'model-routing-calculator') {
    const currentMonthly = teamSeats * wrappersPerSeat * 38
    const coreSeatsMonthly = teamSeats * 20
    const meteredMonthly = Math.round(dailyRuns * 22 * 0.018)
    const routedMonthly = coreSeatsMonthly + meteredMonthly
    const annualSaved = Math.max(0, (currentMonthly - routedMonthly) * 12)
    const pctSaved =
      currentMonthly > 0 ? Math.max(0, Math.round(((currentMonthly - routedMonthly) / currentMonthly) * 100)) : 0
    const memo = `Model Routing Estimate (${teamSeats} seats, ${dailyRuns} runs/day): Replace $${currentMonthly.toLocaleString('en-US')}/mo in overlapping wrappers with $${routedMonthly.toLocaleString('en-US')}/mo (1 core folder seat + metered routing), reclaiming $${annualSaved.toLocaleString('en-US')}/yr (${pctSaved}% reduction).`

    return (
      <Card data-testid="article-explanatory-workbench" className="mt-10 p-6 space-y-5 bg-bg">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] text-accent font-semibold">
              INTERACTIVE EXPLANATORY WORKBENCH
            </p>
            <h3 className="font-display text-xl font-semibold text-fg mt-0.5">
              Model Routing &amp; Wrapper Consolidation Sizer
            </h3>
          </div>
          <button
            type="button"
            onClick={() => copyDecisionMemo(memo)}
            className="press-scale rounded border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
          >
            {copiedMemo ? 'Copied memo' : 'Copy decision memo'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <label className="space-y-1.5 block">
            <span className="flex justify-between font-medium text-fg tabular-nums">
              <span>Team size</span>
              <span>{teamSeats} seats</span>
            </span>
            <input
              aria-label="Team size"
              type="range"
              min={1}
              max={150}
              value={teamSeats}
              onChange={e => setTeamSeats(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="flex justify-between font-medium text-fg tabular-nums">
              <span>Wrapper tools / seat</span>
              <span>{wrappersPerSeat} tools</span>
            </span>
            <input
              aria-label="Wrapper tools per seat"
              type="range"
              min={2}
              max={6}
              value={wrappersPerSeat}
              onChange={e => setWrappersPerSeat(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="flex justify-between font-medium text-fg tabular-nums">
              <span>Automated runs / day</span>
              <span>{dailyRuns}</span>
            </span>
            <input
              aria-label="Automated runs per day"
              type="range"
              min={20}
              max={2000}
              step={20}
              value={dailyRuns}
              onChange={e => setDailyRuns(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </label>
        </div>

        <div
          data-testid="explanatory-tool-result"
          className="rounded-md border border-border bg-surface p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums"
        >
          <div>
            <p className="text-[11px] text-muted">Current Wrapper Spend</p>
            <p className="text-lg font-semibold text-fg">${currentMonthly.toLocaleString('en-US')}/mo</p>
          </div>
          <div>
            <p className="text-[11px] text-muted">Routed Model Stack</p>
            <p className="text-lg font-semibold text-fg">${routedMonthly.toLocaleString('en-US')}/mo</p>
          </div>
          <div>
            <p className="text-[11px] text-muted">Net Reclaimed Budget</p>
            <p className="text-lg font-semibold text-accent">
              ${annualSaved.toLocaleString('en-US')}/yr ({pctSaved}%)
            </p>
          </div>
        </div>
      </Card>
    )
  }

  if (mode === 'governance-autonomy-matrix') {
    const computeRule =
      dataTier === 'red'
        ? 'Private Open-Weight Node or Covered BAA/VPC Zero-Retention Endpoint (zero vendor log storage)'
        : dataTier === 'amber'
          ? 'Contractual Zero-Data-Retention (ZDR) API + Owned Local/Git Context Folder'
          : 'Standard Enterprise Workspace + Scoped Read-Only Connectors'

    const rungVerdict =
      actionScope === 'write' && dataTier === 'red'
        ? 'Block Autonomous Write -> Enforce Human Sign-Off + Immutable Audit Log'
        : actionScope === 'write'
          ? 'Require Shadow Eval (>=98% pass on 25 golden cases) + 5-Minute Rollback'
          : actionScope === 'draft'
            ? 'Draft-First Gate (stage in Drafts/PRs; 10-second human review; zero external blast radius)'
            : 'Read-Only Synthesis (pin MCP commit SHA + per-run token ceiling)'

    const memo = `Governance & Autonomy Spec (${dataTier.toUpperCase()} data, ${actionScope.toUpperCase()} action): Compute = ${computeRule}. Execution Gate = ${rungVerdict}.`

    return (
      <Card data-testid="article-explanatory-workbench" className="mt-10 p-6 space-y-5 bg-bg">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] text-accent font-semibold">
              INTERACTIVE EXPLANATORY WORKBENCH
            </p>
            <h3 className="font-display text-xl font-semibold text-fg mt-0.5">
              Data Tier &amp; Autonomy Gate Diagnostic
            </h3>
          </div>
          <button
            type="button"
            onClick={() => copyDecisionMemo(memo)}
            className="press-scale rounded border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
          >
            {copiedMemo ? 'Copied policy' : 'Copy policy rule'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <p className="font-medium text-fg">1. Data Sensitivity Tier</p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['green', 'Green: Public'],
                  ['amber', 'Amber: Internal Ops'],
                  ['red', 'Red: Regulated / M&A'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setDataTier(k)}
                  className={`rounded px-2.5 py-1.5 font-medium cursor-pointer ${
                    dataTier === k
                      ? 'bg-fg text-bg'
                      : 'border border-border bg-surface text-fg hover:border-fg/40'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-medium text-fg">2. Tool Action Scope</p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['read', 'Read-Only'],
                  ['draft', 'Stage Draft'],
                  ['write', 'External Send / Write'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setActionScope(k)}
                  className={`rounded px-2.5 py-1.5 font-medium cursor-pointer ${
                    actionScope === k
                      ? 'bg-fg text-bg'
                      : 'border border-border bg-surface text-fg hover:border-fg/40'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          data-testid="explanatory-tool-result"
          className="rounded-md border border-border bg-surface p-4 space-y-2 text-xs leading-relaxed"
        >
          <p>
            <strong className="text-fg">Required Compute Boundary:</strong>{' '}
            <span className="text-muted">{computeRule}</span>
          </p>
          <p>
            <strong className="text-fg">Recommended Autonomy Gate:</strong>{' '}
            <span className="text-accent font-medium">{rungVerdict}</span>
          </p>
        </div>
      </Card>
    )
  }

  if (mode === 'task-readiness-roi-scorer') {
    const manualHoursPerYear = Math.round((weeklyRuns * minsPerRun * 50) / 60)
    const netHoursSaved = Math.round(manualHoursPerYear * 0.82)
    const readinessVerdict =
      reversibility >= 4
        ? 'Ship Draft-First Loop This Week (shared Markdown folder + 10-second review)'
        : reversibility >= 2
          ? 'Decompose Into 2 Steps (automate dossier prep; keep outbound decision human)'
          : 'High Blast Radius: Document SOP checklist first before wiring model calls'

    const memo = `Workflow Readiness Estimate (${weeklyRuns}x/wk @ ${minsPerRun}m): Frees ~${netHoursSaved} hrs/yr. Verdict: ${readinessVerdict}.`

    return (
      <Card data-testid="article-explanatory-workbench" className="mt-10 p-6 space-y-5 bg-bg">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] text-accent font-semibold">
              INTERACTIVE EXPLANATORY WORKBENCH
            </p>
            <h3 className="font-display text-xl font-semibold text-fg mt-0.5">
              Workflow Capacity &amp; Readiness Calculator
            </h3>
          </div>
          <button
            type="button"
            onClick={() => copyDecisionMemo(memo)}
            className="press-scale rounded border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
          >
            {copiedMemo ? 'Copied brief' : 'Copy ROI brief'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <label className="space-y-1.5 block">
            <span className="flex justify-between font-medium text-fg tabular-nums">
              <span>Weekly volume</span>
              <span>{weeklyRuns}x / wk</span>
            </span>
            <input
              aria-label="Weekly volume"
              type="range"
              min={5}
              max={200}
              step={5}
              value={weeklyRuns}
              onChange={e => setWeeklyRuns(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="flex justify-between font-medium text-fg tabular-nums">
              <span>Minutes per manual run</span>
              <span>{minsPerRun} min</span>
            </span>
            <input
              aria-label="Minutes per manual run"
              type="range"
              min={5}
              max={60}
              step={1}
              value={minsPerRun}
              onChange={e => setMinsPerRun(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="flex justify-between font-medium text-fg tabular-nums">
              <span>Mistake reversibility</span>
              <span>{reversibility}/5</span>
            </span>
            <input
              aria-label="Mistake reversibility"
              type="range"
              min={1}
              max={5}
              value={reversibility}
              onChange={e => setReversibility(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </label>
        </div>

        <div
          data-testid="explanatory-tool-result"
          className="rounded-md border border-border bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs tabular-nums"
        >
          <div>
            <p className="text-muted">Estimated Capacity Reclaimed</p>
            <p className="text-lg font-semibold text-accent">
              {netHoursSaved} hours/yr <span className="text-xs text-muted">({manualHoursPerYear} manual hrs)</span>
            </p>
          </div>
          <div className="sm:text-right max-w-md">
            <p className="font-semibold text-fg">{readinessVerdict}</p>
          </div>
        </div>
      </Card>
    )
  }

  if (mode === 'build-vs-buy-advisor') {
    const verdict =
      differentiator === 'commodity'
        ? 'BUY Vertical Platform: Commodity rail or proprietary external corpus outweighs custom maintenance.'
        : differentiator === 'cross-system'
          ? 'COMPOSE Thin Internal Harness: Span your CRM, docs, and folder rules via ZDR APIs without per-seat wrapper lock-in.'
          : 'OWN In-House + Binary Eval Suite: Encodes core competitive judgment; keep prompts, schemas, and evals in your own Git repo.'

    const deptPrimitives: Record<typeof dept, string> = {
      ops: 'Cal/CRM webhooks + Shared Markdown Folder + Citation Search + Gmail/Docs Draft gate',
      finance: 'Span-verified Table OCR + Sandboxed Python/SQL Reconciliation + Read-Only Ledger',
      legal: '25-Clause Playbook Folder + Verbatim Clause Citation Check + ZDR Inference',
      eng: 'Isolated Git Worktree + Scoped MCP Tools + 25-Case Golden Regression Suite',
    }

    const memo = `Build-vs-Buy Decision (${dept.toUpperCase()} / ${differentiator}): ${verdict} Stack: ${deptPrimitives[dept]}.`

    return (
      <Card data-testid="article-explanatory-workbench" className="mt-10 p-6 space-y-5 bg-bg">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] text-accent font-semibold">
              INTERACTIVE EXPLANATORY WORKBENCH
            </p>
            <h3 className="font-display text-xl font-semibold text-fg mt-0.5">
              Department Build-vs-Buy &amp; Ownership Selector
            </h3>
          </div>
          <button
            type="button"
            onClick={() => copyDecisionMemo(memo)}
            className="press-scale rounded border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
          >
            {copiedMemo ? 'Copied memo' : 'Copy board memo'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <p className="font-medium text-fg">1. Department</p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['ops', 'RevOps & Ops'],
                  ['finance', 'Finance'],
                  ['legal', 'Legal'],
                  ['eng', 'Engineering'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setDept(k)}
                  className={`rounded px-2.5 py-1.5 font-medium cursor-pointer ${
                    dept === k
                      ? 'bg-fg text-bg'
                      : 'border border-border bg-surface text-fg hover:border-fg/40'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-medium text-fg">2. Process Nature</p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['commodity', 'External Data / Rail'],
                  ['cross-system', 'Cross-App Workflow'],
                  ['core-ip', 'Core Firm Judgment'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setDifferentiator(k)}
                  className={`rounded px-2.5 py-1.5 font-medium cursor-pointer ${
                    differentiator === k
                      ? 'bg-fg text-bg'
                      : 'border border-border bg-surface text-fg hover:border-fg/40'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          data-testid="explanatory-tool-result"
          className="rounded-md border border-border bg-surface p-4 space-y-2 text-xs leading-relaxed"
        >
          <p className="font-semibold text-accent">{verdict}</p>
          <p className="text-muted">
            <strong className="text-fg">Reference Primitives:</strong> {deptPrimitives[dept]}
          </p>
        </div>
      </Card>
    )
  }

  // Mode 5: Private Compute vs. Cloud ZDR Break-Even Sizer
  const cloudZdrMonthly = Math.round(dailyMillionTokens * 30 * 0.85)
  const localAmortizedMonthly = dailyMillionTokens > 45 ? 310 : 135
  const hardwareTier =
    dailyMillionTokens > 45
      ? '512GB Unified-Memory Node (~800+ GB/s bandwidth for sparse MoE + long KV cache)'
      : '128GB Unified-Memory Desk Node (~400+ GB/s bandwidth for 27B-70B quantized workhorses)'
  const recommendation =
    strictZeroEgress || cloudZdrMonthly > localAmortizedMonthly * 1.4
      ? `Provision Private Node (${hardwareTier})`
      : 'Stay on Metered ZDR Cloud APIs (volume below hardware amortization threshold)'

  const memo = `Compute Break-Even (${dailyMillionTokens}M tokens/day, strict zero-egress=${strictZeroEgress}): Cloud ZDR ~$${cloudZdrMonthly.toLocaleString('en-US')}/mo vs. Amortized Local Node ~$${localAmortizedMonthly}/mo. Recommendation: ${recommendation}.`

  return (
    <Card data-testid="article-explanatory-workbench" className="mt-10 p-6 space-y-5 bg-bg">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] text-accent font-semibold">
            INTERACTIVE EXPLANATORY WORKBENCH
          </p>
          <h3 className="font-display text-xl font-semibold text-fg mt-0.5">
            Cloud ZDR vs. Private Unified-Memory Break-Even Sizer
          </h3>
        </div>
        <button
          type="button"
          onClick={() => copyDecisionMemo(memo)}
          className="press-scale rounded border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
        >
          {copiedMemo ? 'Copied spec' : 'Copy hardware spec'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center text-xs">
        <label className="space-y-1.5 block">
          <span className="flex justify-between font-medium text-fg tabular-nums">
            <span>Daily token volume</span>
            <span>{dailyMillionTokens}M tokens / day</span>
          </span>
          <input
            aria-label="Daily token volume"
            type="range"
            min={2}
            max={120}
            step={2}
            value={dailyMillionTokens}
            onChange={e => setDailyMillionTokens(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </label>

        <div className="flex items-center justify-between rounded border border-border bg-surface px-3.5 py-2.5">
          <span className="font-medium text-fg">Strict Confidential Zero Packet Egress</span>
          <button
            type="button"
            onClick={() => setStrictZeroEgress(v => !v)}
            className={`rounded px-2.5 py-1 font-mono text-[11px] cursor-pointer ${
              strictZeroEgress ? 'bg-fg text-bg' : 'border border-border bg-bg text-muted'
            }`}
          >
            {strictZeroEgress ? 'REQUIRED' : 'OPTIONAL'}
          </button>
        </div>
      </div>

      <div
        data-testid="explanatory-tool-result"
        className="rounded-md border border-border bg-surface p-4 space-y-2 text-xs tabular-nums"
      >
        <div className="flex flex-wrap justify-between gap-2">
          <span>
            <strong className="text-fg">Metered ZDR Cloud:</strong> ~${cloudZdrMonthly.toLocaleString('en-US')}/mo
          </span>
          <span>
            <strong className="text-fg">36-Mo Amortized Local Node + Power:</strong> ~${localAmortizedMonthly}/mo
          </span>
        </div>
        <p className="font-semibold text-accent pt-1 border-t border-border">
          {recommendation}{' '}
          <Link href="/blog/local-vs-cloud-inference" className="text-fg underline underline-offset-2 ml-1 font-normal">
            Break-even guide →
          </Link>
        </p>
      </div>
    </Card>
  )
}
