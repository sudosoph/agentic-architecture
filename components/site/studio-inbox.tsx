'use client'

import { useEffect, useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StudioVisualLab } from '@/components/site/studio-visual-lab'
import {
  buildOmnichannelPack,
  postToRepurposeInput,
  sanitizeRepurposeInput,
  topicToRepurposeInput,
  type DiscoverableTopic,
  type RepurposeInput,
} from '@/lib/studio-repurposer'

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

type PostSummary = {
  slug: string
  title: string
  description: string
  track: string
  briefing: string[]
}

type ConfiguredChannels = {
  github?: boolean
  linkedin?: boolean
  bluesky?: boolean
  devto?: boolean
  hashnode?: boolean
  webhook?: boolean
  llm?: boolean
  githubActionsDispatch?: boolean
}

type StudioTab = 'repurpose' | 'visuals' | 'publish' | 'discoverable'

const DISCOVERABLE_WEEKLY_HABITS = [
  {
    engine: '1. Search (Intent & AI Citation)',
    subtitle: 'Compounds every month as buyers search Google, YouTube, and AI engines for comparisons.',
    items: [
      { id: 'search-essay', label: 'Publish 1 entity-rich benchmark or tool-comparison essay on agenticarchitect.ai' },
      { id: 'search-syndicate', label: 'Syndicate canonical link (+24h grace window) to Dev.to, Hashnode, or Medium Import' },
    ],
  },
  {
    engine: '2. Attention (Infographics & Faceless Motion)',
    subtitle: 'Stops the scroll on LinkedIn, X, Bluesky, and Shorts with zero talking-head camera setup.',
    items: [
      { id: 'attn-carousel', label: 'Post 2 swipeable 6-slide LinkedIn PDF carousels or 4:5 Benchmark Infographics' },
      { id: 'attn-video', label: 'Post 2 faceless 16-second Conceptual Motion Videos (benchmark shift -> workflow reroute)' },
      { id: 'attn-notes', label: 'Drop 4 short practitioner observations across Substack Notes, X, and Bluesky' },
    ],
  },
  {
    engine: '3. Word of Mouth (Slack & Peer Shares)',
    subtitle: 'Makes CTOs, COOs, and engineers paste your routing diagrams into internal team channels.',
    items: [
      { id: 'wom-slack', label: 'Include 1 screenshot-ready Before -> After Workflow Reroute card in this week’s flagship post' },
      { id: 'wom-community', label: 'Share 1 zero-link native benchmark breakdown on Reddit or Hacker News' },
      { id: 'wom-peers', label: 'Leave 10 substantive peer comments on mid-sized Substack and LinkedIn threads' },
    ],
  },
]

const PILLAR_FILTERS = [
  { key: 'all', label: 'All 25 Topics' },
  { key: 'benchmark-reroutes', label: 'Benchmark Surprises' },
  { key: 'teardowns', label: 'Stack Teardowns' },
  { key: 'blueprints', label: 'Steal My Workflow' },
  { key: 'executive', label: 'Executive Reality' },
  { key: 'engineering', label: 'Applied Engineering' },
] as const

