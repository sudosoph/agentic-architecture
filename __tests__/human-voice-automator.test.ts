import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import {
  checkHumanVoice,
  draftHumanReply,
  draftSituationalReplyOptions,
  fetchLiveSubstackComments,
  loadReplyQueue,
} from '../scripts/comment-copilot.mjs'
import {
  auditSiteHumanCopy,
  draftNewsReaction,
  draftWarmScopingFollowup,
  runSituationalAutomator,
} from '../scripts/human-editorial-automator.mjs'
import { POST as postStudio, GET as getStudio } from '@/app/api/studio/route'
import { buildDailyPresencePack } from '../scripts/weekday-presence-queue.mjs'

describe('Human Editorial Automator & Non-Robotic Comment Copilot', () => {
  it('generates three non-robotic peer reply options without sycophantic openers or em-dashes', () => {
    const options = draftSituationalReplyOptions({
      commenterName: 'Joshua Miller',
      commentBody:
        "People stop reading what they approve when volume is high. Rung 2, 'AI drafts, human approves,' needs a practice behind it: approvers write their own view first, then compare.",
    })

    for (const [key, text] of Object.entries(options)) {
      const check = checkHumanVoice(text)
      expect(check.ok, `${key} failed human voice check: ${check.issues.join(', ')}`).toBe(true)
      expect(text.toLowerCase()).not.toContain('spot on')
      expect(text.toLowerCase()).not.toContain('great point')
      expect(text).toContain('Joshua')
    }

    const defaultReply = draftHumanReply({
      commenterName: 'Joshua Miller',
      commentBody: 'People stop reading what they approve when volume is high.',
    })
    expect(checkHumanVoice(defaultReply).ok).toBe(true)
  })

  it('tracks Joshua Miller Option A reply cleanly in content/queue/pending-replies.json', () => {
    const queue = loadReplyQueue() as Array<{
      authorHandle: string
      selectedOption: string
      status: string
      draftReply: string
    }>
    const joshua = queue.find(item => item.authorHandle === '@joshhmiller')
    expect(joshua).toBeTruthy()
    expect(joshua!.selectedOption).toBe('A')
    expect(joshua!.status).toBe('approved')
    expect(joshua!.draftReply).toContain('That distinction matters a lot.')
    expect(joshua!.draftReply).toContain('two shakiest assumptions')
    expect(checkHumanVoice(joshua!.draftReply).ok).toBe(true)
  })

  it('automates news hot-takes and warm 20-min scoping follow-ups in human first-person voice', () => {
    const news = draftNewsReaction({
      headline: 'Anthropic Enterprise Seat Compression vs Usage Routing',
      source: 'Field benchmark',
    })
    expect(checkHumanVoice(news.substackNote).ok).toBe(true)
    expect(checkHumanVoice(news.newsletterColdOpen).ok).toBe(true)
    expect(checkHumanVoice(news.linkedinPost).ok).toBe(true)

    const followup = draftWarmScopingFollowup({
      name: 'Claire Rivera',
      company: 'Northstar Ops',
      bottleneck: 'automating client onboarding briefs without losing accuracy',
    })
    expect(followup.subject).toContain('Northstar Ops')
    expect(followup.body).toContain('Hi Claire,')
    expect(followup.body).toContain('Warmly,\nSophia')
    expect(checkHumanVoice(followup.body).ok).toBe(true)

    const dispatched = runSituationalAutomator({
      situation: 'reply',
      name: 'Alex Chen',
      comment: 'Seat cost gets out of hand fast across 40 people.',
    }) as { situation: string; options: { optionA: string } }
    expect(dispatched.situation).toBe('reply')
    expect(checkHumanVoice(dispatched.options.optionA).ok).toBe(true)
  })

  it('verifies core buyer-facing pages stay warm, first-person, and free of corporate "We" drift', async () => {
    const report = auditSiteHumanCopy()
    expect(report.issues).toEqual([])
    expect(report.ok).toBe(true)

    const studioRes = await postStudio(
      new Request('http://localhost:3000/api/studio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'draft-situation',
          situation: 'reply',
          name: 'Joshua Miller',
          comment: 'People stop reading what they approve when volume is high.',
        }),
      }),
    )
    expect(studioRes.status).toBe(200)
    const json = await studioRes.json()
    expect(json.ok).toBe(true)
    expect(json.draft.options.optionA).toContain('Joshua')

    // Verify /api/studio strictly rejects unauthenticated visitors in production
    const prevNodeEnv = process.env.NODE_ENV
    ;(process.env as Record<string, string | undefined>).NODE_ENV = 'production'
    try {
      const unauthGet = await getStudio(new Request('https://agenticarchitect.ai/api/studio'))
      expect(unauthGet.status).toBe(401)
      const unauthPost = await postStudio(
        new Request('https://agenticarchitect.ai/api/studio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', origin: 'https://agenticarchitect.ai' },
          body: JSON.stringify({ action: 'verify-auth' }),
        }),
      )
      expect(unauthPost.status).toBe(401)
    } finally {
      ;(process.env as Record<string, string | undefined>).NODE_ENV = prevNodeEnv
    }

    // Verify weekday presence pack builds clean non-robotic peer engagement + Substack Note
    const presence = await buildDailyPresencePack({
      fetchImpl: async () =>
        new Response(
          '<rss><channel><item><title>Why AI Pilots Stall Without Shared Workflows</title><link>https://example.com/post</link></item></channel></rss>',
          { status: 200 },
        ),
    })
    expect(presence.peerThreads.length).toBeGreaterThan(0)
    expect(checkHumanVoice(presence.todayDrafts.substackNote).ok).toBe(true)
    expect(checkHumanVoice(presence.peerThreads[0].suggestedComments.optionA).ok).toBe(true)

    // Verify live Substack comment sync pulls unanswered reader comments & drafts non-robotic replies
    const syncedComments = await fetchLiveSubstackComments({
      limitPosts: 1,
      existingItems: [],
      fetchImpl: async url => {
        if (String(url).includes('/api/v1/posts')) {
          return new Response(
            JSON.stringify({
              posts: [{ id: 226474342, slug: 'the-5-levels-of-ai-autonomy-how-smart', title: '5 Levels' }],
            }),
            { status: 200 },
          )
        }
        return new Response(
          JSON.stringify({
            comments: [
              {
                id: 396541631,
                name: 'Joshua Miller',
                handle: 'joshhmiller',
                body: 'People stop reading what they approve when volume is high.',
                children: [],
              },
            ],
          }),
          { status: 200 },
        )
      },
    })
    expect(syncedComments).toHaveLength(1)
    expect(syncedComments[0].authorName).toBe('Joshua Miller')
    expect(syncedComments[0].postUrl).toContain('/comment/396541631')
    expect(checkHumanVoice(syncedComments[0].draftReply).ok).toBe(true)
  })

  it('installs npm dependencies in every GitHub Actions workflow and guards gh pr create against permission failures', () => {
    const wfDir = path.join(process.cwd(), '.github', 'workflows')
    const wfFiles = fs.readdirSync(wfDir).filter(f => f.endsWith('.yml'))
    expect(wfFiles.length).toBeGreaterThanOrEqual(5)
    for (const file of wfFiles) {
      const raw = fs.readFileSync(path.join(wfDir, file), 'utf8')
      expect(raw, `${file} missing npm ci`).toContain('npm ci')
      if (raw.includes('gh pr create')) {
        expect(raw, `${file} unguarded gh pr create`).toContain('|| echo')
      }
    }
  })
})
