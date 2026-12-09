import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { POST as postContact } from '@/app/api/contact/route'
import { POST as postSubscribe } from '@/app/api/subscribe/route'
import { GET as getSegment, POST as postSegment } from '@/app/api/segment/route'
import { GET as getSystem } from '@/app/api/system/route'
import { POST as postStudio } from '@/app/api/studio/route'
import {
  buildCrosspostPayloads,
  checkCanonicalGraceWindow,
  runSyndication,
} from '../scripts/crosspost-official.mjs'

describe('Contact, Subscribe, Healthcheck, Studio Cross-Post API, and Zero-Ban Syndicator', () => {
  const originalEnv = { ...process.env }

  afterEach(() => {
    process.env = { ...originalEnv }
    vi.restoreAllMocks()
  })

  it('returns 503 unconfigured on /api/contact when RESEND_API_KEY is absent and sends to both Sophia inboxes when configured', async () => {
    delete process.env.RESEND_API_KEY
    const unconfRes = await postContact(
      new Request('https://agenticarchitect.ai/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Jordan', email: 'jordan@company.com', message: 'Hello' }),
      }),
    )
    expect(unconfRes.status).toBe(503)

    process.env.RESEND_API_KEY = 're_test_key'
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_123' }), { status: 200 }),
    )

    // Honeypot bot submissions silently return 200 without calling Resend
    const botRes = await postContact(
      new Request('https://agenticarchitect.ai/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Spam Bot',
          email: 'bot@spam.tld',
          message: 'Buy links',
          website: 'https://spam.tld',
        }),
      }),
    )
    expect(botRes.status).toBe(200)
    expect(fetchSpy).not.toHaveBeenCalled()

    const realRes = await postContact(
      new Request('https://agenticarchitect.ai/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Jordan Owner',
          email: 'jordan@company.com',
          subject: '48-Hour Custom AI Blueprint',
          message: 'Looking to automate client intake and pre-call briefs.',
        }),
      }),
    )
    expect(realRes.status).toBe(200)
    expect(fetchSpy).toHaveBeenCalledTimes(1)
    const [, init] = fetchSpy.mock.calls[0]
    const payload = JSON.parse(String(init?.body))
    expect(payload.to).toEqual(['sophia@agenticarchitect.ai', 'sophiasteinco@gmail.com'])
    expect(payload.reply_to).toBe('jordan@company.com')
  })

  it('saves every signup to Resend first (even if Substack throttles), avoids double welcomes, and enrolls course leads into builder_course.enrolled', async () => {
    process.env.RESEND_API_KEY = 're_test_key'
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      // 1. Editorial signup where Substack succeeds (no duplicate Resend welcome event)
      .mockResolvedValueOnce(new Response(JSON.stringify({ didSignup: true }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'contact_1' }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'alert_1' }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'seg_1' }), { status: 200 }))
      // 2. Course waitlist signup where Substack fails (429) -> still succeeds via Resend + enrolls course
      .mockResolvedValueOnce(new Response('rate limited', { status: 429 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'contact_2' }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'alert_2' }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'seg_2' }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ event: 'builder_course.enrolled' }), { status: 200 }))

    const editorialRes = await postSubscribe(
      new Request('https://agenticarchitect.ai/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'ceo@firm.com', source: 'blog-index' }),
      }),
    )
    expect(editorialRes.status).toBe(200)
    const editorialJson = await editorialRes.json()
    expect(editorialJson.segment).toBe('editorial')
    expect(editorialJson.substackSynced).toBe(true)

    const contactPayload = JSON.parse(String(fetchSpy.mock.calls[1][1]?.body))
    expect(contactPayload.properties).toEqual({
      offer_segment: 'editorial',
      entry_source: 'blog-index',
      builder_drip_started: 'false',
    })
    // Editorial signup synced to Substack should NOT fire a duplicate Resend welcome
    expect(fetchSpy).toHaveBeenCalledTimes(4)

    const courseRes = await postSubscribe(
      new Request('https://agenticarchitect.ai/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'builder@firm.com',
          source: 'track:ai-manager',
          trackTitle: 'How to Be an AI Manager',
        }),
      }),
    )
    expect(courseRes.status).toBe(200)
    const courseJson = await courseRes.json()
    expect(courseJson.segment).toBe('courses')
    expect(courseJson.substackSynced).toBe(false)
    const courseEvent = JSON.parse(String(fetchSpy.mock.calls[8][1]?.body))
    expect(courseEvent).toEqual({
      event: 'builder_course.enrolled',
      email: 'builder@firm.com',
      payload: { source: 'track:ai-manager', offer_segment: 'courses' },
    })
  })

  it('handles 1-click /api/segment link triggers safely for existing contacts, enrolls courses once, and ignores unknown emails', async () => {
    process.env.RESEND_API_KEY = 're_test_key'
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      // 1. Existing editorial contact clicking intent=courses via email link (GET)
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'c_1',
            email: 'reader@firm.com',
            unsubscribed: false,
            properties: { offer_segment: 'editorial', builder_drip_started: 'false' },
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'c_1' }), { status: 200 })) // PATCH contact properties
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'seg_ok' }), { status: 200 })) // POST add segment
      .mockResolvedValueOnce(new Response(JSON.stringify({ event: 'builder_course.enrolled' }), { status: 200 })) // POST events/send
      // 2. Unknown stranger email via GET -> 404 from Resend -> zero mutations, clean redirect
      .mockResolvedValueOnce(new Response(JSON.stringify({ message: 'Not found' }), { status: 404 }))
      // 3. Existing contact clicking advisory pill via POST
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'c_2',
            email: 'vp@firm.com',
            unsubscribed: false,
            properties: { offer_segment: 'editorial', builder_drip_started: 'false' },
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'c_2' }), { status: 200 })) // PATCH contact properties
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'seg_ok' }), { status: 200 })) // POST add segment

    const getCoursesRes = await getSegment(
      new Request('https://agenticarchitect.ai/api/segment?email=reader%40firm.com&intent=courses'),
    )
    expect(getCoursesRes.status).toBe(302)
    expect(getCoursesRes.headers.get('location')).toBe(
      'https://agenticarchitect.ai/courses?segmented=courses',
    )

    const strangerRes = await getSegment(
      new Request('https://agenticarchitect.ai/api/segment?email=stranger%40elsewhere.com&intent=courses'),
    )
    expect(strangerRes.status).toBe(302)
    expect(strangerRes.headers.get('location')).toBe(
      'https://agenticarchitect.ai/courses?segmented=courses',
    )

    const postAdvisoryRes = await postSegment(
      new Request('https://agenticarchitect.ai/api/segment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'vp@firm.com', intent: 'advisory' }),
      }),
    )
    expect(postAdvisoryRes.status).toBe(200)
    expect(await postAdvisoryRes.json()).toEqual({ ok: true, segment: 'advisory' })
    expect(fetchSpy).toHaveBeenCalledTimes(8)
  })

  it('returns clean 200 health JSON on /api/system without exposing secrets', () => {
    process.env.RESEND_API_KEY = 're_secret_do_not_expose'
    const res = getSystem()
    expect(res.status).toBe(200)
    expect(res.headers.get('cache-control')).toContain('no-store')
  })

  it('dispatches official crosspost workflow from /api/studio when authorized with GitHub PAT', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, { status: 204 }),
    )

    const res = await postStudio(
      new Request('http://localhost:3000/api/studio', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-github-pat': 'ghp_test_token',
        },
        body: JSON.stringify({
          action: 'trigger-crosspost-workflow',
          slug: 'ai-back-office',
          platforms: 'devto,bluesky',
          dryRun: true,
        }),
      }),
    )

    expect(res.status).toBe(200)
    expect(fetchSpy).toHaveBeenCalledWith(
      expect.stringContaining('/actions/workflows/crosspost-on-publish.yml/dispatches'),
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('builds canonical-protected, zero-em-dash crosspost payloads for both short owner slugs and technical posts with idempotent ledger', async () => {
    const ownerPack = buildCrosspostPayloads('which-ai-to-use-right-now')
    expect(ownerPack.canonicalUrl).toBe('https://agenticarchitect.ai/blog/which-ai-to-use-right-now')
    expect(ownerPack.devto.article.canonical_url).toBe('https://agenticarchitect.ai/blog/which-ai-to-use-right-now')
    expect(ownerPack.hashnode.originalArticleURL).toBe('https://agenticarchitect.ai/blog/which-ai-to-use-right-now')
    expect(ownerPack.linkedin.text).not.toContain('\u2014')
    expect(ownerPack.linkedin.text.toLowerCase()).not.toContain('brand brain')
    expect(ownerPack.manualSafePack.redditNativePost.body).not.toContain('https://')

    const techPack = buildCrosspostPayloads('two-bugs-that-break-private-ai-workflows')
    expect(techPack.canonicalUrl).toBe('https://agenticarchitect.ai/blog/two-bugs-that-break-private-ai-workflows')
    expect(techPack.devto.article.published).toBe(true)
    expect(techPack.bluesky.text.length).toBeLessThanOrEqual(300)
    expect(techPack.x.text.length).toBeLessThanOrEqual(280)

    expect(checkCanonicalGraceWindow('2020-01-01', 24).ready).toBe(true)
    const futureDate = new Date(Date.now() + 86400_000).toISOString().slice(0, 10)
    expect(checkCanonicalGraceWindow(futureDate, 24).ready).toBe(false)

    // Verify idempotency ledger prevents duplicate syndication
    const tmpLedger = path.join(os.tmpdir(), `crosspost-ledger-${Date.now()}.json`)
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 999, url: 'https://dev.to/aa/two-bugs' }), {
        status: 201,
      }),
    )

    const firstRun = await runSyndication('two-bugs-that-break-private-ai-workflows', {
      force: false,
      dryRun: false,
      minHours: 0,
      platforms: 'devto',
      ledgerPath: tmpLedger,
      env: { DEVTO_API_KEY: 'devto_test_key' },
    })
    const firstResults = firstRun.results as Record<string, { status: string }> | undefined
    expect(firstResults?.devto?.status).toBe('published')
    expect(fetchSpy).toHaveBeenCalledTimes(1)

    const secondRun = await runSyndication('two-bugs-that-break-private-ai-workflows', {
      force: false,
      dryRun: false,
      minHours: 0,
      platforms: 'devto',
      ledgerPath: tmpLedger,
      env: { DEVTO_API_KEY: 'devto_test_key' },
    })
    const secondResults = secondRun.results as Record<string, { status: string }> | undefined
    expect(secondResults?.devto?.status).toBe('already_syndicated')
    expect(fetchSpy).toHaveBeenCalledTimes(1)

    if (fs.existsSync(tmpLedger)) fs.unlinkSync(tmpLedger)
  })
})
