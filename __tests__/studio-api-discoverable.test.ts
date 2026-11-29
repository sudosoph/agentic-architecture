import { describe, it, expect, vi, afterEach } from 'vitest'
import { GET as getStudio, POST as postStudio } from '@/app/api/studio/route'

describe('/api/studio Discoverable Pack & Hybrid Channel Publishing', () => {
  const originalEnv = { ...process.env }

  afterEach(() => {
    process.env = { ...originalEnv }
    vi.restoreAllMocks()
  })

  it('returns configuredChannels booleans, 25 topics, and 37 post summaries on GET without leaking secrets', async () => {
    process.env.BLUESKY_IDENTIFIER = 'sophia.bsky.social'
    process.env.BLUESKY_APP_PASSWORD = 'super_secret_app_pw'
    const res = await getStudio(new Request('http://localhost:3000/api/studio'))
    expect(res.status).toBe(200)
    const raw = await res.text()
    expect(raw).not.toContain('super_secret_app_pw')
    const data = JSON.parse(raw)
    expect(data.configuredChannels.bluesky).toBe(true)
    expect(data.topics).toHaveLength(25)
    expect(data.posts.length).toBeGreaterThanOrEqual(37)
  })

  it('generates deterministic omnichannel packs via generate-omnichannel-pack', async () => {
    const res = await postStudio(
      new Request('http://localhost:3000/api/studio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generate-omnichannel-pack',
          input: {
            title: 'Gemini 4 Neon vs. OpenAI Routing Shift',
            surpriseNote: 'Neon hit 94% tool schema pass rate at 62% lower cost.',
            beforeWorkflow: 'All calls on one frontier model.',
            afterWorkflow: 'Frontier planner + Neon extraction + Zod verifier.',
            impact: '62% lower API spend.',
            howItWorksForYou: ['Benchmark 30 rows', 'Swap extraction first', 'Keep human gate'],
          },
        }),
      }),
    )
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.ok).toBe(true)
    expect(json.pack.carouselSlides).toHaveLength(6)
    expect(json.pack.conceptualVideoStoryboard).toHaveLength(4)
  })

  it('falls back to GitHub Actions workflow dispatch on publish-single-channel when Worker secrets are absent, and returns 400 when neither is configured', async () => {
    delete process.env.LINKEDIN_ACCESS_TOKEN
    delete process.env.LINKEDIN_AUTHOR_URN
    delete process.env.GITHUB_PAT

    const missingBoth = await postStudio(
      new Request('http://localhost:3000/api/studio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'publish-single-channel',
          platform: 'linkedin',
          slug: 'loop-engineering',
          text: 'Test post',
        }),
      }),
    )
    expect(missingBoth.status).toBe(400)

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 204 }))
    const fallbackRes = await postStudio(
      new Request('http://localhost:3000/api/studio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-github-pat': 'ghp_owner_pat' },
        body: JSON.stringify({
          action: 'publish-single-channel',
          platform: 'devto',
          slug: 'loop-engineering',
        }),
      }),
    )
    expect(fallbackRes.status).toBe(200)
    const fallbackJson = await fallbackRes.json()
    expect(fallbackJson.mode).toBe('github_actions')
    expect(fetchSpy).toHaveBeenCalledWith(
      expect.stringContaining('/actions/workflows/crosspost-on-publish.yml/dispatches'),
      expect.objectContaining({ method: 'POST' }),
    )
  })
})
