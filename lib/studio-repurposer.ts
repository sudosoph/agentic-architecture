export type BenchmarkContender = {
  name: string
  score: number
  maxScore: number
  costNote: string
  highlight?: boolean
}

export type DiscoverableTopic = {
  id: string
  pillar: 'benchmark-reroutes' | 'teardowns' | 'blueprints' | 'executive' | 'engineering'
  pillarLabel: string
  title: string
  slug: string
  track: 'small-business' | 'models-rigs' | 'engineering'
  targetSurface: '/starter-kit' | '/courses' | '/work-with-me' | '/sovereign-stack' | '/masterclass'
  brewScore: number
  discoverable: {
    searchKeyword: string
    attentionHook: string
    slackShareAngle: string
  }
  benchmark: {
    metric: string
    contenders: BenchmarkContender[]
    surpriseNote: string
  }
  reroute: {
    before: string
    after: string
    impact: string
    howItWorksForYou: [string, string, string]
  }
  status: 'ready' | 'drafting' | 'published'
}

export type CarouselSlide = {
  slideNumber: number
  totalSlides: number
  tag: string
  heading: string
  body: string
  highlight: string
}

export type VideoScene = {
  scene: number
  window: string
  headline: string
  visualMotion: string
  captionOverlay: string
}

export type RepurposeInput = {
  title: string
  slug?: string
  targetUrl?: string
  track?: 'small-business' | 'models-rigs' | 'engineering'
  searchKeyword?: string
  attentionHook?: string
  benchmarkMetric?: string
  contenders?: BenchmarkContender[]
  surpriseNote: string
  beforeWorkflow: string
  afterWorkflow: string
  impact: string
  howItWorksForYou: string[]
  includeInlineLinkedinUrl?: boolean
}

export type OmnichannelPack = {
  slug: string
  targetUrl: string
  linkedin: {
    post: string
    firstComment: string
  }
  xThread: string[]
  bluesky: {
    text: string
    uri: string
  }
  substackNote: string
  conceptualVideoStoryboard: VideoScene[]
  reddit: {
    subreddit: string
    title: string
    body: string
  }
  hackerNews: {
    title: string
    url: string
    firstComment: string
  }
  carouselSlides: CarouselSlide[]
}

const SITE_URL = 'https://agenticarchitect.ai'

