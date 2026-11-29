'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type ReplyItem = {
  id: string
  channel: string
  postTitle: string
  postUrl: string
  authorName: string
  authorHandle: string
  authorContext: string
  commentBody: string
  draftReply: string
  status: string
}

type RadarItem = {
  id: string
  source: string
  sourceUrl: string
  format: string
  slug: string
  seoBlogTitle: string
  substackStoryTitle: string
  geoCitationAngle: string
  canonicalUrl: string
  mediumDevtoFrontmatter: string
  linkedinHook: string
}

type CalendarItem = {
  id: string
  date: string
  channel: string
  title: string
  targetUrl: string
  status: string
  draftText: string
}

type PeerThreadItem = {
  peer: string
  latestTitle: string
  url: string
  suggestedComments: {
    optionA: string
    optionB: string
    optionC: string
  }
}

const OWNER_BUYER_FUNNEL_PACKS = [
  {
    id: 'owner-li-bottleneck',
    channel: 'Audience 1 (Non-Technical Owners) · LinkedIn -> Free Live Build & Agentic Architect Lab',
    url: 'https://agenticarchitect.ai/academy',
    hookTitle: '90% of businesses do not need an autonomous AI agent. They need 1 clean automation.',
    copyBody:
      'Everyone is chasing complex autonomous agents right now. Here is what actually happens inside most businesses:\n\nFragile autonomous bots hallucinate on edge cases, need constant babysitting, and get turned off by week three.\n\nClean, owned business automations run every single day at 10x lower cost:\n- Pre-call prospect dossiers landing 30 mins before Zoom\n- Draft-first inbox triage (staged in Gmail Drafts, never blind auto-sends)\n- 5-day proposal follow-up tracking\n- Discovery calls extracted straight into scoped proposals & onboarding checklists\n\nComment WORKFLOW (or grab a free seat at https://agenticarchitect.ai/masterclass) to watch us wire an AI Chief of Staff live with zero coding.',
  },
  {
    id: 'fractional-caio-cto-note',
    channel: 'Audience 2 (Mid-Market & Tech Leaders) · Warm 2-Paragraph Fractional CAIO / AI CTO Note',
    url: 'https://agenticarchitect.ai/fractional-ai-cto',
    hookTitle: 'Subject: Fractional CAIO / AI CTO bench & Substack field notes',
    copyBody:
      'Hi [First Name],\n\nHope your quarter at [Company] is going smoothly. Quick personal note: I opened two part-time advisory seats through Agentic Architect serving mid-market and scaling teams as a Fractional Chief AI Officer / Fractional AI CTO (helping organizations move past scattered AI chat seats into governed, cost-predictable production workflows across Sales, Ops, and Engineering).\n\nI also publish weekly breakdowns on AI unit economics and practical business automations on Substack (https://agenticarchitectai.substack.com). Overview of the fractional practice is at https://agenticarchitect.ai/fractional-ai-cto if ever useful to you or another founder/COO in your circle.\n\nWarmly,\nSophia',
  },
  {
    id: 'corporate-demo-to-prod',
    channel: 'Audience 2 (COOs, Healthcare & L&D) · LinkedIn -> Fractional Leadership & Workshops',
    url: 'https://agenticarchitect.ai/fractional-ai-cto',
    hookTitle: '75% of companies bought AI seats. Fewer than 5% have governed production workflows.',
    copyBody:
      'Watched three mid-market teams hit the exact same wall this quarter: past the initial ChatGPT demo, stuck before real production. Two paid outside contractors $20K+ for undocumented webhook spaghetti; a CRM field changed six weeks later and nobody in-house knew how to edit it.\n\nMoving an organization from demos to EBITDA impact does not require a full-time executive hire: it takes clear SOP rules, draft-only external scopes, evaluation guardrails, and building directly inside your own accounts.\n\nPublished how we structure 2-week AI Architecture Diagnostics and Fractional CAIO / AI CTO oversight today (link in first comment).',
  },
]

