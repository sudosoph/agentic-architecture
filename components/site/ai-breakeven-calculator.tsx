'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { trackFunnelEvent } from '@/lib/attribution'

const AVG_SUB_COST = 22
const CORE_WORKSPACE_COST = 25
const LOCAL_RIG_UPFRONT = 3800
const LOCAL_RIG_MONTHLY_POWER = 12

type PrivacyMode = 'standard' | 'strict'

export function AiBreakEvenCalculator() {
  const [teamSeats, setTeamSeats] = useState(10)
  const [subsPerSeat, setSubsPerSeat] = useState(3)
  const [monthlyApiSpend, setMonthlyApiSpend] = useState(80)
  const [privacyMode, setPrivacyMode] = useState<PrivacyMode>('standard')
  const [copied, setCopied] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    if (params.has('seats')) {
      const seats = Number(params.get('seats'))
      if (Number.isFinite(seats) && seats >= 1 && seats <= 50) setTeamSeats(seats)
    }
    if (params.has('subs')) {
      const subs = Number(params.get('subs'))
      if (Number.isFinite(subs) && subs >= 1 && subs <= 5) setSubsPerSeat(subs)
    }
    if (params.has('api')) {
      const api = Number(params.get('api'))
      if (Number.isFinite(api) && api >= 0 && api <= 500) setMonthlyApiSpend(api)
    }
    const priv = params.get('privacy')
    if (priv === 'strict' || priv === 'standard') setPrivacyMode(priv)
  }, [])

  const currentMonthlySeats = teamSeats * subsPerSeat * AVG_SUB_COST
  const trimmedMonthlySeats = teamSeats * CORE_WORKSPACE_COST
  const monthlySeatSavings = Math.max(0, currentMonthlySeats - trimmedMonthlySeats)
  const annualSeatSavings = monthlySeatSavings * 12

  const cloud36MoTotal = (trimmedMonthlySeats + monthlyApiSpend) * 36
  const local36MoApiOffset = LOCAL_RIG_UPFRONT + LOCAL_RIG_MONTHLY_POWER * 36
  const cloudApi36Mo = monthlyApiSpend * 36
  const paybackMonths =
    monthlyApiSpend > LOCAL_RIG_MONTHLY_POWER
      ? Math.ceil(LOCAL_RIG_UPFRONT / (monthlyApiSpend - LOCAL_RIG_MONTHLY_POWER))
      : null

  let verdictTitle = 'Stay on 1 core cloud workspace + built-in suite AI'
  let verdictBadge = 'CLOUD WINS'
  let verdictTone = 'text-accent border-accent/40 bg-accent/5'
  let verdictDetail = `At $${monthlyApiSpend}/mo in API or batch usage, renting cloud beats buying a $${LOCAL_RIG_UPFRONT.toLocaleString()} local workstation over 36 months. Focus first on trimming overlapping seats to save $${annualSeatSavings.toLocaleString()}/yr.`

  if (privacyMode === 'strict') {
    verdictTitle = 'Buy a private local workstation or isolated VPC node'
    verdictBadge = 'PRIVACY OVERRIDE'
    verdictTone = 'text-fg border-fg/40 bg-surface'
    verdictDetail = `When legal, HR, or client contracts prohibit third-party cloud egress, a $${LOCAL_RIG_UPFRONT.toLocaleString()} 128GB local machine running open-weight models pays off in governance clarity from day one regardless of token volume.`
  } else if (monthlyApiSpend >= 150 && paybackMonths && paybackMonths <= 28) {
    verdictTitle = `Hybrid stack: 1 cloud seat + local rig (pays back in ~${paybackMonths} mo)`
    verdictBadge = 'LOCAL PAYS BACK'
    verdictTone = 'text-accent border-accent/40 bg-accent/5'
    verdictDetail = `Your $${monthlyApiSpend}/mo in continuous API loops costs $${cloudApi36Mo.toLocaleString()} over 36 months, surpassing a $${LOCAL_RIG_UPFRONT.toLocaleString()} local workstation in ~${paybackMonths} months. Keep frontier cloud for hard planning and route repetitive batch jobs locally.`
  }

  async function handleCopySummary() {
    const shareUrl = `https://agenticarchitect.ai/tools?seats=${teamSeats}&subs=${subsPerSeat}&api=${monthlyApiSpend}&privacy=${privacyMode}`
    const lines = [
      'Agentic Architect · AI Subscription & Local Break-Even Summary',
      `Team size: ${teamSeats} seat(s) · Current overlapping subscriptions: ${subsPerSeat}/person (~$${currentMonthlySeats.toLocaleString()}/mo)`,
      `Trimmed 1-workspace stack: ~$${trimmedMonthlySeats.toLocaleString()}/mo (saves ~$${annualSeatSavings.toLocaleString()}/year)`,
      `Monthly API / batch spend: $${monthlyApiSpend}/mo · Privacy rule: ${privacyMode === 'strict' ? 'Strict Zero-Cloud' : 'Business ZDR Cloud'}`,
      `Verdict: ${verdictTitle}`,
      `36-month cloud total (trimmed seats + API): $${cloud36MoTotal.toLocaleString()} · Local 128GB rig 36-mo cost: $${local36MoApiOffset.toLocaleString()}`,
      `Open this exact scenario: ${shareUrl}`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(lines)
      setCopied(true)
      trackFunnelEvent('demo_interacted', {
        slug: 'tools-breakeven',
        control: 'copy-summary',
      })
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Ignore clipboard restriction
    }
  }

  async function handleCopyShareLink() {
    const shareUrl = `https://agenticarchitect.ai/tools?seats=${teamSeats}&subs=${subsPerSeat}&api=${monthlyApiSpend}&privacy=${privacyMode}`
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedLink(true)
      trackFunnelEvent('demo_interacted', {
        slug: 'tools-breakeven',
        control: 'copy-share-link',
      })
      setTimeout(() => setCopiedLink(false), 2200)
    } catch {
      // Ignore clipboard restriction
    }
  }

  return (
    <section
      aria-label="AI Subscription and Local Break-Even Calculator"
      className="border border-border bg-surface divide-y divide-border"
    >
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
              Interactive Inputs
            </p>
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
              Model your current AI spend
            </h2>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="calc-seats" className="font-medium text-fg">
                Team size (active AI users)
              </label>
              <span className="font-mono font-semibold text-accent tabular-nums">
                {teamSeats} {teamSeats === 1 ? 'person' : 'people'}
              </span>
            </div>
            <input
              id="calc-seats"
              type="range"
              min={1}
              max={50}
              value={teamSeats}
              onChange={e => setTeamSeats(Number(e.target.value))}
              className="w-full accent-[#0D6E52] cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="calc-subs" className="font-medium text-fg">
                Paid AI subscriptions per person
              </label>
              <span className="font-mono font-semibold text-accent tabular-nums">
                {subsPerSeat} {subsPerSeat === 1 ? 'tool' : 'tools'} (~${subsPerSeat * AVG_SUB_COST}/mo)
              </span>
            </div>
            <input
              id="calc-subs"
              type="range"
              min={1}
              max={5}
              value={subsPerSeat}
              onChange={e => setSubsPerSeat(Number(e.target.value))}
              className="w-full accent-[#0D6E52] cursor-pointer"
            />
            <p className="text-xs text-muted">
              Include ChatGPT, Claude, standalone note-takers, and extra copywriting wrappers.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="calc-api" className="font-medium text-fg">
                Monthly automated API / batch workflow spend
              </label>
              <span className="font-mono font-semibold text-accent tabular-nums">
                ${monthlyApiSpend}/mo
              </span>
            </div>
            <input
              id="calc-api"
              type="range"
              min={0}
              max={500}
              step={10}
              value={monthlyApiSpend}
              onChange={e => setMonthlyApiSpend(Number(e.target.value))}
              className="w-full accent-[#0D6E52] cursor-pointer"
            />
            <p className="text-xs text-muted">
              Recurring background jobs, coding loops, or bulk document extraction across the team.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-fg">Data privacy boundary</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPrivacyMode('standard')}
                aria-pressed={privacyMode === 'standard'}
                className={`text-left p-3 border text-xs transition-colors cursor-pointer ${
                  privacyMode === 'standard'
                    ? 'border-fg bg-fg text-bg'
                    : 'border-border bg-bg text-fg hover:border-fg/40'
                }`}
              >
                <span className="block font-semibold">Business Cloud / ZDR</span>
                <span className={privacyMode === 'standard' ? 'text-bg/80' : 'text-muted'}>
                  Zero-training team plans or ZDR APIs allowed
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPrivacyMode('strict')}
                aria-pressed={privacyMode === 'strict'}
                className={`text-left p-3 border text-xs transition-colors cursor-pointer ${
                  privacyMode === 'strict'
                    ? 'border-fg bg-fg text-bg'
                    : 'border-border bg-bg text-fg hover:border-fg/40'
                }`}
              >
                <span className="block font-semibold">Strict Zero-Cloud</span>
                <span className={privacyMode === 'strict' ? 'text-bg/80' : 'text-muted'}>
                  Sensitive legal, HR, or client files stay offline
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6 border border-border bg-bg p-6">
          <div className="space-y-5">
            <div className={`border p-4 space-y-1.5 ${verdictTone}`}>
              <p className="font-mono text-[11px] font-semibold tracking-[0.06em]">
                RECOMMENDATION · {verdictBadge}
              </p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg leading-snug">
                {verdictTitle}
              </h3>
              <p className="text-xs text-muted leading-relaxed">{verdictDetail}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="border-t border-border pt-3 space-y-1">
                <p className="font-mono text-[11px] text-muted">CURRENT SEAT SPEND</p>
                <p className="font-mono text-2xl font-bold text-fg tabular-nums">
                  ${currentMonthlySeats.toLocaleString()}
                  <span className="text-xs font-normal text-muted">/mo</span>
                </p>
              </div>
              <div className="border-t border-border pt-3 space-y-1">
                <p className="font-mono text-[11px] text-accent">ANNUAL SAVINGS (1 WORKSPACE)</p>
                <p className="font-mono text-2xl font-bold text-accent tabular-nums">
                  ${annualSeatSavings.toLocaleString()}
                  <span className="text-xs font-normal text-muted">/yr</span>
                </p>
              </div>
              <div className="border-t border-border pt-3 space-y-1">
                <p className="font-mono text-[11px] text-muted">36-MO API SPEND</p>
                <p className="font-mono text-lg font-semibold text-fg tabular-nums">
                  ${cloudApi36Mo.toLocaleString()}
                </p>
              </div>
              <div className="border-t border-border pt-3 space-y-1">
                <p className="font-mono text-[11px] text-muted">128GB LOCAL RIG (36 MO)</p>
                <p className="font-mono text-lg font-semibold text-fg tabular-nums">
                  ${local36MoApiOffset.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="press-scale rounded bg-fg text-bg px-4 py-2 text-xs font-semibold hover:opacity-90 cursor-pointer"
              >
                {copied ? 'Copied CFO cut-list' : 'Copy 5-line CFO summary'}
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="press-scale rounded border border-border bg-surface text-fg px-3 py-2 text-xs font-medium hover:border-fg/50 cursor-pointer"
              >
                {copiedLink ? 'Link copied' : 'Copy shareable link'}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <Link
                href="/blog/which-ai-to-use-right-now"
                className="font-medium text-fg hover:text-accent underline underline-offset-3"
              >
                Subscription guide →
              </Link>
              <Link
                href="/blog/local-vs-cloud-inference"
                className="font-medium text-muted hover:text-fg underline underline-offset-3"
              >
                Hardware math →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
