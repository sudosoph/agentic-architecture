import { getWorkerEnv, runInBackground } from '@/lib/cloudflare-env'
import {
  inferSegmentFromSource,
  RESEND_SEGMENTS,
  SEGMENT_LABELS,
} from '@/lib/subscriber-segments'

const SUBSTACK_PUBLICATION = 'agenticarchitectai'
const SUBSTACK_SIGNUP_URL = `https://${SUBSTACK_PUBLICATION}.substack.com/api/v1/free`
const SUBSTACK_PUBLICATION_HOME = `https://${SUBSTACK_PUBLICATION}.substack.com/`

const NOTIFY_FROM = 'Agentic Architect <hello@agenticarchitect.ai>'
const NOTIFY_TO = ['sophia@agenticarchitect.ai', 'sophiasteinco@gmail.com']
const SUBSCRIBER_WELCOME_EVENT = 'subscriber.joined'
const BUILDER_COURSE_EVENT = 'builder_course.enrolled'

function cleanAttrField(val: unknown, fallback = ''): string {
  return typeof val === 'string' && val.trim() ? val.trim().slice(0, 160) : fallback
}

export async function POST(request: Request) {
  let body: {
    email?: string
    source?: string
    trackTitle?: string
    note?: string
    kitId?: string
    kitTitle?: string
    kitDownloadUrl?: string
    attribution?: {
      firstTouch?: { source?: string; medium?: string; campaign?: string; entryPath?: string } | null
      lastTouch?: { source?: string; medium?: string; campaign?: string; entryPath?: string } | null
    }
  } = {}
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const email = (body.email ?? '').trim().toLowerCase()
  const source = (body.source ?? 'site').trim().slice(0, 60)
  const trackTitle = cleanAttrField(body.trackTitle, '')
  const note = cleanAttrField(body.note, '')
  const kitId = cleanAttrField(body.kitId, '')
  const kitTitle = cleanAttrField(body.kitTitle, '')
  const rawKitUrl = cleanAttrField(body.kitDownloadUrl, '')
  const safeKitUrl = /^\/downloads\/[a-z0-9-]+\.md$/i.test(rawKitUrl)
    ? `https://agenticarchitect.ai${rawKitUrl}`
    : ''

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Valid email required' }, { status: 400 })
  }

  const referer = request.headers.get('referer') ?? 'https://agenticarchitect.ai'
  const entryHint = cleanAttrField(body.attribution?.lastTouch?.entryPath, referer)
  const segment = inferSegmentFromSource(source, entryHint)
  const resendKey = getWorkerEnv('RESEND_API_KEY')

  // Best-effort sync to Substack: never drop a site or course-waitlist lead if Substack rate-limits
  let substackSynced = false
  try {
    const substackRes = await fetch(SUBSTACK_SIGNUP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain, */*',
        'User-Agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Origin: SUBSTACK_PUBLICATION_HOME.replace(/\/$/, ''),
        Referer: SUBSTACK_PUBLICATION_HOME,
      },
      body: JSON.stringify({
        email,
        first_url: referer,
        first_referrer: referer,
        current_url: referer,
        current_referrer: referer,
        referral_code: '',
        source: 'embed',
      }),
    })
    substackSynced = substackRes.ok
    if (!substackRes.ok) {
      const detail = await substackRes.text().catch(() => '')
      console.warn('[subscribe] substack sync skipped', substackRes.status, detail.slice(0, 200))
    }
  } catch (err) {
    console.warn('[subscribe] substack fetch failed', err instanceof Error ? err.message : err)
  }

  if (!substackSynced && !resendKey) {
    return Response.json(
      {
        error:
          'Could not subscribe right now. Try again, or visit agenticarchitectai.substack.com directly.',
      },
      { status: 502 },
    )
  }

  if (resendKey) {
    const now = Date.now()
    const headers = {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    }
    const encodedEmail = encodeURIComponent(email)

    const alertEmail = {
      from: NOTIFY_FROM,
      to: NOTIFY_TO,
      reply_to: email,
      subject: `New subscriber [${segment}] (${source}): ${email}`,
      text: [
        `New Agentic Architect subscriber saved cleanly.`,
        ``,
        `Email: ${email}`,
        `Offer Segment: ${SEGMENT_LABELS[segment]}`,
        `Substack Sync: ${substackSynced ? 'synced' : 'fallback (saved in Resend only, import on next sync)'}`,
        `Source: ${source}`,
        ...(kitTitle ? [`Free Kit Requested: ${kitTitle} (${kitId || 'custom'})`] : []),
        ...(trackTitle ? [`Curriculum Track: ${trackTitle}`] : []),
        ...(note ? [`Requested Topic / Note: ${note}`] : []),
        `Referer: ${referer}`,
        ...(body.attribution?.firstTouch && typeof body.attribution.firstTouch === 'object'
          ? [
              `First Touch: ${cleanAttrField(body.attribution.firstTouch.source, 'direct')} / ${cleanAttrField(body.attribution.firstTouch.medium, 'none')} (${cleanAttrField(body.attribution.firstTouch.campaign, 'no-campaign')}) via ${cleanAttrField(body.attribution.firstTouch.entryPath, '/')}`,
            ]
          : []),
        ...(body.attribution?.lastTouch && typeof body.attribution.lastTouch === 'object'
          ? [
              `Last Touch: ${cleanAttrField(body.attribution.lastTouch.source, 'direct')} / ${cleanAttrField(body.attribution.lastTouch.medium, 'none')} via ${cleanAttrField(body.attribution.lastTouch.entryPath, '/')}`,
            ]
          : []),
        `Date: ${new Date(now).toISOString()}`,
      ].join('\n'),
    }

    const kitDeliveryEmail =
      safeKitUrl && kitTitle
        ? {
            from: NOTIFY_FROM,
            to: [email],
            reply_to: 'hello@agenticarchitect.ai',
            subject: `Your free copy: ${kitTitle}`,
            text: [
              `Here is your copy of ${kitTitle} from Agentic Architect:`,
              ``,
              safeKitUrl,
              ``,
              `Quick note: you can open it directly in your browser, paste it into Notion or Google Docs, or share it with your team.`,
              ``,
              `Hit reply anytime if there is an AI workflow, security question, or real setup you want us to dissect next.`,
              ``,
              `Agentic Architect`,
              `https://agenticarchitect.ai`,
            ].join('\n'),
          }
        : null

    // Course signups always start the 4-part course; general signups only fire Resend welcome if neither Substack nor a kit delivery email was sent
    const eventName =
      segment === 'courses'
        ? BUILDER_COURSE_EVENT
        : !substackSynced && !kitDeliveryEmail
          ? SUBSCRIBER_WELCOME_EVENT
          : null

    const fulfillmentPromise = (async () => {
      await Promise.allSettled([
        fetch('https://api.resend.com/contacts', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            email,
            unsubscribed: false,
            properties: {
              offer_segment: segment,
              entry_source: source,
              builder_drip_started: segment === 'courses' ? 'true' : 'false',
              ...(trackTitle ? { interested_track: trackTitle } : {}),
              ...(kitId ? { requested_kit: kitId } : {}),
            },
          }),
        }),
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers,
          body: JSON.stringify(alertEmail),
        }),
        ...(kitDeliveryEmail
          ? [
              fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers,
                body: JSON.stringify(kitDeliveryEmail),
              }),
            ]
          : []),
      ])

      await fetch(
        `https://api.resend.com/contacts/${encodedEmail}/segments/${RESEND_SEGMENTS[segment]}`,
        {
          method: 'POST',
          headers,
        },
      ).catch(() => null)

      if (eventName) {
        await fetch('https://api.resend.com/events/send', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            event: eventName,
            email,
            payload: {
              source,
              offer_segment: segment,
            },
          }),
        }).catch(() => null)
      }
    })()

    await runInBackground(fulfillmentPromise)
  }

  return Response.json({ ok: true, segment, substackSynced })
}