const HN_REDDIT_LAUNCH_PACKS = [
  {
    id: 'hn-loop-eng-2026',
    target: 'Hacker News (Tue/Thu 7:00 AM ET) + r/ExperiencedDevs',
    url: 'https://agenticarchitect.ai/blog/loop-engineering',
    hnTitle:
      'Loop Engineering in Production: Isolated git worktrees, deterministic verifiers, and cost circuit breakers',
    hnFirstComment:
      'Author here. After auditing why so many coding and ops agent loops stall after week two (echoing the arXiv:2608.21884 survey of 2,853 repos), I wrote down the five invariants we enforce in production: isolated worktrees, external deterministic verifiers instead of self-critique prompts, nested inner/middle/outer loops, orchestrator-subagent routing (Neon/Hydrogen vs Kimi K3.1 Pro / DeepSeek V4.1 / local Qwen 3.8-27B), and a 35-line TypeScript dollar circuit breaker.',
  },
  {
    id: 'hn-512gb-nodes',
    target: 'r/LocalLLaMA + Hacker News',
    url: 'https://agenticarchitect.ai/blog/mac-studio-512gb-vs-dgx-spark',
    hnTitle:
      '512GB desk nodes in late 2026: M5 Ultra Mac Studio (1.2 TB/s) vs. DGX Spark (273 GB/s) vs. Ryzen AI Halo',
    hnFirstComment:
      'Put together a vendor-neutral bandwidth and amortization breakdown across M5 Ultra (512GB @ 1.2 TB/s), NVIDIA DGX Spark (128GB @ 273 GB/s), and 128GB Ryzen AI Max+ mini-PCs (HP Z2 Mini G1a, EVO-X2). Main takeaway: 512GB is a trap for dense 405B models (~4 tok/s), where it actually shines is keeping 300GB+ sparse MoE weights (MiniMax M3.1 Flash 501B/23B-active, Nemotron 3 Ultra) + huge KV caches pinned over Tailscale.',
  },
  {
    id: 'hn-openinstinct-audit',
    target: 'Hacker News + r/SelfHosted + r/netsec',
    url: 'https://agenticarchitect.ai/blog/instinct-ai-vs-tab-review',
    hnTitle:
      'Auditing texting and browser agents: Instinct and Tab vs. self-hosted MIT OpenInstinct',
    hnFirstComment:
      'Compared the OAuth scope, payment vault, and default training policies across consumer texting/browser agents (Instinct, Tab, Dots, Opera Neon) against the MIT-licensed OpenInstinct + OpenClaw stack. Keeping encrypted OAuth credentials and cookies completely outside the LLM context window inside per-user microVMs solves the core Gmail/Drive exfiltration risk.',
  },
]

