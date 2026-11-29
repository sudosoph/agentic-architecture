import { getWorkerEnv, runInBackground } from '@/lib/cloudflare-env'
import {
  isValidSegment,
  RESEND_SEGMENTS,
  SEGMENT_REDIRECTS,
  type OfferSegment,
} from '@/lib/subscriber-segments'
import { SITE_CONFIG } from '@/lib/site-config'

const BUILDER_COURSE_EVENT = 'builder_course.enrolled'

async function applyContactSegmentation(email: string, intent: OfferSegment, resendKey: string) {
  const headers = {
    Authorization: `Bearer ${resendKey}`,
    'Content-Type': 'application/json',
  }
  const encodedEmail = encodeURIComponent(email)

  // Verify the contact already exists and is subscribed before mutating or triggering emails
  const existingRes = await fetch(`https://api.resend.com/contacts/${encodedEmail}`, {
    method: 'GET',
    headers,
  }).catch(() => null)

  if (!existingRes || !existingRes.ok) {
    return
  }

  const existing = (await existingRes.json().catch(() => null)) as {
    unsubscribed?: boolean
    properties?: Record<string, string>
  } | null

  if (!existing || existing.unsubscribed === true) {
    return
  }

  const alreadyStartedBuilder = existing.properties?.builder_drip_started === 'true'
  const shouldEnrollBuilder = intent === 'courses' && !alreadyStartedBuilder

  await fetch(`https://api.resend.com/contacts/${encodedEmail}`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({
      properties: {
        offer_segment: intent,
        ...(shouldEnrollBuilder ? { builder_drip_started: 'true' } : {}),
      },
    }),
  }).catch(() => null)

  await fetch(
    `https://api.resend.com/contacts/${encodedEmail}/segments/${RESEND_SEGMENTS[intent]}`,
    {
      method: 'POST',
      headers,
    },
  ).catch(() => null)

  if (shouldEnrollBuilder) {
    await fetch('https://api.resend.com/events/send', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        event: BUILDER_COURSE_EVENT,
        email,
        payload: {
          source: 'self-segment',
          offer_segment: 'courses',
        },
      }),
    }).catch(() => null)
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const rawEmail = (url.searchParams.get('email') ?? '').trim().toLowerCase()
  const rawIntent = (url.searchParams.get('intent') ?? '').trim().toLowerCase()
  const intent: OfferSegment = isValidSegment(rawIntent) ? rawIntent : 'editorial'
  const redirectTarget = `${SITE_CONFIG.siteUrl}${SEGMENT_REDIRECTS[intent]}`

  const resendKey = getWorkerEnv('RESEND_API_KEY')
  if (resendKey && rawEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
    await runInBackground(applyContactSegmentation(rawEmail, intent, resendKey))
  }

  return Response.redirect(redirectTarget, 302)
}

export async function POST(request: Request) {
  let body: { email?: string; intent?: string } = {}
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const email = (body.email ?? '').trim().toLowerCase()
  const rawIntent = (body.intent ?? '').trim().toLowerCase()

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Valid email required' }, { status: 400 })
  }
  if (!isValidSegment(rawIntent)) {
    return Response.json({ error: 'Valid segment intent required' }, { status: 400 })
  }

  const resendKey = getWorkerEnv('RESEND_API_KEY')
  if (resendKey) {
    await runInBackground(applyContactSegmentation(email, rawIntent, resendKey))
  }

  return Response.json({ ok: true, segment: rawIntent })
}
