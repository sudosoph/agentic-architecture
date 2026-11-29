import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { getWorkerEnv } from '@/lib/cloudflare-env'
import { fetchLiveRadarItems } from '@/scripts/brand-radar.mjs'
import {
  draftNewsReaction,
  draftSituationalReplyOptions,
  draftWarmScopingFollowup,
  fetchLiveSubstackComments,
  loadReplyQueue,
  updateReplyStatus,
} from '@/scripts/comment-copilot.mjs'
import pendingRepliesData from '@/content/queue/pending-replies.json'
import radarLatestData from '@/content/queue/radar-latest.json'
import editorialCalendarData from '@/content/queue/editorial-calendar.json'
import dailyPresenceData from '@/content/queue/daily-presence.json'
import topicBacklogData from '@/content/queue/topic-backlog.json'
import { blogPosts } from '@/lib/blog-manifest.generated'
import {
  buildOmnichannelPack,
  sanitizeStudioCopy,
  type DiscoverableTopic,
  type RepurposeInput,
} from '@/lib/studio-repurposer'

const PRIVATE_HEADERS = {
  'Cache-Control': 'no-store, private, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow',
}

function isAllowedOrigin(request: Request) {
  if (process.env.NODE_ENV !== 'production') return true
  const origin = request.headers.get('origin')
  if (!origin) return true
  return origin === 'https://agenticarchitect.ai'
}

const CONFIGURED_GITHUB_REPO =
  getWorkerEnv('GITHUB_REPO') || 'agenticarchitect/agentic-architecture'

function ghRepoApi(repoFullName: string) {
  return `https://api.github.com/repos/${repoFullName}`
}

function safeEqual(a: string, b: string) {
  const aBuf = Buffer.from(a)
  const bBuf = Buffer.from(b)
  if (aBuf.length !== bBuf.length) return false
  return crypto.timingSafeEqual(aBuf, bBuf)
}

function sanitizeNoEmDash(input: string) {
  return String(input)
    .replace(/\u2014/g, ': ')
    .replace(/\s+--\s+/g, ': ')
}

function slugify(input: string) {
  return String(input)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
}