export function StudioInbox({
  initialReplies,
  initialRadar,
  initialCalendar = [],
  initialPresence = [],
  requireAuth = false,
}: {
  initialReplies: ReplyItem[]
  initialRadar: RadarItem[]
  initialCalendar?: CalendarItem[]
  initialPresence?: PeerThreadItem[]
  requireAuth?: boolean
}) {
  const [unlocked, setUnlocked] = useState(!requireAuth)
  const [studioToken, setStudioToken] = useState('')
  const [githubPat, setGithubPat] = useState('')
  const [authError, setAuthError] = useState<string | null>(null)
  const [verifying, setVerifying] = useState(false)

  const [replies, setReplies] = useState<ReplyItem[]>(initialReplies)
  const [radar, setRadar] = useState<RadarItem[]>(initialRadar)
  const [calendar, setCalendar] = useState<CalendarItem[]>(initialCalendar)
  const [presence, setPresence] = useState<PeerThreadItem[]>(initialPresence)
  const [refreshing, setRefreshing] = useState(false)
  const [syncingComments, setSyncingComments] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Browser MDX Publisher state (zero local npm)
  const [postTitle, setPostTitle] = useState('')
  const [postDesc, setPostDesc] = useState('')
  const [postTrack, setPostTrack] = useState<'engineering' | 'models-rigs' | 'small-business'>(
    'engineering',
  )
  const [postBody, setPostBody] = useState('')
  const [publishMode, setPublishMode] = useState<'pr' | 'main'>('pr')
  const [publishing, setPublishing] = useState(false)
  const [publishResult, setPublishResult] = useState<string | null>(null)
  const [dispatchStatus, setDispatchStatus] = useState<string | null>(null)
  const [crosspostSlug, setCrosspostSlug] = useState('ai-back-office')
  const [crosspostLive, setCrosspostLive] = useState(false)

  // Situational Human-Voice Drafting Desk state
  const [sitMode, setSitMode] = useState<'reply' | 'news' | 'inquiry'>('reply')
  const [sitName, setSitName] = useState('Joshua Miller')
  const [sitComment, setSitComment] = useState(
    'People stop reading what they approve when volume is high. Rung 2 needs a practice behind it.',
  )
  const [sitHeadline, setSitHeadline] = useState('Enterprise AI Seat Compression vs Smart Routing')
  const [sitTake, setSitTake] = useState('')
  const [sitCompany, setSitCompany] = useState('Northstar Ops')
  const [sitBottleneck, setSitBottleneck] = useState('turning manual client prep into a draft-first workflow')
  const [sitOutput, setSitOutput] = useState<Record<string, unknown> | null>(null)
  const [sitLoading, setSitLoading] = useState(false)

  function buildAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (studioToken.trim()) headers['x-studio-token'] = studioToken.trim()
    if (githubPat.trim()) headers['x-github-pat'] = githubPat.trim()
    return headers
  }

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault()
    setVerifying(true)
    setAuthError(null)
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({ action: 'verify-auth' }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAuthError(data.error || 'Could not verify credentials.')
        return
      }
      if (Array.isArray(data.replies)) setReplies(data.replies)
      if (Array.isArray(data.radar?.items)) setRadar(data.radar.items)
      if (Array.isArray(data.calendar)) setCalendar(data.calendar)
      if (Array.isArray(data.presence?.peerThreads)) setPresence(data.presence.peerThreads)
      setUnlocked(true)
    } catch {
      setAuthError('Network error verifying credentials.')
    } finally {
      setVerifying(false)
    }
  }

  async function handleSyncSubstackComments() {
    setSyncingComments(true)
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({
          action: 'sync-substack-comments',
          commitToGitHub: Boolean(githubPat.trim()),
        }),
      })
      const data = await res.json()
      if (Array.isArray(data.replies)) setReplies(data.replies)
    } finally {
      setSyncingComments(false)
    }
  }

  async function handleRefreshRadar() {
    setRefreshing(true)
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({ action: 'refresh-radar', commitToGitHub: Boolean(githubPat.trim()) }),
      })
      const data = await res.json()
      if (data.radar?.items) setRadar(data.radar.items)
    } finally {
      setRefreshing(false)
    }
  }

  async function handleApproveReply(item: ReplyItem) {
    try {
      await navigator.clipboard.writeText(item.draftReply)
      setCopiedId(item.id)
    } catch {
      // Clipboard optional in headless tests
    }
    const res = await fetch('/api/studio', {
      method: 'POST',
      headers: buildAuthHeaders(),
      body: JSON.stringify({
        action: 'update-reply',
        id: item.id,
        status: 'approved',
        draftReply: item.draftReply,
      }),
    })
    const data = await res.json()
    if (data.replies) setReplies(data.replies)
  }

  async function handlePublishPost(e: React.FormEvent) {
    e.preventDefault()
    setPublishing(true)
    setPublishResult(null)
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({
          action: 'publish-mdx',
          title: postTitle,
          description: postDesc,
          track: postTrack,
          content: postBody,
          publishMode,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setPublishResult(`Error: ${data.error || 'Failed to publish'}`)
        return
      }
      if (data.prUrl) {
        setPublishResult(`Opened 1-Click GitHub PR: ${data.prUrl}`)
      } else if (data.liveUrl) {
        setPublishResult(`Committed straight to main! Deploying live: ${data.liveUrl}`)
      } else if (data.savedLocal) {
        setPublishResult(`Saved ${data.savedLocal} locally.`)
      }
      setPostTitle('')
      setPostDesc('')
      setPostBody('')
    } finally {
      setPublishing(false)
    }
  }

  async function handleTriggerCloudRadar(topicTitle?: string) {
    setDispatchStatus('Triggering GitHub Actions workflow...')
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({ action: 'trigger-weekly-workflow', topicTitle }),
      })
      const data = await res.json()
      if (!res.ok) {
        setDispatchStatus(data.error || 'Open GitHub Actions tab to click Run Workflow.')
        return
      }
      setDispatchStatus(`Triggered cloud workflow! View PR/run at ${data.actionsUrl}`)
    } catch {
      setDispatchStatus('Could not reach GitHub API.')
    }
  }

  async function handleTriggerCrosspost() {
    setDispatchStatus(`Dispatching zero-ban official cross-post for "${crosspostSlug}"...`)
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({
          action: 'trigger-crosspost-workflow',
          slug: crosspostSlug,
          platforms: 'all',
          dryRun: !crosspostLive,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setDispatchStatus(data.error || 'Open GitHub Actions to run Official Cross-Post.')
        return
      }
      setDispatchStatus(
        `Dispatched ${crosspostLive ? 'LIVE official API syndication' : 'dry-run pack build'}! View run at ${data.actionsUrl}`,
      )
    } catch {
      setDispatchStatus('Could not reach GitHub API.')
    }
  }

  function prefillComposerFromRadar(item: RadarItem) {
    setPostTitle(item.seoBlogTitle)
    setPostDesc(item.geoCitationAngle)
    setPostBody(
      `## Context & What We Tested\n\nWrite your measured notes on **${item.seoBlogTitle}** here.\n\n| Dimension | Measured Result | Notes |\n|---|---|---|\n| Setup Time | 15 mins | Plain markdown + scoped config |\n| Monthly Run-Rate | $0 to $20/mo | Compared at 1,000 runs |\n| Security / Data Boundary | Scoped | Zero raw credentials in prompt |\n| Verdict | Production-ready | Gate behind deterministic verifier |\n`,
    )
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleGenerateSituation() {
    setSitLoading(true)
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({
          action: 'draft-situation',
          situation: sitMode,
          name: sitName,
          comment: sitComment,
          headline: sitHeadline,
          take: sitTake,
          company: sitCompany,
          bottleneck: sitBottleneck,
        }),
      })
      const data = await res.json()
      if (data.draft) setSitOutput(data.draft)
    } finally {
      setSitLoading(false)
    }
  }

  function updateDraftText(id: string, value: string) {
    setReplies(prev => prev.map(r => (r.id === id ? { ...r, draftReply: value } : r)))
  }

  async function copyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(key)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      // ignore
    }
  }

  if (!unlocked) {
    return (
      <Card className="max-w-xl p-6 md:p-8 space-y-5 bg-surface">
        <div className="space-y-1.5">
          <Badge variant="online">Zero-NPM Browser Access</Badge>
          <h2 className="text-xl font-bold text-fg pt-1">Unlock Cloud Operator Studio</h2>
          <p className="text-sm text-muted leading-relaxed">
            Sign in from any laptop or phone using either a Fine-Grained GitHub Personal Access
            Token scoped to <code className="font-mono text-fg">owner/agentic-architecture</code>{' '}
            (Contents + Pull Requests + Actions) or your <code className="font-mono text-fg">STUDIO_ACCESS_TOKEN</code>.
          </p>
        </div>

        <form onSubmit={handleUnlock} className="space-y-4">
          <div className="space-y-1">
            <label className="font-mono text-xs font-semibold text-fg block">
              GitHub Fine-Grained Token (Recommended: enables 1-click browser commits &amp; PRs)
            </label>
            <input
              type="password"
              value={githubPat}
              onChange={e => setGithubPat(e.target.value)}
              placeholder="github_pat_..."
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-fg focus:border-accent focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="font-mono text-xs font-semibold text-muted block">
              Or Cloudflare Studio Passcode (STUDIO_ACCESS_TOKEN, optional)
            </label>
            <input
              type="password"
              value={studioToken}
              onChange={e => setStudioToken(e.target.value)}
              placeholder="Optional passcode..."
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-fg focus:border-accent focus:outline-none"
            />
          </div>

          {authError && <p className="text-xs font-semibold text-red-600">{authError}</p>}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={verifying}
              className="rounded-md bg-fg px-4 py-2.5 text-xs font-medium text-bg hover:opacity-90 cursor-pointer"
            >
              {verifying ? 'Verifying Repo Access...' : 'Unlock Cloud Studio'}
            </button>
            <a
              href="/blog"
              className="text-xs font-medium text-muted hover:text-fg underline underline-offset-3"
            >
              Return to Writing
            </a>
          </div>
        </form>
      </Card>
    )
  }

  return (
    <div className="space-y-12">
      {/* Quick Cloud Links Bar */}
      <Card className="p-4 bg-surface flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <a href="/keystatic" className="text-fg hover:text-accent underline underline-offset-3">
            Keystatic Visual Editor (/keystatic)
          </a>
          <a
            href="https://agenticarchitectai.substack.com/publish/posts"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-accent underline underline-offset-3"
          >
            Substack Queue
          </a>
          <a
            href="https://medium.com/p/import"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-accent underline underline-offset-3"
          >
            Medium Canonical Import
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={crosspostSlug}
            onChange={e => setCrosspostSlug(e.target.value)}
            aria-label="Post slug for official API cross-post"
            placeholder="ai-back-office"
            className="w-36 rounded-md border border-border bg-white px-2.5 py-1.5 font-mono text-xs text-fg"
          />
          <label className="inline-flex items-center gap-1 text-[11px] font-mono text-muted cursor-pointer">
            <input
              type="checkbox"
              checked={crosspostLive}
              onChange={e => setCrosspostLive(e.target.checked)}
            />
            <span>Live API</span>
          </label>
          <button
            type="button"
            onClick={handleTriggerCrosspost}
            className="rounded-md bg-fg px-3 py-1.5 text-xs font-medium text-bg hover:opacity-90 cursor-pointer"
          >
            Official Cross-Post
          </button>
          <button
            type="button"
            onClick={() => handleTriggerCloudRadar()}
            className="rounded-md border border-border bg-white px-3 py-1.5 text-xs font-medium text-fg hover:border-fg/45 cursor-pointer"
          >
            Run Cloud Weekly Radar PR
          </button>
        </div>
      </Card>

      {dispatchStatus && (
        <p className="text-xs font-mono text-online bg-surface border border-border rounded-lg p-3">
          {dispatchStatus}
        </p>
      )}

      {/* 0. Browser MDX Post & PR Publisher (Zero NPM) */}
      <section className="space-y-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            0. Zero-NPM Browser CMS
          </p>
          <h2 className="text-xl font-bold text-fg">
            Write &amp; Publish Playbooks Straight From Your Browser
          </h2>
          <p className="text-xs text-muted mt-0.5">
            Opens a 1-click-mergeable GitHub Pull Request (or commits straight to main),
            automatically building manifests, recompiling The Sovereign Stack, deploying to
            Cloudflare Workers, and pinging IndexNow.
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handlePublishPost} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">
                  Article Title
                </label>
                <input
                  type="text"
                  required
                  value={postTitle}
                  onChange={e => setPostTitle(e.target.value)}
                  placeholder="e.g., Benchmarking Qwen 3.8-27B vs. Neon on 50 Real PR Reviews"
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg focus:border-accent focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">Track</label>
                <select
                  value={postTrack}
                  onChange={e =>
                    setPostTrack(
                      e.target.value as 'engineering' | 'models-rigs' | 'small-business',
                    )
                  }
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg focus:border-accent focus:outline-none"
                >
                  <option value="engineering">Engineering Deep Dives</option>
                  <option value="models-rigs">Models, Tailscale &amp; Rigs</option>
                  <option value="small-business">Owner Playbooks &amp; Workflows</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs font-semibold text-fg block">
                1-Sentence SEO / GEO Description
              </label>
              <input
                type="text"
                required
                value={postDesc}
                onChange={e => setPostDesc(e.target.value)}
                placeholder="Concise summary with measured benchmarks and unit economics..."
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg focus:border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs font-semibold text-fg block">
                Markdown / MDX Body
              </label>
              <textarea
                rows={7}
                required
                value={postBody}
                onChange={e => setPostBody(e.target.value)}
                placeholder="Write plain Markdown with tables, code blocks, and links..."
                className="w-full rounded-lg border border-border bg-white p-3 font-mono text-xs text-fg focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4 text-xs">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="publishMode"
                    checked={publishMode === 'pr'}
                    onChange={() => setPublishMode('pr')}
                  />
                  <span>Open 1-Click GitHub PR (Review First)</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="publishMode"
                    checked={publishMode === 'main'}
                    onChange={() => setPublishMode('main')}
                  />
                  <span>Publish Straight to Live Site (main)</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={publishing}
                className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
              >
                {publishing
                  ? 'Committing to GitHub...'
                  : publishMode === 'pr'
                    ? 'Create 1-Click Draft PR →'
                    : 'Publish Live Now →'}
              </button>
            </div>

            {publishResult && (
              <p className="text-xs font-mono text-online bg-surface border border-border rounded-lg p-3">
                {publishResult}
              </p>
            )}
          </form>
        </Card>
      </section>

      {/* 0B. Situational Human-Voice Drafting & Substack Presence Desk */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              0B. Situational Drafting Desk (Zero Robotic Openers)
            </p>
            <h2 className="text-xl font-bold text-fg">
              Draft Peer Replies, Substack Notes &amp; Warm Scoping Follow-Ups
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['reply', '1. Reader Reply (Options A/B/C)'],
                ['news', '2. News -> Note + Cold Open + LI'],
                ['inquiry', '3. Warm 20-Min Scoping Note'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSitMode(key)
                  setSitOutput(null)
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium border cursor-pointer ${
                  sitMode === key
                    ? 'bg-fg text-bg border-fg'
                    : 'bg-white text-muted border-border hover:text-fg'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <Card className="p-6 space-y-4">
          {sitMode === 'reply' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">
                  Commenter Name
                </label>
                <input
                  type="text"
                  value={sitName}
                  onChange={e => setSitName(e.target.value)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">
                  Reader Comment (Substack or LinkedIn)
                </label>
                <input
                  type="text"
                  value={sitComment}
                  onChange={e => setSitComment(e.target.value)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                />
              </div>
            </div>
          )}

          {sitMode === 'news' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">
                  News / Model Release Headline
                </label>
                <input
                  type="text"
                  value={sitHeadline}
                  onChange={e => setSitHeadline(e.target.value)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">
                  Optional 1-Sentence Take
                </label>
                <input
                  type="text"
                  value={sitTake}
                  onChange={e => setSitTake(e.target.value)}
                  placeholder="Leave blank for default workflow unit-economics angle..."
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                />
              </div>
            </div>
          )}

          {sitMode === 'inquiry' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">Name</label>
                <input
                  type="text"
                  value={sitName}
                  onChange={e => setSitName(e.target.value)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">Company</label>
                <input
                  type="text"
                  value={sitCompany}
                  onChange={e => setSitCompany(e.target.value)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-xs font-semibold text-fg block">Bottleneck</label>
                <input
                  type="text"
                  value={sitBottleneck}
                  onChange={e => setSitBottleneck(e.target.value)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                />
              </div>
            </div>
          )}

          <div>
            <button
              type="button"
              onClick={handleGenerateSituation}
              disabled={sitLoading}
              className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
            >
              {sitLoading ? 'Drafting in Human Voice...' : 'Generate Human-Voice Drafts →'}
            </button>
          </div>

          {sitOutput && sitOutput.situation === 'reply' && Boolean(sitOutput.options) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {Object.entries(sitOutput.options as Record<string, string>).map(([k, val]) => (
                <div
                  key={k}
                  className="rounded-lg border border-border bg-surface p-3.5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] font-semibold uppercase text-accent">{k}</p>
                    <p className="text-xs text-fg whitespace-pre-line leading-relaxed">{val}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(`sit-${k}`, val)}
                    className="rounded border border-border bg-white px-2.5 py-1 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
                  >
                    {copiedId === `sit-${k}` ? 'Copied!' : `Copy ${k}`}
                  </button>
                </div>
              ))}
            </div>
          )}

          {sitOutput && sitOutput.situation === 'news' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {(
                [
                  ['substackNote', 'Substack Note'],
                  ['newsletterColdOpen', 'Issue Cold Open'],
                  ['linkedinPost', 'LinkedIn Post'],
                ] as const
              ).map(([field, label]) => {
                const text = String(sitOutput[field] || '')
                return (
                  <div
                    key={field}
                    className="rounded-lg border border-border bg-surface p-3.5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] font-semibold uppercase text-accent">
                        {label}
                      </p>
                      <p className="text-xs text-fg whitespace-pre-line leading-relaxed">{text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(`sit-${field}`, text)}
                      className="rounded border border-border bg-white px-2.5 py-1 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
                    >
                      {copiedId === `sit-${field}` ? 'Copied!' : `Copy ${label}`}
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {sitOutput && sitOutput.situation === 'inquiry' && (
            <div className="rounded-lg border border-border bg-surface p-4 space-y-2">
              <p className="font-mono text-xs font-semibold text-fg">
                Subject: {String(sitOutput.subject || '')}
              </p>
              <p className="text-xs text-fg whitespace-pre-line leading-relaxed">
                {String(sitOutput.body || '')}
              </p>
              <button
                type="button"
                onClick={() => copyText('sit-inquiry', String(sitOutput.body || ''))}
                className="rounded border border-border bg-white px-3 py-1.5 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
              >
                {copiedId === 'sit-inquiry' ? 'Copied Email Body!' : 'Copy Follow-Up Email'}
              </button>
            </div>
          )}
        </Card>
      </section>

      {/* 1. Comment & Inbound Approval Queue */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              1. Incoming Substack &amp; Reader Comments
            </p>
            <h2 className="text-xl font-bold text-fg">Comment &amp; Inbound Reply Queue</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSyncSubstackComments}
              disabled={syncingComments}
              className="rounded-lg border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
            >
              {syncingComments ? 'Syncing Substack...' : 'Pull Live Substack Comments ↻'}
            </button>
            <Badge variant="online">
              {replies.filter(r => r.status === 'pending_approval').length} Pending ·{' '}
              {replies.length} Tracked
            </Badge>
          </div>
        </div>

        <div className="space-y-4">
          {replies.map(item => (
            <Card key={item.id} className="p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-fg">
                    {item.authorName}{' '}
                    <span className="font-mono text-xs font-normal text-muted">
                      ({item.authorHandle})
                    </span>
                  </p>
                  <p className="text-xs text-muted">{item.authorContext}</p>
                </div>
                <Badge variant={item.status === 'approved' ? 'online' : 'rig'}>
                  {item.status === 'approved' ? 'Approved' : 'Needs Your OK'}
                </Badge>
              </div>

              <div className="rounded-lg bg-surface border border-border p-3.5 text-sm text-fg">
                <p className="font-mono text-[11px] text-muted mb-1">On: {item.postTitle}</p>
                &ldquo;{item.commentBody}&rdquo;
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-semibold text-fg block">
                  Drafted Reply (Edit freely before approving)
                </label>
                <textarea
                  rows={3}
                  value={item.draftReply}
                  onChange={e => updateDraftText(item.id, e.target.value)}
                  className="w-full rounded-lg border border-border bg-white p-3 text-sm text-fg focus:border-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleApproveReply(item)}
                  className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                >
                  {copiedId === item.id ? 'Approved & Copied!' : 'Approve & Copy Reply'}
                </button>
                <a
                  href={item.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  Open Substack Thread →
                </a>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 1B. Upcoming Scheduled Posts & Editorial Calendar + Weekday Peer Presence */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              1B. Future Posts &amp; Editorial Schedule
            </p>
            <h2 className="text-xl font-bold text-fg">
              Upcoming Substack Issues, Notes &amp; LinkedIn Queue ({calendar.length})
            </h2>
          </div>
          <a
            href="https://agenticarchitectai.substack.com/publish/posts"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-accent hover:underline"
          >
            Open Substack Drafts &amp; Scheduled →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {calendar.map(item => (
            <Card key={item.id} className="p-5 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-accent">
                    {item.date} · {item.channel}
                  </span>
                  <Badge variant="tag">{item.status}</Badge>
                </div>
                <h3 className="text-sm font-bold text-fg leading-snug">{item.title}</h3>
                <p className="text-xs text-muted whitespace-pre-line bg-surface border border-border rounded p-3 leading-relaxed">
                  {item.draftText}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => copyText(`cal-${item.id}`, item.draftText)}
                  className="rounded-md bg-fg px-3 py-1.5 text-xs font-medium text-bg hover:opacity-90 cursor-pointer"
                >
                  {copiedId === `cal-${item.id}` ? 'Copied Draft!' : 'Copy Ready Draft'}
                </button>
                <a
                  href={item.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-muted hover:text-fg underline underline-offset-3"
                >
                  Canonical Page →
                </a>
              </div>
            </Card>
          ))}
        </div>

        {presence.length > 0 && (
          <Card className="p-5 bg-surface space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-online">
                Weekday 7:15 AM Peer Presence Queue (Auto-Synced)
              </p>
              <span className="text-xs text-muted">
                Comment early on 2 peer threads/day to grow Substack subscribers
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {presence.map(thread => (
                <div
                  key={thread.url || thread.peer}
                  className="rounded-lg border border-border bg-white p-3.5 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-semibold text-accent">{thread.peer}</p>
                    <a
                      href={thread.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-fg hover:underline block"
                    >
                      {thread.latestTitle} →
                    </a>
                    <p className="text-xs text-muted whitespace-pre-line pt-1 leading-relaxed">
                      {thread.suggestedComments.optionB}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(`peer-${thread.peer}`, thread.suggestedComments.optionB)}
                    className="rounded border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg hover:border-fg/40 cursor-pointer"
                  >
                    {copiedId === `peer-${thread.peer}` ? 'Copied Peer Reply!' : 'Copy Peer Comment'}
                  </button>
                </div>
              ))}
            </div>
          </Card>
        )}
      </section>

      {/* 2. Trend, Tool Review & SEO/GEO Radar */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              2. Anti-Cannibalization Content Engine
            </p>
            <h2 className="text-xl font-bold text-fg">
              Weekly Trend, Hardware &amp; Loop Engineering Briefs
            </h2>
          </div>
          <button
            type="button"
            onClick={handleRefreshRadar}
            disabled={refreshing}
            className="rounded-lg border border-border bg-white px-4 py-2 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
          >
            {refreshing ? 'Pulling Live Signals...' : 'Pull Fresh Live Signals ↻'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {radar.map(item => (
            <Card key={item.id} className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted">{item.source}</span>
                <Badge variant="tag">{item.format}</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-border bg-surface p-3.5 space-y-1">
                  <p className="font-mono text-[11px] font-semibold text-accent uppercase">
                    1. Website SEO Title (Ranks on Google)
                  </p>
                  <p className="text-sm font-bold text-fg">{item.seoBlogTitle}</p>
                  <p className="text-xs text-muted pt-1">
                    <strong>GEO Citation Hook:</strong> {item.geoCitationAngle}
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-surface p-3.5 space-y-1">
                  <p className="font-mono text-[11px] font-semibold text-online uppercase">
                    2. Substack Story Headline (Zero SERP Cannibalization)
                  </p>
                  <p className="text-sm font-bold text-fg">{item.substackStoryTitle}</p>
                  <p className="text-xs text-muted pt-1">
                    Links readers back to canonical:{' '}
                    <code className="font-mono">{item.canonicalUrl}</code>
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-white p-3.5 space-y-1.5">
                <p className="font-mono text-[11px] font-semibold text-muted uppercase">
                  3. Plain-Spoken LinkedIn Post Draft
                </p>
                <p className="text-xs text-fg whitespace-pre-line leading-relaxed">
                  {item.linkedinHook}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => prefillComposerFromRadar(item)}
                  className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                >
                  Load Into Browser Editor ↑
                </button>
                <button
                  type="button"
                  onClick={() => copyText(`li-${item.id}`, item.linkedinHook)}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
                >
                  {copiedId === `li-${item.id}` ? 'Copied LinkedIn Draft!' : 'Copy LinkedIn Draft'}
                </button>
                <button
                  type="button"
                  onClick={() => copyText(`canon-${item.id}`, item.mediumDevtoFrontmatter)}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
                >
                  {copiedId === `canon-${item.id}`
                    ? 'Copied Canonical Header!'
                    : 'Copy Medium/Dev.to Canonical Header'}
                </button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Non-Technical Owner & Corporate Buyer Attraction Packs */}
      <section className="space-y-4">
        <Card className="p-5 bg-surface space-y-2 border-border">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-online">
              90-Minute Weekly Distribution Cadence (Zero Scraper Risk)
            </p>
            <Badge variant="tag">70% Owner Courses/Sprints · 30% Fractional CAIO/CTO</Badge>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs text-muted pt-1">
            <li><strong className="text-fg">Mon (10m):</strong> Review Gmail Weekday Radar draft &amp; engage 3 Substack threads.</li>
            <li><strong className="text-fg">Tue (35m):</strong> Publish 1 playbook on site + native LinkedIn breakdown.</li>
            <li><strong className="text-fg">Wed (25m):</strong> Send Substack story issue + 1-click Official Cross-Post (+24h canonical).</li>
            <li><strong className="text-fg">Thu (20m):</strong> Send 3 warm 2-paragraph Fractional CAIO/CTO or Founder notes.</li>
          </ul>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              3. Owner Bottleneck &amp; Corporate Buyer Attraction
            </p>
            <h2 className="text-xl font-bold text-fg">
              Ready-to-Send Workshop Hooks, Podcast Pitches &amp; Corporate Posts
            </h2>
          </div>
          <Badge variant="online">Courses · Custom Sprints · Corporate Labs</Badge>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {OWNER_BUYER_FUNNEL_PACKS.map(pack => (
            <Card key={pack.id} className="p-6 space-y-3 border-blue-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-accent font-semibold">{pack.channel}</span>
                <a
                  href={pack.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent hover:underline"
                >
                  {pack.url.replace('https://agenticarchitect.ai', '')} →
                </a>
              </div>
              <p className="text-sm font-bold text-fg">{pack.hookTitle}</p>
              <p className="text-xs text-fg whitespace-pre-line bg-surface border border-border rounded-lg p-3.5 leading-relaxed">
                {pack.copyBody}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => copyText(`owner-${pack.id}`, pack.copyBody)}
                  className="rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                >
                  {copiedId === `owner-${pack.id}` ? 'Copied Buyer Script!' : 'Copy Full Script / Pitch'}
                </button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. OSS, Hardware & Hacker News Launch Queue (30% Technical Authority Moat) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-online">
              4. Builder &amp; Backlink Moat (30% Domain Authority)
            </p>
            <h2 className="text-xl font-bold text-fg">
              Ready-to-Post Hacker News &amp; r/LocalLLaMA Launch Packs
            </h2>
          </div>
          <Badge variant="rig">Builds Domain Rating so Buyer Pages Rank #1</Badge>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {HN_REDDIT_LAUNCH_PACKS.map(pack => (
            <Card key={pack.id} className="p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted">{pack.target}</span>
                <a
                  href={pack.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent hover:underline"
                >
                  {pack.url.replace('https://agenticarchitect.ai', '')} →
                </a>
              </div>
              <p className="text-sm font-bold text-fg">HN Title: {pack.hnTitle}</p>
              <p className="text-xs text-muted bg-surface border border-border rounded-lg p-3 leading-relaxed">
                <strong>First-Comment Technical Context:</strong> {pack.hnFirstComment}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => copyText(`hn-t-${pack.id}`, pack.hnTitle)}
                  className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
                >
                  {copiedId === `hn-t-${pack.id}` ? 'Copied HN Title!' : 'Copy HN Title'}
                </button>
                <button
                  type="button"
                  onClick={() => copyText(`hn-c-${pack.id}`, pack.hnFirstComment)}
                  className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                >
                  {copiedId === `hn-c-${pack.id}` ? 'Copied First Comment!' : 'Copy HN First Comment'}
                </button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
