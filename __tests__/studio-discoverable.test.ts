import { describe, it, expect } from 'vitest'
import topicsData from '@/content/queue/topic-backlog.json'
import { checkHumanVoice } from '../scripts/comment-copilot.mjs'
import { runBrandQualityGate } from '../scripts/brand-quality-gate.mjs'
import {
  buildOmnichannelPack,
  postToRepurposeInput,
  sanitizeStudioCopy,
  topicToRepurposeInput,
  type DiscoverableTopic,
} from '@/lib/studio-repurposer'

describe('Discoverable 25-Topic Backlog & Benchmark-to-Workflow Repurposer', () => {
  it('seeds 25 non-overlapping Discoverable topics with benchmark, reroute, and B.R.E.W. fields passing brand QC', () => {
    const topics = topicsData as DiscoverableTopic[]
    expect(topics).toHaveLength(25)
    const ids = new Set(topics.map(t => t.id))
    expect(ids.size).toBe(25)
    expect(topics[0].title).toMatch(/Neon/i)
    expect(topics[0].title).toMatch(/OpenAI/i)
    for (const topic of topics) {
      expect(topic.benchmark.contenders.length).toBeGreaterThanOrEqual(2)
      expect(topic.reroute.howItWorksForYou).toHaveLength(3)
      expect(topic.brewScore).toBeGreaterThanOrEqual(7)
    }
    const qc = runBrandQualityGate()
    expect(qc.violations).toEqual([])
  })

  it('builds a 7-channel Benchmark-to-Workflow pack + 6 infographic slides + 4 faceless video scenes within platform limits', () => {
    const topics = topicsData as DiscoverableTopic[]
    const packLinkFree = buildOmnichannelPack(topicToRepurposeInput(topics[0], false))
    expect(packLinkFree.linkedin.post).not.toContain('https://')
    expect(packLinkFree.linkedin.post.toLowerCase()).not.toContain('link in comment')
    expect(packLinkFree.linkedin.firstComment).toContain('utm_source=linkedin')
    expect(packLinkFree.xThread).toHaveLength(5)
    for (const tweet of packLinkFree.xThread) {
      expect(tweet.length).toBeLessThanOrEqual(280)
    }
    expect(packLinkFree.bluesky.text.length).toBeLessThanOrEqual(300)
    expect(packLinkFree.reddit.body).not.toContain('https://')
    expect(packLinkFree.carouselSlides).toHaveLength(6)
    expect(packLinkFree.conceptualVideoStoryboard).toHaveLength(4)
    expect(checkHumanVoice(packLinkFree.substackNote).ok).toBe(true)

    const packInline = buildOmnichannelPack(topicToRepurposeInput(topics[0], true))
    expect(packInline.linkedin.post).toContain('https://agenticarchitect.ai')
  })

  it('clamps overlong inputs and strips em-dashes, robotic cliches, and CU Boulder leaks', () => {
    const dirty = buildOmnichannelPack({
      title: `${'Gemini 4 Neon vs OpenAI on Long-Context Tool Routing '.repeat(4)} — game-changer at CU Boulder`,
      surpriseNote: 'Spot on — Neon jumped 14 points on schema adherence -- while cutting cost by 62%.',
      beforeWorkflow: 'All steps routed through one expensive frontier chat model.',
      afterWorkflow: 'Planner on frontier, structured extraction rerouted to Neon, human gate on outbound.',
      impact: '62% lower cost per 1,000 runs with zero schema drops.',
      howItWorksForYou: [
        'Benchmark your own 30-row task set — never trust launch tweets.',
        'Reroute high-volume extraction first.',
        'Keep human approval on external sends.',
      ],
    })
    const serialized = JSON.stringify(dirty)
    expect(serialized).not.toContain('\u2014')
    expect(serialized).not.toContain(' -- ')
    expect(serialized.toLowerCase()).not.toContain('cu boulder')
    expect(serialized.toLowerCase()).not.toContain('game-changer')
    expect(serialized.toLowerCase()).not.toContain('spot on')
    expect(dirty.bluesky.text.length).toBeLessThanOrEqual(300)
    for (const tweet of dirty.xThread) {
      expect(tweet.length).toBeLessThanOrEqual(280)
    }

    const fromPost = postToRepurposeInput({
      slug: 'loop-engineering',
      title: 'Loop Engineering in Production',
      description: 'Isolated worktrees and deterministic verifiers.',
      track: 'engineering',
      briefing: ['Isolate state', 'Run deterministic checks', 'Cap token spend'],
    })
    expect(buildOmnichannelPack(fromPost).targetUrl).toContain('/blog/loop-engineering')
    expect(sanitizeStudioCopy('Hello — world')).toBe('Hello: world')
  })

  it('preserves double-hyphens inside URLs and CLI flags while stripping standalone Unlock and delving cliches, and keeps overlong URLs valid', () => {
    const cleaned = sanitizeStudioCopy(
      'Unlock faster routing at https://agenticarchitect.ai/blog/foo--bar with --dry-run instead of delving into wrappers.',
    )
    expect(cleaned).toContain('https://agenticarchitect.ai/blog/foo--bar')
    expect(cleaned).toContain('--dry-run')
    expect(cleaned.toLowerCase()).not.toContain('unlock')
    expect(cleaned.toLowerCase()).not.toContain('delving')

    const hugeUrl = `https://agenticarchitect.ai/sovereign-stack?${'utm_content=very_long_segment_'.repeat(12)}`
    const pack = buildOmnichannelPack({
      title: 'Overlong URL Safety Check',
      targetUrl: hugeUrl,
      surpriseNote: 'Neon beat baseline.',
      beforeWorkflow: 'Old flow.',
      afterWorkflow: 'New flow.',
      impact: 'Faster.',
      howItWorksForYou: ['Step 1', 'Step 2', 'Step 3'],
    })
    expect(pack.bluesky.text.length).toBeLessThanOrEqual(300)
    expect(pack.xThread[4].length).toBeLessThanOrEqual(280)
    expect(pack.bluesky.text).toMatch(/https:\/\/agenticarchitect\.ai\/sovereign-stack(\s|$)/)
    expect(pack.xThread[4]).toMatch(/https:\/\/agenticarchitect\.ai\/sovereign-stack(\s|$)/)
  })
})