function ghHeaders(pat: string) {
  return {
    Authorization: `Bearer ${pat}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'agenticarchitect-cloud-studio',
    'Content-Type': 'application/json',
  }
}

async function resolveAuth(request: Request): Promise<{
  authorized: boolean
  githubPat: string | null
  repoFullName: string
  mode: 'local' | 'studio_token' | 'github_pat' | 'unauthorized'
}> {
  const headerPat = request.headers.get('x-github-pat')?.trim() || ''
  const headerStudio = request.headers.get('x-studio-token')?.trim() || ''
  const envStudio = getWorkerEnv('STUDIO_ACCESS_TOKEN') || ''
  const envPat = getWorkerEnv('GITHUB_PAT') || ''

  if (process.env.NODE_ENV !== 'production') {
    return {
      authorized: true,
      githubPat: headerPat || envPat || null,
      repoFullName: CONFIGURED_GITHUB_REPO,
      mode: 'local',
    }
  }

  if (envStudio && headerStudio && safeEqual(headerStudio, envStudio)) {
    return {
      authorized: true,
      githubPat: headerPat || envPat || null,
      repoFullName: CONFIGURED_GITHUB_REPO,
      mode: 'studio_token',
    }
  }

  if (headerPat) {
    // 1. Check explicit GITHUB_REPO if configured
    const directCheck = await fetch(ghRepoApi(CONFIGURED_GITHUB_REPO), {
      headers: ghHeaders(headerPat),
    })
    if (directCheck.ok) {
      const repoInfo = (await directCheck.json()) as {
        full_name?: string
        permissions?: { push?: boolean }
      }
      if (repoInfo.permissions?.push) {
        return {
          authorized: true,
          githubPat: headerPat,
          repoFullName: repoInfo.full_name || CONFIGURED_GITHUB_REPO,
          mode: 'github_pat',
        }
      }
    }

    // 2. Auto-discover owner's agentic-architecture repository via GitHub PAT
    const ownedRes = await fetch(
      'https://api.github.com/user/repos?affiliation=owner&per_page=100',
      { headers: ghHeaders(headerPat) },
    )
    if (ownedRes.ok) {
      const repos = (await ownedRes.json()) as Array<{
        name?: string
        full_name?: string
        permissions?: { push?: boolean }
      }>
      const match = repos.find(r => r.name === 'agentic-architecture' && r.permissions?.push)
      if (match?.full_name) {
        return {
          authorized: true,
          githubPat: headerPat,
          repoFullName: match.full_name,
          mode: 'github_pat',
        }
      }
    }
  }

  return {
    authorized: false,
    githubPat: null,
    repoFullName: CONFIGURED_GITHUB_REPO,
    mode: 'unauthorized',
  }
}

async function upsertGitHubFile({
  pat,
  repoFullName,
  filePath,
  content,
  message,
  branch = 'main',
}: {
  pat: string
  repoFullName: string
  filePath: string
  content: string
  message: string
  branch?: string
}) {
  const apiBase = ghRepoApi(repoFullName)
  let sha: string | undefined
  const existing = await fetch(
    `${apiBase}/contents/${filePath}?ref=${encodeURIComponent(branch)}`,
    { headers: ghHeaders(pat) },
  )
  if (existing.ok) {
    const json = (await existing.json()) as { sha?: string }
    sha = json.sha
  }

  const putRes = await fetch(`${apiBase}/contents/${filePath}`, {
    method: 'PUT',
    headers: ghHeaders(pat),
    body: JSON.stringify({
      message,
      content: Buffer.from(content, 'utf8').toString('base64'),
      branch,
      ...(sha ? { sha } : {}),
    }),
  })

  if (!putRes.ok) {
    const detail = await putRes.text()
    throw new Error(`GitHub commit failed (${putRes.status}): ${detail.slice(0, 200)}`)
  }
  return putRes.json()
}

function getConfiguredChannels(githubPat: string | null) {
  const hasGithub = Boolean(githubPat || getWorkerEnv('GITHUB_PAT'))
  return {
    github: hasGithub,
    linkedin: Boolean(getWorkerEnv('LINKEDIN_ACCESS_TOKEN') && getWorkerEnv('LINKEDIN_AUTHOR_URN')),
    bluesky: Boolean(getWorkerEnv('BLUESKY_IDENTIFIER') && getWorkerEnv('BLUESKY_APP_PASSWORD')),
    devto: Boolean(getWorkerEnv('DEVTO_API_KEY')),
    hashnode: Boolean(getWorkerEnv('HASHNODE_PAT') && getWorkerEnv('HASHNODE_PUBLICATION_ID')),
    webhook: Boolean(getWorkerEnv('SOCIAL_QUEUE_WEBHOOK_URL')),
    llm: Boolean(
      getWorkerEnv('GEMINI_API_KEY') ||
        getWorkerEnv('ANTHROPIC_API_KEY') ||
        getWorkerEnv('OPENAI_API_KEY'),
    ),
    githubActionsDispatch: hasGithub,
  }
}

function getPostSummaries() {
  return blogPosts
    .filter(p => !p.frontmatter.draft)
    .map(p => ({
      slug: p.slug,
      title: p.frontmatter.title,
      description: p.frontmatter.description,
      track: p.frontmatter.track || 'engineering',
      briefing: Array.isArray(p.frontmatter.briefing) ? p.frontmatter.briefing : [],
    }))
}

export async function GET(request: Request) {
  const auth = await resolveAuth(request)
  if (!auth.authorized) {
    return NextResponse.json(
      { error: 'Unauthorized: repository owner credentials required.' },
      { status: 401, headers: PRIVATE_HEADERS },
    )
  }

  const configuredChannels = getConfiguredChannels(auth.githubPat)
  const posts = getPostSummaries()

  if (process.env.NODE_ENV !== 'production') {
    const radarPath = path.join(process.cwd(), 'content/queue/radar-latest.json')
    const radar = fs.existsSync(radarPath)
      ? JSON.parse(fs.readFileSync(radarPath, 'utf8'))
      : radarLatestData
    const topicsPath = path.join(process.cwd(), 'content/queue/topic-backlog.json')
    const topics = fs.existsSync(topicsPath)
      ? JSON.parse(fs.readFileSync(topicsPath, 'utf8'))
      : topicBacklogData
    const replies = loadReplyQueue()
    return NextResponse.json(
      {
        ok: true,
        mode: auth.mode,
        configuredChannels,
        topics,
        posts,
        radar,
        replies,
        calendar: editorialCalendarData,
        presence: dailyPresenceData,
      },
      { headers: PRIVATE_HEADERS },
    )
  }

  return NextResponse.json(
    {
      ok: true,
      mode: auth.mode,
      hasGitHubWrite: Boolean(auth.githubPat),
      configuredChannels,
      topics: topicBacklogData,
      posts,
      radar: radarLatestData,
      replies: pendingRepliesData,
      calendar: editorialCalendarData,
      presence: dailyPresenceData,
    },
    { headers: PRIVATE_HEADERS },
  )
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { error: 'Forbidden origin.' },
      { status: 403, headers: PRIVATE_HEADERS },
    )
  }

  const auth = await resolveAuth(request)
  if (!auth.authorized) {
    return NextResponse.json(
      { error: 'Unauthorized: repository owner credentials required.' },
      { status: 401, headers: PRIVATE_HEADERS },
    )
  }

  const body = await request.json()

  if (body.action === 'verify-auth') {
    return NextResponse.json(
      {
        ok: true,
        mode: auth.mode,
        hasGitHubWrite: Boolean(auth.githubPat),
        configuredChannels: getConfiguredChannels(auth.githubPat),
        topics: topicBacklogData,
        posts: getPostSummaries(),
        radar: radarLatestData,
        replies: pendingRepliesData,
        calendar: editorialCalendarData,
        presence: dailyPresenceData,
      },
      { headers: PRIVATE_HEADERS },
    )
  }

function buildBlueskyLinkFacets(text: string) {
  const encoder = new TextEncoder()
  const facets: Array<{
    index: { byteStart: number; byteEnd: number }
    features: Array<{ $type: 'app.bsky.richtext.facet#link'; uri: string }>
  }> = []
  const urlRe = /https?:\/\/[^\s)]+/g
  let match: RegExpExecArray | null
  while ((match = urlRe.exec(text)) !== null) {
    const uri = match[0].replace(/[.,;:!?]+$/, '')
    const byteStart = encoder.encode(text.slice(0, match.index)).byteLength
    const byteEnd = byteStart + encoder.encode(uri).byteLength
    facets.push({
      index: { byteStart, byteEnd },
      features: [{ $type: 'app.bsky.richtext.facet#link', uri }],
    })
  }
  return facets
}

  if (body.action === 'generate-omnichannel-pack') {
    const input = (body.input || {}) as RepurposeInput
    const pack = buildOmnichannelPack(input)
    const geminiKey = getWorkerEnv('GEMINI_API_KEY')
    if (geminiKey && body.useLlm === true) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `Rewrite this Substack Note in crisp first-person AI architect voice with zero em-dashes and zero cliches:\n\n${pack.substackNote}`,
                    },
                  ],
                },
              ],
            }),
          },
        )
        if (res.ok) {
          const json = (await res.json()) as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
          }
          const candidateText = json.candidates?.[0]?.content?.parts?.[0]?.text
          if (candidateText) {
            pack.substackNote = sanitizeStudioCopy(candidateText)
            return NextResponse.json({ ok: true, pack, mode: 'llm' }, { headers: PRIVATE_HEADERS })
          }
        }
      } catch {
        // Fall through to deterministic pack
      }
    }
    return NextResponse.json(
      { ok: true, pack, mode: 'deterministic' },
      { headers: PRIVATE_HEADERS },
    )
  }

  if (body.action === 'save-topic-statuses') {
    const statuses = (body.statuses || {}) as Record<string, 'ready' | 'drafting' | 'published'>
    const baseTopics = topicBacklogData as DiscoverableTopic[]
    const updatedTopics = baseTopics.map(t => ({
      ...t,
      status: statuses[t.id] || t.status,
    }))

    if (process.env.NODE_ENV !== 'production') {
      const tPath = path.join(process.cwd(), 'content/queue/topic-backlog.json')
      fs.writeFileSync(tPath, `${JSON.stringify(updatedTopics, null, 2)}\n`, 'utf8')
      return NextResponse.json({ ok: true, topics: updatedTopics }, { headers: PRIVATE_HEADERS })
    }

    if (!auth.githubPat) {
      return NextResponse.json(
        { error: 'Add a GitHub PAT in Studio to sync topic statuses to the repository.' },
        { status: 400, headers: PRIVATE_HEADERS },
      )
    }

    await upsertGitHubFile({
      pat: auth.githubPat,
      repoFullName: auth.repoFullName,
      filePath: 'content/queue/topic-backlog.json',
      content: `${JSON.stringify(updatedTopics, null, 2)}\n`,
      message: 'chore(studio): sync Discoverable topic backlog statuses',
    })
    return NextResponse.json(
      { ok: true, topics: updatedTopics, committed: true },
      { headers: PRIVATE_HEADERS },
    )
  }

  if (body.action === 'publish-single-channel') {
    const platform = String(body.platform || '').toLowerCase()
    const cleanText = sanitizeStudioCopy(String(body.text || ''))
    const cleanSlug = slugify(String(body.slug || ''))
    const canonicalUrl = String(body.canonicalUrl || 'https://agenticarchitect.ai')

    // 1. Direct Edge Publish for Bluesky AT Protocol when Worker secrets exist
    if (platform === 'bluesky') {
      const identifier = getWorkerEnv('BLUESKY_IDENTIFIER')
      const appPassword = getWorkerEnv('BLUESKY_APP_PASSWORD')
      if (identifier && appPassword && cleanText) {
        const sessionRes = await fetch('https://bsky.social/xrpc/com.atproto.server.createSession', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier, password: appPassword }),
        })
        if (!sessionRes.ok) {
          return NextResponse.json(
            { error: `Bluesky auth failed (${sessionRes.status}).` },
            { status: 502, headers: PRIVATE_HEADERS },
          )
        }
        const session = (await sessionRes.json()) as { accessJwt: string; did: string }
        const trimmedBsky = cleanText.slice(0, 300)
        const facets = buildBlueskyLinkFacets(trimmedBsky)
        const recordRes = await fetch('https://bsky.social/xrpc/com.atproto.repo.createRecord', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${session.accessJwt}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            repo: session.did,
            collection: 'app.bsky.feed.post',
            record: {
              $type: 'app.bsky.feed.post',
              text: trimmedBsky,
              ...(facets.length > 0 ? { facets } : {}),
              createdAt: new Date().toISOString(),
            },
          }),
        })
        if (!recordRes.ok) {
          return NextResponse.json(
            { error: `Bluesky post failed (${recordRes.status}).` },
            { status: 502, headers: PRIVATE_HEADERS },
          )
        }
        return NextResponse.json({ ok: true, mode: 'direct', platform }, { headers: PRIVATE_HEADERS })
      }
    }

    // 2. Direct Edge Publish for LinkedIn Official Posts REST API when Worker secrets exist
    if (platform === 'linkedin') {
      const accessToken = getWorkerEnv('LINKEDIN_ACCESS_TOKEN')
      const rawAuthorUrn = getWorkerEnv('LINKEDIN_AUTHOR_URN')
      if (accessToken && rawAuthorUrn && cleanText) {
        const authorUrn = rawAuthorUrn.startsWith('urn:li:')
          ? rawAuthorUrn
          : `urn:li:person:${rawAuthorUrn}`
        const liRes = await fetch('https://api.linkedin.com/rest/posts', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
            'LinkedIn-Version': '202601',
            'X-Restli-Protocol-Version': '2.0.0',
          },
          body: JSON.stringify({
            author: authorUrn,
            commentary: cleanText,
            visibility: 'PUBLIC',
            distribution: {
              feedDistribution: 'MAIN_FEED',
              targetEntities: [],
              thirdPartyDistributionChannels: [],
            },
            lifecycleState: 'PUBLISHED',
            isReshareDisabledByAuthor: false,
          }),
        })
        if (!liRes.ok) {
          return NextResponse.json(
            { error: `LinkedIn API returned ${liRes.status}.` },
            { status: 502, headers: PRIVATE_HEADERS },
          )
        }
        return NextResponse.json({ ok: true, mode: 'direct', platform }, { headers: PRIVATE_HEADERS })
      }
    }

    // 2B. Direct Edge Publish for Dev.to Official API when Worker secret exists
    if (platform === 'devto') {
      const devtoKey = getWorkerEnv('DEVTO_API_KEY')
      if (devtoKey && cleanText) {
        const devRes = await fetch('https://dev.to/api/articles', {
          method: 'POST',
          headers: {
            'api-key': devtoKey,
            'Content-Type': 'application/json',
            Accept: 'application/vnd.forem.api-v1+json',
            'User-Agent': 'agenticarchitect-official-syndicator/1.0',
          },
          body: JSON.stringify({
            article: {
              title: sanitizeStudioCopy(String(body.title || 'Field Benchmark & Workflow Reroute')),
              published: true,
              body_markdown: cleanText,
              canonical_url: canonicalUrl,
              tags: ['ai', 'architecture', 'automation'],
            },
          }),
        })
        if (!devRes.ok) {
          return NextResponse.json(
            { error: `Dev.to API returned ${devRes.status}.` },
            { status: 502, headers: PRIVATE_HEADERS },
          )
        }
        return NextResponse.json({ ok: true, mode: 'direct', platform }, { headers: PRIVATE_HEADERS })
      }
    }

    // 2C. Direct Edge Publish for Hashnode Official GraphQL API when Worker secrets exist
    if (platform === 'hashnode') {
      const hnPat = getWorkerEnv('HASHNODE_PAT')
      const pubId = getWorkerEnv('HASHNODE_PUBLICATION_ID')
      if (hnPat && pubId && cleanText) {
        const hnRes = await fetch('https://gql.hashnode.com', {
          method: 'POST',
          headers: {
            Authorization: hnPat,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            query:
              'mutation PublishPost($input: PublishPostInput!) { publishPost(input: $input) { post { id url } } }',
            variables: {
              input: {
                publicationId: pubId,
                title: sanitizeStudioCopy(String(body.title || 'Field Benchmark & Workflow Reroute')),
                contentMarkdown: cleanText,
                originalArticleURL: canonicalUrl,
                tags: [{ slug: 'ai', name: 'ai' }],
              },
            },
          }),
        })
        if (!hnRes.ok) {
          return NextResponse.json(
            { error: `Hashnode API returned ${hnRes.status}.` },
            { status: 502, headers: PRIVATE_HEADERS },
          )
        }
        return NextResponse.json({ ok: true, mode: 'direct', platform }, { headers: PRIVATE_HEADERS })
      }
    }

    // 3. Direct Edge Publish for Webhook Queue when Worker secret exists
    if (platform === 'webhook') {
      const webhookUrl = getWorkerEnv('SOCIAL_QUEUE_WEBHOOK_URL')
      if (webhookUrl && cleanText) {
        const whRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            platform,
            title: sanitizeStudioCopy(String(body.title || '')),
            text: cleanText,
            canonicalUrl,
            slug: cleanSlug,
          }),
        })
        if (!whRes.ok) {
          return NextResponse.json(
            { error: `Webhook returned ${whRes.status}.` },
            { status: 502, headers: PRIVATE_HEADERS },
          )
        }
        return NextResponse.json({ ok: true, mode: 'direct', platform }, { headers: PRIVATE_HEADERS })
      }
    }

    // 4. Fallback to GitHub Actions crosspost-on-publish.yml when GITHUB_PAT + published slug exist
    if (auth.githubPat && cleanSlug) {
      const dispatch = await fetch(
        `${ghRepoApi(auth.repoFullName)}/actions/workflows/crosspost-on-publish.yml/dispatches`,
        {
          method: 'POST',
          headers: ghHeaders(auth.githubPat),
          body: JSON.stringify({
            ref: 'main',
            inputs: {
              slug: cleanSlug,
              platforms: platform || 'all',
              dry_run: 'false',
              force: body.force ? 'true' : 'false',
            },
          }),
        },
      )
      if (!dispatch.ok) {
        const errText = await dispatch.text()
        return NextResponse.json(
          { error: `GitHub Actions dispatch returned ${dispatch.status}: ${errText.slice(0, 140)}` },
          { status: 502, headers: PRIVATE_HEADERS },
        )
      }
      return NextResponse.json(
        {
          ok: true,
          mode: 'github_actions',
          platform,
          actionsUrl: `https://github.com/${auth.repoFullName}/actions/workflows/crosspost-on-publish.yml`,
        },
        { headers: PRIVATE_HEADERS },
      )
    }

    return NextResponse.json(
      {
        error: `Channel "${platform}" is not configured in Worker secrets yet. Add its official API token or connect a GitHub PAT with a published essay slug to dispatch via GitHub Actions.`,
      },
      { status: 400, headers: PRIVATE_HEADERS },
    )
  }

  if (body.action === 'sync-substack-comments') {
    const base =
      process.env.NODE_ENV !== 'production'
        ? loadReplyQueue()
        : Array.isArray(pendingRepliesData)
          ? pendingRepliesData
          : []
    const synced = await fetchLiveSubstackComments({ existingItems: base })

    if (process.env.NODE_ENV !== 'production') {
      const qPath = path.join(process.cwd(), 'content/queue/pending-replies.json')
      fs.mkdirSync(path.dirname(qPath), { recursive: true })
      fs.writeFileSync(qPath, `${JSON.stringify(synced, null, 2)}\n`, 'utf8')
    } else if (auth.githubPat && body.commitToGitHub) {
      await upsertGitHubFile({
        pat: auth.githubPat,
        repoFullName: auth.repoFullName,
        filePath: 'content/queue/pending-replies.json',
        content: `${JSON.stringify(synced, null, 2)}\n`,
        message: 'chore(comments): sync live incoming Substack reader comments',
      })
    }

    return NextResponse.json({ ok: true, replies: synced }, { headers: PRIVATE_HEADERS })
  }

  if (body.action === 'draft-situation') {
    const situation = String(body.situation || 'reply')
    const draft =
      situation === 'news'
        ? draftNewsReaction({
            headline: body.headline,
            source: body.source,
            take: body.take,
          })
        : situation === 'inquiry'
          ? draftWarmScopingFollowup({
              name: body.name,
              company: body.company,
              bottleneck: body.bottleneck,
            })
          : {
              situation: 'reply',
              options: draftSituationalReplyOptions({
                commenterName: body.name || 'Reader',
                commentBody: body.comment || '',
              }),
            }
    return NextResponse.json({ ok: true, draft }, { headers: PRIVATE_HEADERS })
  }

  if (body.action === 'refresh-radar') {
    const items = await fetchLiveRadarItems()
    const payload = { updatedAt: new Date().toISOString(), items }

    if (process.env.NODE_ENV !== 'production') {
      const radarPath = path.join(process.cwd(), 'content/queue/radar-latest.json')
      fs.mkdirSync(path.dirname(radarPath), { recursive: true })
      fs.writeFileSync(radarPath, JSON.stringify(payload, null, 2), 'utf8')
    } else if (auth.githubPat && body.commitToGitHub) {
      await upsertGitHubFile({
        pat: auth.githubPat,
        repoFullName: auth.repoFullName,
        filePath: 'content/queue/radar-latest.json',
        content: `${JSON.stringify(payload, null, 2)}\n`,
        message: 'chore(radar): refresh live trend signals from browser studio',
      })
    }

    return NextResponse.json({ ok: true, radar: payload })
  }

  if (body.action === 'update-reply') {
    if (process.env.NODE_ENV !== 'production') {
      const replies = updateReplyStatus(body.id, {
        status: body.status,
        editedReply: body.draftReply,
      })
      return NextResponse.json({ ok: true, replies })
    }

type ReplyQueueItem = {
  id: string
  status: string
  draftReply: string
  [key: string]: unknown
}

    const baseReplies: ReplyQueueItem[] = Array.isArray(pendingRepliesData)
      ? (pendingRepliesData as ReplyQueueItem[])
      : []
    const updated = baseReplies.map(item =>
      String(item.id) === String(body.id)
        ? {
            ...item,
            status: body.status || item.status,
            draftReply: sanitizeNoEmDash(body.draftReply ?? item.draftReply),
            updatedAt: new Date().toISOString(),
          }
        : item,
    )

    if (auth.githubPat) {
      await upsertGitHubFile({
        pat: auth.githubPat,
        repoFullName: auth.repoFullName,
        filePath: 'content/queue/pending-replies.json',
        content: `${JSON.stringify(updated, null, 2)}\n`,
        message: `chore(replies): mark reply ${body.id} ${body.status || 'approved'}`,
      })
    }

    return NextResponse.json({ ok: true, replies: updated, committed: Boolean(auth.githubPat) })
  }

  if (body.action === 'publish-mdx') {
    const title = sanitizeNoEmDash(String(body.title || '').trim())
    const slug = slugify(body.slug || title)
    const description = sanitizeNoEmDash(String(body.description || '').trim())
    const track = ['small-business', 'models-rigs', 'engineering'].includes(body.track)
      ? body.track
      : 'engineering'
    const rawBody = sanitizeNoEmDash(String(body.content || '').trim())
    const publishMode = body.publishMode === 'main' ? 'main' : 'pr'

    if (!title || !slug || !description || !rawBody) {
      return NextResponse.json(
        { error: 'Title, description, and article body are required.' },
        { status: 400 },
      )
    }

    const today = new Date().toISOString().slice(0, 10)
    const cleanDesc = description.replace(/"/g, "'")
    const mdxFile = [
      '---',
      `title: "${title.replace(/"/g, "'")}"`,
      `slug: ${slug}`,
      `publishedDate: "${today}"`,
      `description: "${cleanDesc}"`,
      'briefing:',
      `  - "${cleanDesc}"`,
      '  - "Separates everyday model routing from steps that still need a clear human sign-off."',
      '  - "Includes practical checks and ownership boundaries your own team can run."',
      `track: "${track}"`,
      'tags: ["workflows", "architecture", "operations"]',
      '---',
      '',
      rawBody,
      '',
    ].join('\n')

    const relPath = `content/blog/${slug}.mdx`

    if (!auth.githubPat) {
      if (process.env.NODE_ENV !== 'production') {
        const localFile = path.join(process.cwd(), relPath)
        fs.writeFileSync(localFile, mdxFile, 'utf8')
        return NextResponse.json({
          ok: true,
          savedLocal: relPath,
          url: `/blog/${slug}`,
        })
      }
      return NextResponse.json(
        { error: 'Add a GitHub PAT in Studio to commit posts directly from the browser.' },
        { status: 400 },
      )
    }

    if (publishMode === 'main') {
      await upsertGitHubFile({
        pat: auth.githubPat,
        repoFullName: auth.repoFullName,
        filePath: relPath,
        content: mdxFile,
        message: `feat(blog): publish ${slug} via browser studio`,
        branch: 'main',
      })
      return NextResponse.json({
        ok: true,
        publishedBranch: 'main',
        liveUrl: `https://agenticarchitect.ai/blog/${slug}`,
      })
    }

    const repoApi = ghRepoApi(auth.repoFullName)

    // Create branch + PR for 1-click browser review
    const refRes = await fetch(`${repoApi}/git/ref/heads/main`, {
      headers: ghHeaders(auth.githubPat),
    })
    if (!refRes.ok) {
      return NextResponse.json({ error: 'Could not read main branch SHA from GitHub.' }, { status: 502 })
    }
    const refJson = (await refRes.json()) as { object: { sha: string } }
    const branchName = `post/${slug}-${Date.now().toString(36)}`

    const createRef = await fetch(`${repoApi}/git/refs`, {
      method: 'POST',
      headers: ghHeaders(auth.githubPat),
      body: JSON.stringify({
        ref: `refs/heads/${branchName}`,
        sha: refJson.object.sha,
      }),
    })
    if (!createRef.ok) {
      return NextResponse.json({ error: 'Could not create draft branch on GitHub.' }, { status: 502 })
    }

    await upsertGitHubFile({
      pat: auth.githubPat,
      repoFullName: auth.repoFullName,
      filePath: relPath,
      content: mdxFile,
      message: `feat(blog): draft ${slug} via browser studio`,
      branch: branchName,
    })

    const prRes = await fetch(`${repoApi}/pulls`, {
      method: 'POST',
      headers: ghHeaders(auth.githubPat),
      body: JSON.stringify({
        title: `Publish playbook: ${title}`,
        head: branchName,
        base: 'main',
        body: `Created from **Agentic Architect Cloud Studio** (\`/studio\`) with zero local \`npm\`.\n\n- **Canonical URL once merged:** \`https://agenticarchitect.ai/blog/${slug}\`\n- **Track:** \`${track}\`\n\nMerge this PR from GitHub web or mobile to auto-build manifests, recompile *The Sovereign Stack*, deploy to Cloudflare Workers, and ping IndexNow.`,
      }),
    })

    const prJson = (await prRes.json()) as { html_url?: string }
    return NextResponse.json({
      ok: true,
      prUrl: prJson.html_url || `https://github.com/${auth.repoFullName}/pulls`,
    })
  }

  if (body.action === 'trigger-weekly-workflow') {
    if (!auth.githubPat) {
      return NextResponse.json(
        { error: 'Connect a GitHub PAT with Actions write permission (or click Run Workflow on GitHub).' },
        { status: 400 },
      )
    }
    const dispatch = await fetch(
      `${ghRepoApi(auth.repoFullName)}/actions/workflows/weekly-radar.yml/dispatches`,
      {
        method: 'POST',
        headers: ghHeaders(auth.githubPat),
        body: JSON.stringify({
          ref: 'main',
          inputs: body.topicTitle ? { topic_title: sanitizeNoEmDash(String(body.topicTitle)) } : {},
        }),
      },
    )
    if (!dispatch.ok) {
      const errText = await dispatch.text()
      return NextResponse.json(
        { error: `Workflow dispatch returned ${dispatch.status}: ${errText.slice(0, 160)}` },
        { status: 502 },
      )
    }
    return NextResponse.json({
      ok: true,
      actionsUrl: `https://github.com/${auth.repoFullName}/actions/workflows/weekly-radar.yml`,
    })
  }

  if (body.action === 'trigger-crosspost-workflow') {
    if (!auth.githubPat) {
      return NextResponse.json(
        { error: 'Connect a GitHub PAT with Actions write permission to dispatch cross-posting.' },
        { status: 400 },
      )
    }
    const cleanSlug = slugify(String(body.slug || ''))
    if (!cleanSlug) {
      return NextResponse.json({ error: 'Provide a published post slug to syndicate.' }, { status: 400 })
    }
    const dispatch = await fetch(
      `${ghRepoApi(auth.repoFullName)}/actions/workflows/crosspost-on-publish.yml/dispatches`,
      {
        method: 'POST',
        headers: ghHeaders(auth.githubPat),
        body: JSON.stringify({
          ref: 'main',
          inputs: {
            slug: cleanSlug,
            platforms: String(body.platforms || 'all'),
            dry_run: body.dryRun === false ? 'false' : 'true',
          },
        }),
      },
    )
    if (!dispatch.ok) {
      const errText = await dispatch.text()
      return NextResponse.json(
        { error: `Cross-post workflow dispatch returned ${dispatch.status}: ${errText.slice(0, 160)}` },
        { status: 502 },
      )
    }
    return NextResponse.json({
      ok: true,
      actionsUrl: `https://github.com/${auth.repoFullName}/actions/workflows/crosspost-on-publish.yml`,
    })
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
}