export function StudioInbox({
  initialReplies,
  initialRadar,
  initialCalendar = [],
  initialPresence = [],
  initialTopics = [],
  initialPosts = [],
  requireAuth = false,
}: {
  initialReplies: ReplyItem[]
  initialRadar: RadarItem[]
  initialCalendar?: CalendarItem[]
  initialPresence?: PeerThreadItem[]
  initialTopics?: DiscoverableTopic[]
  initialPosts?: PostSummary[]
  requireAuth?: boolean
}) {
  const [unlocked, setUnlocked] = useState(!requireAuth)
  const [studioToken, setStudioToken] = useState('')
  const [githubPat, setGithubPat] = useState('')
  const [authError, setAuthError] = useState<string | null>(null)
  const [verifying, setVerifying] = useState(false)

  const [activeTab, setActiveTab] = useState<StudioTab>('repurpose')
  const [channels, setChannels] = useState<ConfiguredChannels>({})
  const [replies, setReplies] = useState<ReplyItem[]>(initialReplies)
  const [radar, setRadar] = useState<RadarItem[]>(initialRadar)
  const [calendar, setCalendar] = useState<CalendarItem[]>(initialCalendar)
  const [presence, setPresence] = useState<PeerThreadItem[]>(initialPresence)
  const [topics, setTopics] = useState<DiscoverableTopic[]>(initialTopics)
  const [posts, setPosts] = useState<PostSummary[]>(initialPosts)

  // Source selection in Tab 1
  const [sourceMode, setSourceMode] = useState<'topics' | 'posts' | 'custom' | 'cms'>('topics')
  const [pillarFilter, setPillarFilter] = useState<string>('all')
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopics[0]?.id || 'topic-01')
  const [selectedPostSlug, setSelectedPostSlug] = useState<string>(
    initialPosts[0]?.slug || 'why-team-ai-trainings-fail-and-what-sticks',
  )
  const [includeInlineLinkedinUrl, setIncludeInlineLinkedinUrl] = useState(false)
  const [topicStatuses, setTopicStatuses] = useState<
    Record<string, 'ready' | 'drafting' | 'published'>
  >({})

  // Custom Benchmark Surprise -> Workflow Reroute state
  const [customTitle, setCustomTitle] = useState(
    'Gemini 4 Neon vs. OpenAI: Why I Rerouted My Extraction Layer Today',
  )
  const [customMetric, setCustomMetric] = useState('Structured Tool & Schema Pass Rate (%)')
  const [customWinnerName, setCustomWinnerName] = useState('Gemini 4 Neon')
  const [customWinnerScore, setCustomWinnerScore] = useState(94)
  const [customWinnerCost, setCustomWinnerCost] = useState('$0.38 / 1k runs')
  const [customRunnerName, setCustomRunnerName] = useState('OpenAI GPT-5.5')
  const [customRunnerScore, setCustomRunnerScore] = useState(91)
  const [customRunnerCost, setCustomRunnerCost] = useState('$1.05 / 1k runs')
  const [customSurprise, setCustomSurprise] = useState(
    'Neon quietly cleared higher strict JSON schema adherence at 64% lower cost per 1,000 runs.',
  )
  const [customBefore, setCustomBefore] = useState(
    'Every planning and structured extraction step hit one expensive frontier endpoint.',
  )
  const [customAfter, setCustomAfter] = useState(
    'Frontier planner stays on ambiguous architecture; high-volume extraction moved to Neon behind a Zod check.',
  )
  const [customImpact, setCustomImpact] = useState('64% lower API spend with zero schema regressions.')
  const [customTakeaways, setCustomTakeaways] = useState(
    'Pull 30 real historical inputs from your highest-volume step.\nTest the challenger model behind a strict JSON validator.\nSwap the workhorse extraction layer first and keep human sign-off on sends.',
  )

  // Browser MDX Publisher state
  const [postTitle, setPostTitle] = useState('')
  const [postDesc, setPostDesc] = useState('')
  const [postTrack, setPostTrack] = useState<'engineering' | 'models-rigs' | 'small-business'>(
    'models-rigs',
  )
  const [postBody, setPostBody] = useState('')
  const [publishMode, setPublishMode] = useState<'pr' | 'main'>('pr')
  const [publishing, setPublishing] = useState(false)
  const [publishResult, setPublishResult] = useState<string | null>(null)

  // Publish & Inbox state
  const [refreshing, setRefreshing] = useState(false)
  const [syncingComments, setSyncingComments] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [dispatchStatus, setDispatchStatus] = useState<string | null>(null)
  const [crosspostSlug, setCrosspostSlug] = useState('why-team-ai-trainings-fail-and-what-sticks')
  const [crosspostLive, setCrosspostLive] = useState(false)

  // Situational Drafting state
  const [sitMode, setSitMode] = useState<'reply' | 'news' | 'inquiry'>('reply')
  const [sitName, setSitName] = useState('Joshua Miller')
  const [sitComment, setSitComment] = useState(
    'People stop reading what they approve when volume is high. Rung 2 needs a practice behind it.',
  )
  const [sitHeadline, setSitHeadline] = useState('Gemini 4 Neon Jumps Tool-Use Benchmarks vs OpenAI')
  const [sitTake, setSitTake] = useState('')
  const [sitCompany, setSitCompany] = useState('Northstar Ops')
  const [sitBottleneck, setSitBottleneck] = useState('turning manual client prep into a draft-first workflow')
  const [sitOutput, setSitOutput] = useState<Record<string, unknown> | null>(null)
  const [sitLoading, setSitLoading] = useState(false)

  // Discoverable Scoreboard & UTM builder state
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>({})
  const [utmTarget, setUtmTarget] = useState('/starter-kit')
  const [utmChannel, setUtmChannel] = useState('linkedin')
  const [utmFormat, setUtmFormat] = useState('infographic')

  useEffect(() => {
    try {
      const savedStatuses = localStorage.getItem('aa_studio_topic_statuses')
      if (savedStatuses) setTopicStatuses(JSON.parse(savedStatuses))
      const savedHabits = localStorage.getItem('aa_studio_discoverable_habits')
      if (savedHabits) setCheckedHabits(JSON.parse(savedHabits))
    } catch {
      // ignore storage restrictions
    }
  }, [])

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
      if (data.configuredChannels) setChannels(data.configuredChannels)
      if (Array.isArray(data.topics)) {
        setTopics(data.topics)
        if (data.topics[0]?.id) setSelectedTopicId(data.topics[0].id)
      }
      if (Array.isArray(data.posts)) {
        setPosts(data.posts)
        if (data.posts[0]?.slug) setSelectedPostSlug(data.posts[0].slug)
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

  const activeTopic = useMemo(
    () => topics.find(t => t.id === selectedTopicId) || topics[0],
    [topics, selectedTopicId],
  )

  const activePost = useMemo(
    () => posts.find(p => p.slug === selectedPostSlug) || posts[0],
    [posts, selectedPostSlug],
  )

  const activeRepurposeInput: RepurposeInput = useMemo(() => {
    const raw: RepurposeInput = (() => {
      if (sourceMode === 'posts' && activePost) {
        return postToRepurposeInput(activePost, includeInlineLinkedinUrl)
      }
      if (sourceMode === 'custom') {
        return {
          title: customTitle,
          benchmarkMetric: customMetric,
          contenders: [
            {
              name: customWinnerName,
              score: Number(customWinnerScore) || 90,
              maxScore: 100,
              costNote: customWinnerCost,
              highlight: true,
            },
            {
              name: customRunnerName,
              score: Number(customRunnerScore) || 85,
              maxScore: 100,
              costNote: customRunnerCost,
            },
          ],
          surpriseNote: customSurprise,
          beforeWorkflow: customBefore,
          afterWorkflow: customAfter,
          impact: customImpact,
          howItWorksForYou: customTakeaways
            .split('\n')
            .map(s => s.trim())
            .filter(Boolean),
          includeInlineLinkedinUrl,
        }
      }
      if (activeTopic) {
        return topicToRepurposeInput(activeTopic, includeInlineLinkedinUrl)
      }
      return {
        title: customTitle,
        benchmarkMetric: customMetric,
        contenders: [
          { name: customWinnerName, score: 94, maxScore: 100, costNote: customWinnerCost, highlight: true },
          { name: customRunnerName, score: 91, maxScore: 100, costNote: customRunnerCost },
        ],
        surpriseNote: customSurprise,
        beforeWorkflow: customBefore,
        afterWorkflow: customAfter,
        impact: customImpact,
        howItWorksForYou: customTakeaways.split('\n').filter(Boolean),
        includeInlineLinkedinUrl,
      }
    })()
    return sanitizeRepurposeInput(raw)
  }, [
    sourceMode,
    activeTopic,
    activePost,
    includeInlineLinkedinUrl,
    customTitle,
    customMetric,
    customWinnerName,
    customWinnerScore,
    customWinnerCost,
    customRunnerName,
    customRunnerScore,
    customRunnerCost,
    customSurprise,
    customBefore,
    customAfter,
    customImpact,
    customTakeaways,
  ])

  const pack = useMemo(() => buildOmnichannelPack(activeRepurposeInput), [activeRepurposeInput])

  // Editable draft overrides in Tab 1 (reset automatically when underlying pack updates)
  const [editedLinkedin, setEditedLinkedin] = useState(pack.linkedin.post)
  const [editedSubstackNote, setEditedSubstackNote] = useState(pack.substackNote)
  const [editedBluesky, setEditedBluesky] = useState(pack.bluesky.text)
  const [editedXThread, setEditedXThread] = useState<string[]>(pack.xThread)
  const [editedRedditBody, setEditedRedditBody] = useState(pack.reddit.body)
  const [editedHnComment, setEditedHnComment] = useState(pack.hackerNews.firstComment)

  useEffect(() => {
    setEditedLinkedin(pack.linkedin.post)
    setEditedSubstackNote(pack.substackNote)
    setEditedBluesky(pack.bluesky.text)
    setEditedXThread(pack.xThread)
    setEditedRedditBody(pack.reddit.body)
    setEditedHnComment(pack.hackerNews.firstComment)
  }, [pack])

  const filteredTopics = useMemo(
    () => (pillarFilter === 'all' ? topics : topics.filter(t => t.pillar === pillarFilter)),
    [topics, pillarFilter],
  )

  async function copyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(key)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      // Clipboard optional in headless tests
    }
  }

  function cycleTopicStatus(id: string, current: 'ready' | 'drafting' | 'published') {
    const order: Array<'ready' | 'drafting' | 'published'> = ['ready', 'drafting', 'published']
    const next = order[(order.indexOf(current) + 1) % order.length]
    const updated = { ...topicStatuses, [id]: next }
    setTopicStatuses(updated)
    try {
      localStorage.setItem('aa_studio_topic_statuses', JSON.stringify(updated))
    } catch {
      // ignore
    }
  }

  async function handleSyncTopicStatuses() {
    setDispatchStatus('Syncing topic backlog statuses...')
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({ action: 'save-topic-statuses', statuses: topicStatuses }),
      })
      const data = await res.json()
      if (!res.ok) {
        setDispatchStatus(data.error || 'Could not sync topic statuses.')
        return
      }
      setDispatchStatus('Saved topic statuses cleanly.')
    } catch {
      setDispatchStatus('Network error syncing statuses.')
    }
  }

  async function handlePublishSingleChannel(
    platform: 'linkedin' | 'bluesky' | 'devto' | 'hashnode' | 'webhook',
    text: string,
  ) {
    setDispatchStatus(`Publishing ${platform} via official channel endpoint...`)
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: buildAuthHeaders(),
        body: JSON.stringify({
          action: 'publish-single-channel',
          platform,
          title: activeRepurposeInput.title,
          text,
          canonicalUrl: pack.targetUrl,
          slug: sourceMode === 'posts' && activePost ? activePost.slug : '',
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setDispatchStatus(data.error || `Could not publish to ${platform}.`)
        return
      }
      setDispatchStatus(
        data.mode === 'direct'
          ? `Published live to ${platform}!`
          : `Dispatched ${platform} via GitHub Actions: ${data.actionsUrl}`,
      )
    } catch {
      setDispatchStatus(`Network error calling /api/studio for ${platform}.`)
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
    await copyText(item.id, item.draftReply)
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

  async function handleTriggerCrosspost() {
    setDispatchStatus(`Dispatching official cross-post for "${crosspostSlug}"...`)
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

  function toggleHabit(id: string) {
    const next = { ...checkedHabits, [id]: !checkedHabits[id] }
    setCheckedHabits(next)
    try {
      localStorage.setItem('aa_studio_discoverable_habits', JSON.stringify(next))
    } catch {
      // ignore
    }
  }

  if (!unlocked) {
    return (
      <Card className="max-w-xl p-6 md:p-8 space-y-5 bg-surface">
        <div className="space-y-1.5">
          <Badge variant="online">Zero-NPM Browser Access</Badge>
          <h2 className="font-display text-xl font-semibold text-fg pt-1">
            Unlock Cloud Operator Studio
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Sign in from any laptop or phone using either a Fine-Grained GitHub Personal Access
            Token scoped to <code className="font-mono text-fg">owner/agentic-architecture</code>{' '}
            (Contents + Pull Requests + Actions) or your{' '}
            <code className="font-mono text-fg">STUDIO_ACCESS_TOKEN</code>.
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

  const allHabitIds = DISCOVERABLE_WEEKLY_HABITS.flatMap(g => g.items.map(i => i.id))
  const completedHabitCount = allHabitIds.filter(id => checkedHabits[id]).length
  const utmBuiltUrl = `https://agenticarchitect.ai${utmTarget}?utm_source=${utmChannel}&utm_medium=${utmFormat}&utm_campaign=${pack.slug}`

  return (
    <div className="space-y-8">
      {/* Top Quick Links & Channel Readiness Strip */}
      <Card className="p-4 bg-surface flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          <a href="/keystatic" className="text-fg hover:text-accent underline underline-offset-3">
            Visual CMS (/keystatic)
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
            href="https://substack.com/notes"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-accent underline underline-offset-3"
          >
            Substack Notes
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

        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
          {(
            [
              ['github', 'GitHub'],
              ['linkedin', 'LinkedIn API'],
              ['bluesky', 'Bluesky API'],
              ['devto', 'Dev.to'],
              ['hashnode', 'Hashnode'],
            ] as const
          ).map(([key, label]) => (
            <span
              key={key}
              className={`rounded px-2 py-0.5 border ${
                channels[key]
                  ? 'border-accent text-accent bg-white font-semibold'
                  : 'border-border text-muted bg-white/70'
              }`}
            >
              {label}: {channels[key] ? 'Ready' : 'Copy/Actions'}
            </span>
          ))}
        </div>
      </Card>

      {dispatchStatus && (
        <p className="text-xs font-mono text-fg bg-surface border border-border rounded-lg p-3">
          {dispatchStatus}
        </p>
      )}

      {/* 4-Tab Navigation Bar */}
      <div
        role="tablist"
        aria-label="Discoverable Studio Workspace Tabs"
        className="flex flex-wrap gap-2 border-b border-border pb-3"
      >
        {(
          [
            ['repurpose', '1. Reroute & Repurpose'],
            ['visuals', '2. Infographics & Video'],
            ['publish', '3. Publish & Inbox'],
            ['discoverable', '4. 10k Discoverable'],
          ] as const
        ).map(([tabKey, label]) => (
          <button
            key={tabKey}
            role="tab"
            type="button"
            aria-selected={activeTab === tabKey}
            onClick={() => setActiveTab(tabKey)}
            className={`rounded-md px-4 py-2 text-xs font-semibold border cursor-pointer ${
              activeTab === tabKey
                ? 'bg-fg text-bg border-fg'
                : 'bg-surface text-muted border-border hover:text-fg'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: REROUTE & REPURPOSE */}
      {activeTab === 'repurpose' && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['topics', `25 Brand Topics (${topics.length})`],
                  ['posts', `Published Essays (${posts.length})`],
                  ['custom', 'Custom Benchmark Reroute'],
                  ['cms', 'Write New Blog MDX'],
                ] as const
              ).map(([modeKey, label]) => (
                <button
                  key={modeKey}
                  type="button"
                  onClick={() => setSourceMode(modeKey)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium border cursor-pointer ${
                    sourceMode === modeKey
                      ? 'border-accent text-accent font-semibold bg-surface'
                      : 'border-border text-muted bg-white hover:text-fg'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {sourceMode === 'topics' && (
              <button
                type="button"
                onClick={handleSyncTopicStatuses}
                className="rounded-md border border-border bg-white px-3 py-1.5 text-xs font-medium text-fg hover:border-accent cursor-pointer"
              >
                Sync Topic Statuses to GitHub
              </button>
            )}
          </div>

          {/* Source Picker Panel */}
          {sourceMode === 'topics' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {PILLAR_FILTERS.map(f => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setPillarFilter(f.key)}
                    className={`rounded px-2.5 py-1 text-xs font-mono border cursor-pointer ${
                      pillarFilter === f.key
                        ? 'bg-fg text-bg border-fg'
                        : 'bg-white text-muted border-border hover:text-fg'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[360px] overflow-y-auto pr-1">
                {filteredTopics.map(t => {
                  const status = topicStatuses[t.id] || t.status
                  const selected = t.id === activeTopic?.id
                  return (
                    <div
                      key={t.id}
                      onClick={() => setSelectedTopicId(t.id)}
                      className={`rounded-lg border p-3.5 space-y-2 cursor-pointer transition-colors ${
                        selected
                          ? 'border-accent bg-surface ring-1 ring-accent'
                          : 'border-border bg-white hover:border-fg/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="text-accent font-semibold">
                          {t.pillarLabel} · B.R.E.W. {t.brewScore}/10
                        </span>
                        <button
                          type="button"
                          onClick={e => {
                            e.stopPropagation()
                            cycleTopicStatus(t.id, status)
                          }}
                          className="rounded border border-border bg-white px-2 py-0.5 text-[10px] uppercase text-muted hover:text-fg cursor-pointer"
                        >
                          {status}
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-fg leading-snug">{t.title}</p>
                      <p className="text-[11px] text-muted line-clamp-2">
                        <strong>Search:</strong> {t.discoverable.searchKeyword}
                      </p>
                    </div>
                  )
                })}
              </div>

              {activeTopic && (
                <Card className="p-4 bg-surface grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase text-accent">
                      Search (Intent Keyword)
                    </p>
                    <p className="text-fg mt-1">{activeTopic.discoverable.searchKeyword}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase text-accent">
                      Attention (Scroll Hook)
                    </p>
                    <p className="text-fg mt-1">{activeTopic.discoverable.attentionHook}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase text-accent">
                      Word of Mouth (Slack Share Trigger)
                    </p>
                    <p className="text-fg mt-1">{activeTopic.discoverable.slackShareAngle}</p>
                  </div>
                </Card>
              )}
            </div>
          )}

          {sourceMode === 'posts' && (
            <Card className="p-4 bg-surface space-y-2">
              <label className="font-mono text-xs font-semibold text-fg block">
                Select Published Canonical Essay ({posts.length})
              </label>
              <select
                value={selectedPostSlug}
                onChange={e => setSelectedPostSlug(e.target.value)}
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
              >
                {posts.map(p => (
                  <option key={p.slug} value={p.slug}>
                    [{p.track}] {p.title}
                  </option>
                ))}
              </select>
            </Card>
          )}

          {sourceMode === 'custom' && (
            <Card className="p-5 space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Custom Benchmark Surprise -&gt; Workflow Reroute Composer
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-xs text-fg block">Headline / Comparison</label>
                  <input
                    type="text"
                    aria-label="Custom Benchmark Headline"
                    value={customTitle}
                    onChange={e => setCustomTitle(e.target.value)}
                    className="w-full rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-xs text-fg block">Benchmark Metric</label>
                  <input
                    type="text"
                    value={customMetric}
                    onChange={e => setCustomMetric(e.target.value)}
                    className="w-full rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={customWinnerName}
                    onChange={e => setCustomWinnerName(e.target.value)}
                    aria-label="Surprise Winner Model"
                    className="rounded border border-border bg-white px-2.5 py-1.5 text-xs text-fg"
                  />
                  <input
                    type="number"
                    value={customWinnerScore}
                    onChange={e => setCustomWinnerScore(Number(e.target.value))}
                    aria-label="Winner Score"
                    className="rounded border border-border bg-white px-2.5 py-1.5 text-xs text-fg"
                  />
                  <input
                    type="text"
                    value={customWinnerCost}
                    onChange={e => setCustomWinnerCost(e.target.value)}
                    aria-label="Winner Cost Note"
                    className="rounded border border-border bg-white px-2.5 py-1.5 text-xs text-fg"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={customRunnerName}
                    onChange={e => setCustomRunnerName(e.target.value)}
                    aria-label="Comparison Model"
                    className="rounded border border-border bg-white px-2.5 py-1.5 text-xs text-fg"
                  />
                  <input
                    type="number"
                    value={customRunnerScore}
                    onChange={e => setCustomRunnerScore(Number(e.target.value))}
                    aria-label="Comparison Score"
                    className="rounded border border-border bg-white px-2.5 py-1.5 text-xs text-fg"
                  />
                  <input
                    type="text"
                    value={customRunnerCost}
                    onChange={e => setCustomRunnerCost(e.target.value)}
                    aria-label="Comparison Cost Note"
                    className="rounded border border-border bg-white px-2.5 py-1.5 text-xs text-fg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-xs text-fg block">
                    What Surprised You in Testing
                  </label>
                  <textarea
                    rows={2}
                    value={customSurprise}
                    onChange={e => setCustomSurprise(e.target.value)}
                    className="w-full rounded border border-border bg-white p-2.5 text-xs text-fg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-xs text-fg block">Measured Impact</label>
                  <textarea
                    rows={2}
                    value={customImpact}
                    onChange={e => setCustomImpact(e.target.value)}
                    className="w-full rounded border border-border bg-white p-2.5 text-xs text-fg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-xs text-fg block">Previous Workflow</label>
                  <textarea
                    rows={2}
                    value={customBefore}
                    onChange={e => setCustomBefore(e.target.value)}
                    className="w-full rounded border border-border bg-white p-2.5 text-xs text-fg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-xs text-fg block">
                    How You Rerouted Your Workflow
                  </label>
                  <textarea
                    rows={2}
                    value={customAfter}
                    onChange={e => setCustomAfter(e.target.value)}
                    className="w-full rounded border border-border bg-white p-2.5 text-xs text-fg"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-mono text-xs text-fg block">
                  3 Rules for How Readers Can Apply It (one per line)
                </label>
                <textarea
                  rows={3}
                  value={customTakeaways}
                  onChange={e => setCustomTakeaways(e.target.value)}
                  className="w-full rounded border border-border bg-white p-2.5 text-xs text-fg"
                />
              </div>
            </Card>
          )}

          {sourceMode === 'cms' && (
            <Card className="p-6">
              <form onSubmit={handlePublishPost} className="space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Zero-NPM Browser MDX Publisher (Commits to PR or main)
                </p>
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
                      placeholder="e.g., Gemini 4 Neon vs. OpenAI on 200 Real Extraction Runs"
                      className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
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
                      className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                    >
                      <option value="models-rigs">Models &amp; Infrastructure</option>
                      <option value="engineering">Systems Architecture</option>
                      <option value="small-business">Strategy &amp; Operations</option>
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
                    className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-fg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-xs font-semibold text-fg block">
                    Markdown / MDX Body
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={postBody}
                    onChange={e => setPostBody(e.target.value)}
                    className="w-full rounded-lg border border-border bg-white p-3 font-mono text-xs text-fg"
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
                      <span>Open 1-Click GitHub PR</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="publishMode"
                        checked={publishMode === 'main'}
                        onChange={() => setPublishMode('main')}
                      />
                      <span>Publish Straight to main</span>
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={publishing}
                    className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                  >
                    {publishing ? 'Committing...' : 'Publish Essay ->'}
                  </button>
                </div>
                {publishResult && (
                  <p className="text-xs font-mono text-fg bg-surface border border-border rounded p-3">
                    {publishResult}
                  </p>
                )}
              </form>
            </Card>
          )}

          {/* 7-Channel Generated Output Grid */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                7-Channel Benchmark-to-Workflow Pack
              </p>
              <h2 className="font-display text-xl font-semibold text-fg">
                {activeRepurposeInput.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('visuals')}
              className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
            >
              Open Infographic, PDF Carousel &amp; Faceless Video -&gt;
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* 1. LinkedIn */}
            <Card className="p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-accent uppercase">
                  1. LinkedIn Post (Pair With Tab 2 Infographic or PDF Carousel)
                </span>
                <label className="inline-flex items-center gap-1.5 text-xs text-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeInlineLinkedinUrl}
                    onChange={e => setIncludeInlineLinkedinUrl(e.target.checked)}
                  />
                  <span>Include clean URL at end of LinkedIn post</span>
                </label>
              </div>
              <textarea
                aria-label="Editable LinkedIn Post"
                rows={11}
                value={editedLinkedin}
                onChange={e => setEditedLinkedin(e.target.value)}
                className="w-full font-sans text-xs text-fg bg-surface border border-border rounded p-3.5 leading-relaxed focus:border-accent focus:outline-none"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copyText('li-post', editedLinkedin)}
                  className="rounded bg-fg px-3 py-1.5 text-xs font-medium text-bg cursor-pointer"
                >
                  {copiedId === 'li-post' ? 'Copied Post!' : 'Copy LinkedIn Post'}
                </button>
                <button
                  type="button"
                  onClick={() => copyText('li-comment', pack.linkedin.firstComment)}
                  className="rounded border border-border bg-white px-3 py-1.5 text-xs font-medium text-fg cursor-pointer"
                >
                  {copiedId === 'li-comment' ? 'Copied Comment!' : 'Copy First Comment (UTM)'}
                </button>
                <button
                  type="button"
                  onClick={() => handlePublishSingleChannel('linkedin', editedLinkedin)}
                  className="rounded border border-accent text-accent bg-white px-3 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  Publish via LinkedIn API
                </button>
              </div>
            </Card>

            {/* 2. Substack Note & Bluesky */}
            <div className="space-y-5">
              <Card className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-accent uppercase">
                    2. Substack Note (Attach 16:9 Benchmark Card)
                  </span>
                  <a
                    href="https://substack.com/notes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-muted hover:text-fg underline"
                  >
                    Open Notes -&gt;
                  </a>
                </div>
                <textarea
                  aria-label="Editable Substack Note"
                  rows={6}
                  value={editedSubstackNote}
                  onChange={e => setEditedSubstackNote(e.target.value)}
                  className="w-full font-sans text-xs text-fg bg-surface border border-border rounded p-3 leading-relaxed focus:border-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => copyText('sub-note', editedSubstackNote)}
                  className="rounded bg-fg px-3 py-1.5 text-xs font-medium text-bg cursor-pointer"
                >
                  {copiedId === 'sub-note' ? 'Copied Note!' : 'Copy Substack Note'}
                </button>
              </Card>

              <Card className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-accent uppercase">
                    3. Bluesky ({editedBluesky.length}/300 chars)
                  </span>
                </div>
                <textarea
                  aria-label="Editable Bluesky Post"
                  rows={4}
                  value={editedBluesky}
                  onChange={e => setEditedBluesky(e.target.value)}
                  className="w-full font-sans text-xs text-fg bg-surface border border-border rounded p-3 leading-relaxed focus:border-accent focus:outline-none"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText('bsky-post', editedBluesky)}
                    className="rounded bg-fg px-3 py-1.5 text-xs font-medium text-bg cursor-pointer"
                  >
                    {copiedId === 'bsky-post' ? 'Copied!' : 'Copy Bluesky Post'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePublishSingleChannel('bluesky', editedBluesky)}
                    className="rounded border border-accent text-accent bg-white px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    Publish via Bluesky API
                  </button>
                </div>
              </Card>
            </div>

            {/* 4. X 5-Post Thread */}
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-accent uppercase">
                  4. X (Twitter) 5-Post Benchmark Thread
                </span>
                <button
                  type="button"
                  onClick={() => copyText('x-thread', editedXThread.join('\n\n---\n\n'))}
                  className="rounded bg-fg px-3 py-1 text-xs font-medium text-bg cursor-pointer"
                >
                  {copiedId === 'x-thread' ? 'Copied Thread!' : 'Copy All 5 Posts'}
                </button>
              </div>
              <div className="space-y-2">
                {editedXThread.map((tweet, i) => (
                  <div
                    key={i}
                    className="rounded border border-border bg-surface p-2 text-xs text-fg space-y-1"
                  >
                    <textarea
                      aria-label={`Editable X Thread Post ${i + 1}`}
                      rows={3}
                      value={tweet}
                      onChange={e =>
                        setEditedXThread(prev => prev.map((t, idx) => (idx === i ? e.target.value : t)))
                      }
                      className="w-full bg-white rounded border border-border p-2 text-xs text-fg"
                    />
                    <div className="flex justify-end font-mono text-[10px] text-muted">
                      {tweet.length}/280
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* 5. Faceless Conceptual Video + Reddit + HN */}
            <div className="space-y-5">
              <Card className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-accent uppercase">
                    5. Faceless 16s Conceptual Video Storyboard
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('visuals')}
                    className="text-xs font-semibold text-accent hover:underline cursor-pointer"
                  >
                    Render .WebM in Tab 2 -&gt;
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pack.conceptualVideoStoryboard.map(sc => (
                    <div
                      key={sc.scene}
                      className="rounded border border-border bg-surface p-2.5 text-xs space-y-1"
                    >
                      <p className="font-mono text-[10px] text-accent">
                        Scene 0{sc.scene} ({sc.window})
                      </p>
                      <p className="font-semibold text-fg">{sc.headline}</p>
                      <p className="text-[11px] text-muted">{sc.captionOverlay}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5 space-y-3">
                <span className="font-mono text-xs font-semibold text-accent uppercase block">
                  6. {pack.reddit.subreddit} (Zero-Link Native) &amp; 7. Hacker News
                </span>
                <p className="text-xs font-semibold text-fg">{pack.reddit.title}</p>
                <textarea
                  aria-label="Editable Zero-Link Reddit Post"
                  rows={5}
                  value={editedRedditBody}
                  onChange={e => setEditedRedditBody(e.target.value)}
                  className="w-full font-sans text-xs text-fg bg-surface border border-border rounded p-2.5"
                />
                <p className="font-mono text-[11px] text-muted pt-1">
                  HN Title: <strong className="text-fg">{pack.hackerNews.title}</strong>
                </p>
                <textarea
                  aria-label="Editable Hacker News Comment"
                  rows={3}
                  value={editedHnComment}
                  onChange={e => setEditedHnComment(e.target.value)}
                  className="w-full font-sans text-xs text-fg bg-surface border border-border rounded p-2.5"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText('reddit-body', `${pack.reddit.title}\n\n${editedRedditBody}`)}
                    className="rounded bg-fg px-3 py-1.5 text-xs font-medium text-bg cursor-pointer"
                  >
                    {copiedId === 'reddit-body' ? 'Copied Reddit Post!' : 'Copy Zero-Link Reddit Post'}
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText('hn-pack', `${pack.hackerNews.title}\n${pack.hackerNews.url}\n\n${editedHnComment}`)}
                    className="rounded border border-border bg-white px-3 py-1.5 text-xs font-medium text-fg cursor-pointer"
                  >
                    {copiedId === 'hn-pack' ? 'Copied HN Pack!' : 'Copy HN Title + Author Comment'}
                  </button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INFOGRAPHICS & CONCEPTUAL VIDEO */}
      {activeTab === 'visuals' && (
        <StudioVisualLab
          title={activeRepurposeInput.title}
          subtitle={activeRepurposeInput.surpriseNote}
          metricLabel={activeRepurposeInput.benchmarkMetric || 'Verified Task Pass Rate (%)'}
          contenders={
            activeRepurposeInput.contenders || [
              { name: 'Gemini 4 Neon', score: 94, maxScore: 100, costNote: '$0.38 / 1k', highlight: true },
              { name: 'OpenAI GPT-5.5', score: 91, maxScore: 100, costNote: '$1.05 / 1k' },
            ]
          }
          beforeWorkflow={activeRepurposeInput.beforeWorkflow}
          afterWorkflow={activeRepurposeInput.afterWorkflow}
          impact={activeRepurposeInput.impact}
          takeaways={activeRepurposeInput.howItWorksForYou}
          slides={pack.carouselSlides}
          storyboard={pack.conceptualVideoStoryboard}
        />
      )}

      {/* TAB 3: PUBLISH, INBOX & PEER REPLIES */}
      {activeTab === 'publish' && (
        <div className="space-y-10">
          {/* Official Cross-Post Workflow Bar */}
          <Card className="p-5 bg-surface flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase text-accent">
                Official API Syndication (+24h Canonical Grace Window)
              </p>
              <p className="text-xs text-muted">
                Syndicate any published blog slug to Dev.to, Hashnode, LinkedIn, and Bluesky with
                canonical protection.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={crosspostSlug}
                onChange={e => setCrosspostSlug(e.target.value)}
                aria-label="Post slug for official API cross-post"
                className="w-56 rounded-md border border-border bg-white px-3 py-1.5 font-mono text-xs text-fg"
              />
              <label className="inline-flex items-center gap-1 text-xs font-mono text-muted cursor-pointer">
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
                className="rounded-md bg-fg px-3.5 py-1.5 text-xs font-medium text-bg cursor-pointer"
              >
                Run Official Cross-Post
              </button>
            </div>
          </Card>

          {/* Incoming Substack Comment Queue */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Incoming Substack &amp; Reader Comments
                </p>
                <h2 className="font-display text-xl font-semibold text-fg">
                  Comment &amp; Inbound Reply Queue
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSyncSubstackComments}
                  disabled={syncingComments}
                  className="rounded-lg border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
                >
                  {syncingComments ? 'Syncing Substack...' : 'Pull Live Substack Comments'}
                </button>
                <Badge variant="online">
                  {replies.filter(r => r.status === 'pending_approval').length} Pending ·{' '}
                  {replies.length} Tracked
                </Badge>
              </div>
            </div>

            <div className="space-y-4">
              {replies.map(item => (
                <Card key={item.id} className="p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-fg">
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
                  <div className="rounded bg-surface border border-border p-3 text-xs text-fg">
                    <p className="font-mono text-[11px] text-muted mb-1">On: {item.postTitle}</p>
                    &ldquo;{item.commentBody}&rdquo;
                  </div>
                  <textarea
                    rows={3}
                    value={item.draftReply}
                    onChange={e =>
                      setReplies(prev =>
                        prev.map(r => (r.id === item.id ? { ...r, draftReply: e.target.value } : r)),
                      )
                    }
                    className="w-full rounded border border-border bg-white p-3 text-xs text-fg"
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleApproveReply(item)}
                      className="rounded bg-accent px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      {copiedId === item.id ? 'Approved & Copied!' : 'Approve & Copy Reply'}
                    </button>
                    <a
                      href={item.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-accent hover:underline"
                    >
                      Open Thread -&gt;
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Situational Human-Voice Drafting Desk */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-fg">
                Situational Reply &amp; Scoping Copilot
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['reply', 'Reader Reply (A/B/C)'],
                    ['news', 'Benchmark News Reaction'],
                    ['inquiry', 'Warm 20-Min Scoping Note'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSitMode(key)
                      setSitOutput(null)
                    }}
                    className={`rounded px-3 py-1.5 text-xs font-medium border cursor-pointer ${
                      sitMode === key ? 'bg-fg text-bg border-fg' : 'bg-white text-muted border-border'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <Card className="p-5 space-y-4">
              {sitMode === 'reply' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={sitName}
                    onChange={e => setSitName(e.target.value)}
                    placeholder="Commenter name"
                    className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                  <input
                    type="text"
                    value={sitComment}
                    onChange={e => setSitComment(e.target.value)}
                    placeholder="Paste reader comment..."
                    className="md:col-span-2 rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                </div>
              )}
              {sitMode === 'news' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={sitHeadline}
                    onChange={e => setSitHeadline(e.target.value)}
                    placeholder="Benchmark or release headline"
                    className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                  <input
                    type="text"
                    value={sitTake}
                    onChange={e => setSitTake(e.target.value)}
                    placeholder="Optional 1-sentence take"
                    className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                </div>
              )}
              {sitMode === 'inquiry' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={sitName}
                    onChange={e => setSitName(e.target.value)}
                    placeholder="Lead name"
                    className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                  <input
                    type="text"
                    value={sitCompany}
                    onChange={e => setSitCompany(e.target.value)}
                    placeholder="Company"
                    className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                  <input
                    type="text"
                    value={sitBottleneck}
                    onChange={e => setSitBottleneck(e.target.value)}
                    placeholder="Workflow bottleneck"
                    className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={handleGenerateSituation}
                disabled={sitLoading}
                className="rounded bg-accent px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {sitLoading ? 'Drafting...' : 'Generate Human-Voice Options ->'}
              </button>

              {sitOutput && sitOutput.situation === 'reply' && Boolean(sitOutput.options) && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {Object.entries(sitOutput.options as Record<string, string>).map(([k, val]) => (
                    <div
                      key={k}
                      className="rounded border border-border bg-surface p-3 flex flex-col justify-between gap-2"
                    >
                      <p className="text-xs text-fg whitespace-pre-line">{val}</p>
                      <button
                        type="button"
                        onClick={() => copyText(`sit-${k}`, val)}
                        className="rounded border border-border bg-white px-2.5 py-1 text-xs font-medium text-fg cursor-pointer"
                      >
                        {copiedId === `sit-${k}` ? 'Copied!' : `Copy ${k}`}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {sitOutput && sitOutput.situation === 'news' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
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
                        className="rounded border border-border bg-surface p-3 flex flex-col justify-between gap-2"
                      >
                        <div className="space-y-1">
                          <p className="font-mono text-[11px] font-semibold uppercase text-accent">
                            {label}
                          </p>
                          <p className="text-xs text-fg whitespace-pre-line leading-relaxed">
                            {text}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(`sit-${field}`, text)}
                          className="rounded border border-border bg-white px-2.5 py-1 text-xs font-medium text-fg cursor-pointer"
                        >
                          {copiedId === `sit-${field}` ? 'Copied!' : `Copy ${label}`}
                        </button>
                      </div>
                    )
                  })}
                </div>
              )}

              {sitOutput && sitOutput.situation === 'inquiry' && (
                <div className="rounded border border-border bg-surface p-4 space-y-2">
                  <p className="font-mono text-xs font-semibold text-fg">
                    Subject: {String(sitOutput.subject || '')}
                  </p>
                  <p className="text-xs text-fg whitespace-pre-line leading-relaxed">
                    {String(sitOutput.body || '')}
                  </p>
                  <button
                    type="button"
                    onClick={() => copyText('sit-inquiry', String(sitOutput.body || ''))}
                    className="rounded border border-border bg-white px-3 py-1.5 text-xs font-medium text-fg cursor-pointer"
                  >
                    {copiedId === 'sit-inquiry' ? 'Copied Email Body!' : 'Copy Follow-Up Email'}
                  </button>
                </div>
              )}
            </Card>
          </section>

          {/* Weekday Peer Presence + Live Signal Radar */}
          {presence.length > 0 && (
            <Card className="p-5 bg-surface space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Weekday Peer Presence Queue (Word-of-Mouth Discovery)
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {presence.map(thread => (
                  <div
                    key={thread.url || thread.peer}
                    className="rounded border border-border bg-white p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-accent">{thread.peer}</p>
                      <a
                        href={thread.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-fg hover:underline block mt-0.5"
                      >
                        {thread.latestTitle} -&gt;
                      </a>
                      <p className="text-xs text-muted mt-1.5">{thread.suggestedComments.optionB}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(`peer-${thread.peer}`, thread.suggestedComments.optionB)}
                      className="rounded border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg cursor-pointer"
                    >
                      {copiedId === `peer-${thread.peer}` ? 'Copied!' : 'Copy Peer Comment'}
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-fg">
                Live Benchmark &amp; Release Radar
              </h2>
              <button
                type="button"
                onClick={handleRefreshRadar}
                disabled={refreshing}
                className="rounded border border-border bg-white px-3 py-1.5 text-xs font-medium text-fg cursor-pointer"
              >
                {refreshing ? 'Refreshing...' : 'Pull Fresh Signals'}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {radar.map(item => (
                <Card key={item.id} className="p-4 space-y-2">
                  <p className="font-mono text-[11px] text-muted">{item.source}</p>
                  <p className="text-xs font-semibold text-fg">{item.seoBlogTitle}</p>
                  <p className="text-xs text-muted">{item.geoCitationAngle}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: 10K DISCOVERABLE SCOREBOARD & SCHEDULE */}
      {activeTab === 'discoverable' && (
        <div className="space-y-8">
          <Card className="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Tim Soulo&apos;s Discoverable System (Zero Checklist Filler)
                </p>
                <h2 className="font-display text-xl font-semibold text-fg mt-0.5">
                  Weekly 10,000-Follower Flywheel ({completedHabitCount}/{allHabitIds.length}{' '}
                  Completed This Week)
                </h2>
              </div>
              <Badge variant="online">Search + Attention + Word of Mouth</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DISCOVERABLE_WEEKLY_HABITS.map(group => (
                <div
                  key={group.engine}
                  className="rounded-lg border border-border bg-surface p-4 space-y-3"
                >
                  <div>
                    <h3 className="font-display text-sm font-semibold text-fg">{group.engine}</h3>
                    <p className="text-xs text-muted mt-1">{group.subtitle}</p>
                  </div>
                  <div className="space-y-2 pt-1">
                    {group.items.map(item => (
                      <label
                        key={item.id}
                        className="flex items-start gap-2 text-xs text-fg cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(checkedHabits[item.id])}
                          onChange={() => toggleHabit(item.id)}
                          className="mt-0.5"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* UTM Lead-Magnet Attribution Builder */}
          <Card className="p-5 bg-surface space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Follower -&gt; Owned Subscriber UTM Link Builder
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <select
                value={utmTarget}
                onChange={e => setUtmTarget(e.target.value)}
                aria-label="Target conversion surface"
                className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
              >
                <option value="/starter-kit">/starter-kit (Free 5-File Readiness Kit)</option>
                <option value="/sovereign-stack">/sovereign-stack (Hardware Sizer &amp; Manuals)</option>
                <option value="/courses">/courses (Agentic Architect Lab)</option>
                <option value="/masterclass">/masterclass (Live 60-Min Briefing)</option>
                <option value="/work-with-me">/work-with-me (20-Min Scoping Call)</option>
              </select>
              <select
                value={utmChannel}
                onChange={e => setUtmChannel(e.target.value)}
                aria-label="Discovery platform"
                className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
              >
                <option value="linkedin">linkedin</option>
                <option value="x">x</option>
                <option value="bluesky">bluesky</option>
                <option value="substack_notes">substack_notes</option>
                <option value="youtube">youtube</option>
              </select>
              <select
                value={utmFormat}
                onChange={e => setUtmFormat(e.target.value)}
                aria-label="Visual asset format"
                className="rounded border border-border bg-white px-3 py-2 text-xs text-fg"
              >
                <option value="infographic">infographic</option>
                <option value="pdf_carousel">pdf_carousel</option>
                <option value="conceptual_video">conceptual_video</option>
                <option value="thread">thread</option>
              </select>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-border bg-white px-3 py-2">
              <code className="font-mono text-xs text-fg break-all">{utmBuiltUrl}</code>
              <button
                type="button"
                onClick={() => copyText('utm-link', utmBuiltUrl)}
                className="rounded bg-fg px-3 py-1 text-xs font-medium text-bg cursor-pointer shrink-0"
              >
                {copiedId === 'utm-link' ? 'Copied!' : 'Copy Attribution Link'}
              </button>
            </div>
          </Card>

          {/* Upcoming Editorial Schedule */}
          <section className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-fg">
              Scheduled Editorial Queue ({calendar.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {calendar.map(item => (
                <Card key={item.id} className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-accent">
                      {item.date} · {item.channel}
                    </span>
                    <Badge variant="tag">{item.status}</Badge>
                  </div>
                  <p className="text-sm font-semibold text-fg">{item.title}</p>
                  <p className="text-xs text-muted whitespace-pre-line bg-surface border border-border rounded p-3">
                    {item.draftText}
                  </p>
                  <button
                    type="button"
                    onClick={() => copyText(`cal-${item.id}`, item.draftText)}
                    className="rounded bg-fg px-3 py-1.5 text-xs font-medium text-bg cursor-pointer"
                  >
                    {copiedId === `cal-${item.id}` ? 'Copied!' : 'Copy Scheduled Draft'}
                  </button>
                </Card>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
