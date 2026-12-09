'use client'

import { useState } from 'react'
import { SITE_CONFIG } from '@/lib/site-config'
import { decorateOutboundHref, getStoredAttribution, trackFunnelEvent } from '@/lib/attribution'
import type { OfferSegment } from '@/lib/subscriber-segments'

interface Props {
  source?: string
  badge?: string
  headline?: string
  sub?: string
  buttonLabel?: string
  placeholder?: string
  successMessage?: string
  variant?: 'card' | 'stacked' | 'inline'
  buttonVariant?: 'primary' | 'accent'
  kitId?: string
  kitTitle?: string
  kitDownloadUrl?: string
  kitHighlights?: string[]
}

const SELF_SEGMENT_OPTIONS: Array<{
  intent: Exclude<OfferSegment, 'editorial'>
  label: string
  confirmCopy: string
}> = [
  {
    intent: 'courses',
    label: 'Hands-on workflows & courses',
    confirmCopy:
      'Tailored for hands-on workflows & courses (Part 1 of the Builder Crash Course is on its way).',
  },
  {
    intent: 'workshops',
    label: 'Team workshops',
    confirmCopy: 'Tailored for team workshops & department enablement.',
  },
  {
    intent: 'advisory',
    label: 'Executive strategy & diagnostics',
    confirmCopy: 'Tailored for executive strategy & diagnostics.',
  },
]

export function NewsletterSignup({
  source = 'site',
  badge,
  headline = 'Weekly field notes on what new AI makes possible',
  sub = 'Two independent dispatches a week bridging frontier AI capabilities, business trade-offs, and workflows you can actually run.',
  buttonLabel = 'Subscribe',
  placeholder = 'Enter your email...',
  successMessage = `Check your inbox for the Start-Here Field Guide and confirm your subscription to ${SITE_CONFIG.newsletterName}.`,
  variant = 'card',
  buttonVariant = 'accent',
  kitId,
  kitTitle,
  kitDownloadUrl,
  kitHighlights,
}: Props) {
  const [email, setEmail] = useState('')
  const [subscribedEmail, setSubscribedEmail] = useState('')
  const [inferredSegment, setInferredSegment] = useState<OfferSegment>('editorial')
  const [selectedIntent, setSelectedIntent] = useState<Exclude<OfferSegment, 'editorial'> | null>(
    null,
  )
  const [state, setState] = useState<'idle' | 'loading' | 'subscribed' | 'redirected'>('idle')

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    const clean = email.trim()
    if (!clean) return
    setState('loading')
    try {
      const attribution = getStoredAttribution()
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: clean,
          source,
          attribution,
          ...(kitId ? { kitId } : {}),
          ...(kitTitle ? { kitTitle } : {}),
          ...(kitDownloadUrl ? { kitDownloadUrl } : {}),
        }),
      })
      if (res.ok) {
        const data = (await res.json().catch(() => ({}))) as { segment?: OfferSegment }
        trackFunnelEvent('newsletter_subscribed', { source })
        setSubscribedEmail(clean)
        if (data.segment) setInferredSegment(data.segment)
        setState('subscribed')
        setEmail('')
        return
      }
    } catch {
      // Fall back cleanly to Substack subscribe page
    }
    trackFunnelEvent('substack_outbound_clicked', { source })
    window.open(
      decorateOutboundHref(
        `${SITE_CONFIG.substackUrl}/subscribe?utm_source=${encodeURIComponent(source)}&email=${encodeURIComponent(clean)}`,
        source,
      ),
      '_blank',
      'noopener,noreferrer',
    )
    setState('redirected')
  }

  async function handleSelectIntent(intent: Exclude<OfferSegment, 'editorial'>) {
    setSelectedIntent(intent)
    if (!subscribedEmail) return
    await fetch('/api/segment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: subscribedEmail, intent }),
    }).catch(() => null)
  }

  const fallbackSubstackUrl = `${SITE_CONFIG.substackUrl}/subscribe?utm_source=${encodeURIComponent(source)}${
    email.trim() ? `&email=${encodeURIComponent(email.trim())}` : ''
  }`

  const selectedMeta = SELF_SEGMENT_OPTIONS.find(o => o.intent === selectedIntent)

  const formNode =
    state === 'subscribed' ? (
      <div className="rounded-md border border-border bg-surface-elevated px-3.5 py-3 text-xs text-fg space-y-2.5">
        <p className="font-medium">{successMessage}</p>
        {kitDownloadUrl && (
          <div>
            <a
              href={kitDownloadUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95"
            >
              Download {kitTitle ?? 'free kit'} →
            </a>
          </div>
        )}
        {selectedMeta ? (
          <p className="text-muted font-medium">{selectedMeta.confirmCopy}</p>
        ) : inferredSegment !== 'courses' ? (
          <div className="pt-2 border-t border-border/70 space-y-1.5">
            <p className="text-[11px] font-medium text-muted">
              Optional (1 click): tailor future notes to your focus:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SELF_SEGMENT_OPTIONS.map(opt => (
                <button
                  key={opt.intent}
                  type="button"
                  onClick={() => handleSelectIntent(opt.intent)}
                  className="press-scale rounded border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-fg hover:border-fg/45 cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    ) : state === 'redirected' ? (
      <div className="rounded-md border border-border bg-surface-elevated px-3.5 py-2.5 text-xs text-fg space-y-1.5">
        <p className="font-medium">Finish confirming your subscription directly on Substack:</p>
        <a
          href={fallbackSubstackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-semibold text-accent underline underline-offset-3"
        >
          Complete signup on Substack →
        </a>
      </div>
    ) : (
      <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md">
        <input
          type="email"
          aria-label="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          className="flex-1 rounded-md border border-border bg-surface px-3.5 py-2 text-sm text-fg placeholder:text-muted focus:border-fg"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className={`press-scale rounded-md px-4 py-2 text-sm font-medium cursor-pointer shrink-0 ${
            buttonVariant === 'accent'
              ? 'bg-accent text-white hover:opacity-95'
              : 'bg-fg text-bg hover:opacity-90'
          }`}
        >
          {state === 'loading' ? 'Sending...' : buttonLabel}
        </button>
      </form>
    )

  if (variant === 'inline') {
    return <div className="pt-1">{formNode}</div>
  }

  const headerBlock = (
    <div className="space-y-2 max-w-xl">
      {badge && (
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-accent">
          {badge}
        </p>
      )}
      <h3
        className={
          variant === 'stacked'
            ? 'font-display text-xl font-semibold tracking-[-0.024em] text-fg'
            : 'font-display text-xl sm:text-2xl font-semibold tracking-[-0.024em] text-fg'
        }
      >
        {headline}
      </h3>
      <p className="text-sm text-muted leading-relaxed">{sub}</p>
      {kitHighlights && kitHighlights.length > 0 && (
        <ul className="pt-1 space-y-1 text-xs text-fg/85">
          {kitHighlights.map(item => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-accent font-semibold select-none">·</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )

  if (variant === 'stacked') {
    return (
      <section
        aria-label="Newsletter signup"
        className="rounded-md border border-border bg-surface p-6 flex flex-col gap-4"
      >
        {headerBlock}
        <div className="w-full min-w-0">{formNode}</div>
      </section>
    )
  }

  return (
    <section
      aria-label="Newsletter signup"
      className="rounded-md border border-border bg-surface p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      {headerBlock}
      <div className="w-full md:w-auto md:min-w-[340px]">{formNode}</div>
    </section>
  )
}