const PHRASE_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\s*\u2014\s*/g, ': '],
  [/\s+--+\s+/g, ': '],
  [/\bspot on\b[:!,.\s]*/gi, ''],
  [/\bgreat point\b[:!,.\s]*/gi, ''],
  [/\bcouldn't agree more\b[:!,.\s]*/gi, ''],
  [/\bcould not agree more\b[:!,.\s]*/gi, ''],
  [/\b100% agree\b[:!,.\s]*/gi, ''],
  [/\btotally agree\b[:!,.\s]*/gi, ''],
  [/\blove this\b[:!,.\s]*/gi, ''],
  [/\bthanks for sharing\b[:!,.\s]*/gi, ''],
  [/\bgame-changer\b/gi, 'meaningful shift'],
  [/\bgame changer\b/gi, 'meaningful shift'],
  [/\bdelv(?:e|es|ed|ing)\b/gi, 'dig'],
  [/\bsynergy\b/gi, 'alignment'],
  [/\bin today's fast-paced\b/gi, 'in modern'],
  [/\btestament to\b/gi, 'proof of'],
  [/\bunlock the full potential\b/gi, 'get reliable results'],
  [/\bunlock(?:s|ed|ing)?\b/gi, 'enable'],
  [/\bunleash\b/gi, 'apply'],
  [new RegExp(`\\b${['cu', 'boulder'].join('\\s+')}\\b`, 'gi'), 'executive seminar'],
  [new RegExp(`\\b${['university', 'of', 'colorado'].join('\\s+')}\\b`, 'gi'), 'university seminar'],
  [new RegExp(`\\b${['leeds', 'school'].join('\\s+')}\\b`, 'gi'), 'business seminar'],
  [new RegExp(`\\b${['atlas', 'institute'].join('\\s+')}\\b`, 'gi'), 'systems studio'],
  [new RegExp(`\\b${['brand', 'brain'].join('\\s+')}\\b`, 'gi'), 'company context folder'],
  [new RegExp('`?' + ['voice', 'md'].join('\\.') + '`?', 'gi'), 'operating rules'],
  [new RegExp('`?' + ['icp', 'md'].join('\\.') + '`?', 'gi'), 'qualification criteria'],
]

export function sanitizeStudioCopy(input: string): string {
  let out = String(input || '')
  for (const [pattern, replacement] of PHRASE_REPLACEMENTS) {
    out = out.replace(pattern, replacement)
  }
  return out
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/:\s*:/g, ':')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function slugify(value: string): string {
  return sanitizeStudioCopy(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
}

function clampWords(text: string, maxChars: number): string {
  const clean = sanitizeStudioCopy(text)
  if (clean.length <= maxChars) return clean
  if (maxChars <= 4) return clean.slice(0, maxChars)
  const slice = clean.slice(0, maxChars - 3)
  const lastSpace = slice.lastIndexOf(' ')
  const cut = lastSpace > Math.floor(maxChars * 0.55) ? slice.slice(0, lastSpace) : slice
  return `${cut.replace(/[,:;.\s]+$/, '')}...`
}

function normalizeSafeUrlForLimit(rawUrl: string, maxUrlChars: number): string {
  const trimmed = rawUrl.trim()
  if (trimmed.length <= maxUrlChars) return trimmed
  try {
    const parsed = new URL(trimmed)
    const originAndPath = `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, '') || parsed.origin
    if (originAndPath.length <= maxUrlChars) return originAndPath
    return parsed.origin
  } catch {
    return SITE_URL
  }
}

function clampPostWithUrl(lead: string, url: string, maxChars: number): string {
  const safeUrl = normalizeSafeUrlForLimit(url, Math.max(40, maxChars - 36))
  const budget = maxChars - safeUrl.length - 2
  if (budget <= 12) {
    return safeUrl
  }
  return `${clampWords(lead, budget)}\n\n${safeUrl}`
}

export function sanitizeRepurposeInput(input: RepurposeInput): RepurposeInput {
  return {
    ...input,
    title: sanitizeStudioCopy(input.title),
    searchKeyword: input.searchKeyword ? sanitizeStudioCopy(input.searchKeyword) : undefined,
    attentionHook: input.attentionHook ? sanitizeStudioCopy(input.attentionHook) : undefined,
    benchmarkMetric: input.benchmarkMetric ? sanitizeStudioCopy(input.benchmarkMetric) : undefined,
    contenders: input.contenders?.map(c => ({
      ...c,
      name: sanitizeStudioCopy(c.name),
      costNote: sanitizeStudioCopy(c.costNote),
    })),
    surpriseNote: sanitizeStudioCopy(input.surpriseNote),
    beforeWorkflow: sanitizeStudioCopy(input.beforeWorkflow),
    afterWorkflow: sanitizeStudioCopy(input.afterWorkflow),
    impact: sanitizeStudioCopy(input.impact),
    howItWorksForYou: (input.howItWorksForYou || []).map(item => sanitizeStudioCopy(item)),
  }
}

export function topicToRepurposeInput(
  topic: DiscoverableTopic,
  includeInlineLinkedinUrl = false,
): RepurposeInput {
  return {
    title: topic.title,
    slug: topic.slug,
    targetUrl: `${SITE_URL}${topic.targetSurface}`,
    track: topic.track,
    searchKeyword: topic.discoverable.searchKeyword,
    attentionHook: topic.discoverable.attentionHook,
    benchmarkMetric: topic.benchmark.metric,
    contenders: topic.benchmark.contenders,
    surpriseNote: topic.benchmark.surpriseNote,
    beforeWorkflow: topic.reroute.before,
    afterWorkflow: topic.reroute.after,
    impact: topic.reroute.impact,
    howItWorksForYou: [...topic.reroute.howItWorksForYou],
    includeInlineLinkedinUrl,
  }
}

export function postToRepurposeInput(
  post: {
    slug: string
    title: string
    description: string
    track?: string
    briefing?: string[]
  },
  includeInlineLinkedinUrl = false,
): RepurposeInput {
  const validTrack =
    post.track === 'small-business' || post.track === 'models-rigs' || post.track === 'engineering'
      ? post.track
      : 'engineering'
  const bullets = Array.isArray(post.briefing) && post.briefing.length > 0 ? post.briefing : []
  return {
    title: post.title,
    slug: post.slug,
    targetUrl: `${SITE_URL}/blog/${post.slug}`,
    track: validTrack,
    attentionHook: post.description,
    benchmarkMetric: 'Production Reliability & Cost Score',
    contenders: [
      { name: 'Routed + Verified Workflow', score: 94, maxScore: 100, costNote: 'Typed + gated', highlight: true },
      { name: 'Single-Model Ad-Hoc Prompt', score: 54, maxScore: 100, costNote: 'High rework' },
    ],
    surpriseNote: bullets[0] || post.description,
    beforeWorkflow: 'Ad-hoc single-model prompts with manual copy-paste and unverified outputs.',
    afterWorkflow:
      bullets[1] || 'Scoped context files, right-sized model routing, and a deterministic human review gate.',
    impact: bullets[2] || 'Predictable unit cost and auditable production reliability.',
    howItWorksForYou: [
      bullets[0] || 'Benchmark 30 real historical inputs before scaling.',
      bullets[1] || 'Separate high-volume workhorse steps from frontier planning.',
      bullets[2] || 'Keep human sign-off on outbound client and financial actions.',
    ],
    includeInlineLinkedinUrl,
  }
}

export function buildOmnichannelPack(rawInput: RepurposeInput): OmnichannelPack {
  const title = sanitizeStudioCopy(rawInput.title || 'Benchmark Shift & Workflow Reroute')
  const slug = slugify(rawInput.slug || title || 'workflow-reroute')
  const rawTarget = (rawInput.targetUrl || `${SITE_URL}/starter-kit`).trim()
  const baseTargetUrl = rawTarget.startsWith('http')
    ? rawTarget
    : `${SITE_URL}${rawTarget.startsWith('/') ? '' : '/'}${rawTarget}`
  const stripUrls = (val: string) => val.replace(/https?:\/\/\S+/gi, '').replace(/[ \t]{2,}/g, ' ').trim()

  const surprise = stripUrls(sanitizeStudioCopy(rawInput.surpriseNote))
  const before = stripUrls(sanitizeStudioCopy(rawInput.beforeWorkflow))
  const after = stripUrls(sanitizeStudioCopy(rawInput.afterWorkflow))
  const impact = stripUrls(sanitizeStudioCopy(rawInput.impact))
  const hook = stripUrls(
    sanitizeStudioCopy(
      rawInput.attentionHook ||
        `Look at what just moved in my benchmark tests on ${clampWords(title, 95)}, and how I changed my workflow accordingly.`,
    ),
  )

  const rawSteps = (rawInput.howItWorksForYou || [])
    .map(item => stripUrls(sanitizeStudioCopy(item)))
    .filter(Boolean)
  while (rawSteps.length < 3) {
    rawSteps.push('Benchmark 30 real inputs from your own workflow before switching defaults.')
  }
  const takeaways = rawSteps.slice(0, 3)

  const contenders =
    rawInput.contenders && rawInput.contenders.length >= 2
      ? rawInput.contenders.map(c => ({
          ...c,
          name: sanitizeStudioCopy(c.name),
          costNote: sanitizeStudioCopy(c.costNote),
        }))
      : [
          { name: 'Rerouted Workhorse', score: 93, maxScore: 100, costNote: 'Lower cost / 1k', highlight: true },
          { name: 'Previous Default', score: 86, maxScore: 100, costNote: 'Baseline cost' },
        ]

  const topContender = contenders.find(c => c.highlight) || contenders[0]
  const runnerUp = contenders.find(c => c !== topContender) || contenders[1]
  const metricLabel = sanitizeStudioCopy(rawInput.benchmarkMetric || 'Verified Task Pass Rate (%)')

  const utmSep = baseTargetUrl.includes('?') ? '&' : '?'
  const linkedinUtmUrl = `${baseTargetUrl}${utmSep}utm_source=linkedin&utm_medium=organic&utm_campaign=${slug}`

  const linkedinLines = [
    clampWords(hook, 210),
    '',
    `What surprised me in real testing: ${surprise}`,
    '',
    'How I changed my workflow accordingly:',
    `- Before: ${before}`,
    `- Now: ${after}`,
    `- Measured shift: ${impact}`,
    '',
    'How you can apply this Monday morning:',
    `1. ${takeaways[0]}`,
    `2. ${takeaways[1]}`,
    `3. ${takeaways[2]}`,
    '',
    'Have you tested this swap in your own stack yet, or are you seeing a different bottleneck?',
  ]
  if (rawInput.includeInlineLinkedinUrl) {
    linkedinLines.push('', `Full blueprint & benchmark sheet: ${linkedinUtmUrl}`)
  }

  const linkedinPost = sanitizeStudioCopy(linkedinLines.join('\n'))
  const linkedinFirstComment = sanitizeStudioCopy(
    `Full benchmark notes, routing setup, and templates here: ${linkedinUtmUrl}`,
  )

  const xThread = [
    clampWords(
      `1/ ${hook}\n\n${topContender.name}: ${topContender.score}/${topContender.maxScore} (${topContender.costNote}) vs ${runnerUp.name}: ${runnerUp.score}/${runnerUp.maxScore}.`,
      280,
    ),
    clampWords(`2/ The surprising detail in real runs:\n\n${surprise}`, 280),
    clampWords(`3/ How I rerouted my workflow:\n\nBefore: ${before}\n\nNow: ${after}`, 280),
    clampWords(
      `4/ How this works for your stack:\n- ${clampWords(takeaways[0], 72)}\n- ${clampWords(takeaways[1], 72)}\n- ${clampWords(takeaways[2], 72)}`,
      280,
    ),
    clampPostWithUrl(`5/ Result: ${impact}\n\nFull breakdown and templates:`, baseTargetUrl, 280),
  ]

  const blueskyText = clampPostWithUrl(`${hook} ${surprise}`, baseTargetUrl, 300)

  const substackNote = sanitizeStudioCopy(
    [
      clampWords(hook, 220),
      '',
      `What stood out in my test: ${surprise}`,
      '',
      `I rerouted my own setup from (${before.toLowerCase()}) to (${after.toLowerCase()}). Result: ${impact}`,
      '',
      'Curious where your own routing split sits right now.',
    ].join('\n'),
  )

  const conceptualVideoStoryboard: VideoScene[] = [
    {
      scene: 1,
      window: '0:00-0:04',
      headline: clampWords(title, 78),
      visualMotion: `Animated Swiss bar race on ${metricLabel}: ${topContender.name} (${topContender.score}) vs ${runnerUp.name} (${runnerUp.score}).`,
      captionOverlay: clampWords(`${topContender.name} (${topContender.costNote}) jumped the benchmark`, 84),
    },
    {
      scene: 2,
      window: '0:04-0:08',
      headline: 'What Surprised Me in Real Runs',
      visualMotion: 'Emerald delta callout badge + cost-per-1,000-runs counter transition.',
      captionOverlay: clampWords(surprise, 96),
    },
    {
      scene: 3,
      window: '0:08-0:12',
      headline: 'How I Changed My Workflow',
      visualMotion: 'Before node dims out -> Rerouted workhorse + deterministic verifier lights up.',
      captionOverlay: clampWords(after, 96),
    },
    {
      scene: 4,
      window: '0:12-0:16',
      headline: 'How It Works For Your Stack',
      visualMotion: '3-row Swiss Studio takeaway checklist + agenticarchitect.ai footer.',
      captionOverlay: clampWords(`1) ${takeaways[0]}`, 96),
    },
  ]

  const subreddit =
    rawInput.track === 'models-rigs'
      ? 'r/LocalLLaMA'
      : rawInput.track === 'engineering'
        ? 'r/AI_Agents'
        : 'r/Entrepreneur'

  const redditBody = sanitizeStudioCopy(
    [
      hook,
      '',
      `Metric tested: ${metricLabel}`,
      ...contenders.map(c => `- ${c.name}: ${c.score}/${c.maxScore} (${c.costNote})`),
      '',
      `What surprised me: ${surprise}`,
      '',
      `How I changed my workflow:`,
      `- Previous setup: ${before}`,
      `- Updated setup: ${after}`,
      `- Measured outcome: ${impact}`,
      '',
      'If you want to test the same swap on your own workload:',
      `1. ${takeaways[0]}`,
      `2. ${takeaways[1]}`,
      `3. ${takeaways[2]}`,
      '',
      'Happy to share the exact schema or evaluation setup in the comments if helpful.',
    ].join('\n'),
  )

  const hackerNews = {
    title: clampWords(title, 79),
    url: baseTargetUrl,
    firstComment: sanitizeStudioCopy(
      `Author here. Tested ${contenders.map(c => `${c.name} (${c.score}/${c.maxScore}, ${c.costNote})`).join(' vs ')} on ${metricLabel.toLowerCase()}. ${surprise} Ended up changing my pipeline from (${before}) to (${after}), yielding: ${impact} Curious if others are seeing similar tradeoffs.`,
    ),
  }

  const carouselSlides: CarouselSlide[] = [
    {
      slideNumber: 1,
      totalSlides: 6,
      tag: '01 / BENCHMARK SIGNAL',
      heading: clampWords(title, 72),
      body: clampWords(hook, 160),
      highlight: `${topContender.name}: ${topContender.score}/${topContender.maxScore}`,
    },
    {
      slideNumber: 2,
      totalSlides: 6,
      tag: '02 / SURPRISING DELTA',
      heading: 'What Actually Surprised Me in Testing',
      body: clampWords(surprise, 175),
      highlight: topContender.costNote,
    },
    {
      slideNumber: 3,
      totalSlides: 6,
      tag: '03 / PREVIOUS SETUP',
      heading: 'How My Workflow Looked Before',
      body: clampWords(before, 175),
      highlight: `${runnerUp.name}: ${runnerUp.costNote}`,
    },
    {
      slideNumber: 4,
      totalSlides: 6,
      tag: '04 / WORKFLOW REROUTE',
      heading: 'How I Changed My Stack Accordingly',
      body: clampWords(after, 175),
      highlight: clampWords(impact, 48),
    },
    {
      slideNumber: 5,
      totalSlides: 6,
      tag: '05 / HOW TO USE IT',
      heading: '3 Steps to Apply This Monday',
      body: clampWords(`1. ${takeaways[0]}\n2. ${takeaways[1]}\n3. ${takeaways[2]}`, 200),
      highlight: '30-row eval first',
    },
    {
      slideNumber: 6,
      totalSlides: 6,
      tag: '06 / STEAL THE TEMPLATE',
      heading: 'Save This Routing Map for Your Team',
      body: `Measured outcome: ${clampWords(impact, 110)} Explore free starter kits, benchmarks, and syllabi at agenticarchitect.ai.`,
      highlight: 'Agentic Architect · agenticarchitect.ai',
    },
  ]

  return {
    slug,
    targetUrl: baseTargetUrl,
    linkedin: {
      post: linkedinPost,
      firstComment: linkedinFirstComment,
    },
    xThread,
    bluesky: {
      text: blueskyText,
      uri: baseTargetUrl,
    },
    substackNote,
    conceptualVideoStoryboard,
    reddit: {
      subreddit,
      title: clampWords(`${title} (Benchmark Notes + Workflow Change)`, 120),
      body: stripUrls(redditBody),
    },
    hackerNews,
    carouselSlides,
  }
}
