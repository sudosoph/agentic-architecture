'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { COHORT_TRACKS, type CohortTrack } from '@/lib/cohort-tracks'
import { getStoredAttribution, trackFunnelEvent } from '@/lib/attribution'

export function CurriculumInterestHub() {
  const [selectedId, setSelectedId] = useState<string>(COHORT_TRACKS[0].id)
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [submittedTracks, setSubmittedTracks] = useState<Record<string, boolean>>({})

  const activeTrack: CohortTrack =
    COHORT_TRACKS.find(track => track.id === selectedId) ?? COHORT_TRACKS[0]
  const isTrackSubmitted = Boolean(submittedTracks[activeTrack.id])

  function handleSelectTrack(trackId: string) {
    setSelectedId(trackId)
    setStatus('idle')
    setErrorMsg('')
    trackFunnelEvent('curriculum_track_viewed', { track_id: trackId })
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const cleanEmail = email.trim()
    if (!cleanEmail) return

    setStatus('submitting')
    setErrorMsg('')

    try {
      const attribution = getStoredAttribution()
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          source: `track:${activeTrack.id}`,
          trackTitle: activeTrack.title,
          note: note.trim(),
          attribution,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Could not save your interest right now.')
      }

      trackFunnelEvent('curriculum_interest_submitted', {
        track_id: activeTrack.id,
        track_title: activeTrack.title,
        has_note: Boolean(note.trim()),
      })

      setSubmittedTracks(prev => ({ ...prev, [activeTrack.id]: true }))
      setNote('')
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again shortly.',
      )
    }
  }

  return (
    <section id="tracks" className="space-y-6 scroll-mt-20">
      <div className="space-y-2 max-w-2xl">
        <p className="font-mono text-xs text-accent font-medium">
          Flagship Live Pilot First · Plus Vote on What Opens Next
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
          One flagship pilot opening first. Inspect all four syllabi below.
        </h2>
        <p className="text-sm text-muted leading-relaxed">
          Every live cohort starts with a 30-minute day-before tech check and one shared messy case
          study so nobody stalls on setup. Pick a track to inspect the full outline and lock in
          early notice.
        </p>
      </div>

      {/* Law of Sacrifice: Flagship Pilot Callout + Fit Guarantee */}
      <div className="grid grid-cols-1 md:grid-cols-12 border border-accent/45 bg-bg divide-y md:divide-y-0 md:divide-x divide-border">
        <div className="md:col-span-8 p-5 sm:p-6 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="text-accent font-semibold">NEXT PILOT OPENING</span>
            <span className="text-muted">·</span>
            <span className="text-muted">Capped at 20 builders · Shared case study first</span>
          </div>
          <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
            How to Be an AI Manager &amp; The Full-Stack AI Operator
          </h3>
          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            Built for managers, founders, and team leads shipping real workflows, not passive slide
            watchers. Leave with one working, guarded system running on your own work or attend the
            next run free.
          </p>
        </div>
        <div className="md:col-span-4 p-5 sm:p-6 flex flex-col justify-center gap-2 bg-surface">
          <p className="font-mono text-[11px] text-muted">Not built for</p>
          <p className="text-xs text-muted leading-relaxed">
            Get-rich-quick AI agency hype or theory-only lectures. Every session ships a concrete
            rubric, cut list, or guarded workflow.
          </p>
        </div>
      </div>

      {/* 4-Track Swiss Selector Strip */}
      <div
        role="tablist"
        aria-label="Upcoming curriculum tracks"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border divide-y sm:divide-y-0 sm:divide-x divide-border bg-surface"
      >
        {COHORT_TRACKS.map(track => {
          const active = track.id === activeTrack.id
          const joined = Boolean(submittedTracks[track.id])
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectTrack(track.id)}
              className={`text-left p-5 flex flex-col justify-between gap-3 transition-colors cursor-pointer ${
                active ? 'bg-bg border-t-2 border-t-accent' : 'bg-surface hover:bg-bg/60'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-accent">
                    {track.code}
                  </span>
                  <span className="font-mono text-[10px] text-muted border border-border px-1.5 py-0.5">
                    {joined ? 'Joined' : track.level}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-fg leading-snug">
                  {track.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">{track.audience}</p>
              </div>
              <span
                className={`text-xs font-medium ${active ? 'text-accent' : 'text-fg/80'}`}
              >
                {active ? 'Viewing syllabus' : 'View syllabus →'}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active Track Detail & Demand Capture Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-surface divide-y lg:divide-y-0 lg:divide-x divide-border">
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
              <span className="text-accent font-medium">{activeTrack.code}</span>
              <span>·</span>
              <span>{activeTrack.level}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-fg">
              {activeTrack.title}
            </h3>
            <p className="text-xs font-medium text-muted">{activeTrack.format}</p>
            <p className="text-sm text-fg/90 leading-relaxed pt-1">{activeTrack.summary}</p>
            <div className="mt-3 rounded border border-border bg-bg px-3.5 py-2.5 text-xs text-muted leading-relaxed">
              <strong className="text-fg font-semibold">Shared case study:</strong>{' '}
              {activeTrack.sharedCase}
            </div>
          </div>

          <div className="space-y-2.5 border-t border-border pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
              Draft syllabus outline
            </p>
            <ol className="space-y-2">
              {activeTrack.syllabus.map((item, idx) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-fg leading-snug">
                  <span className="font-mono text-xs text-accent tabular-nums pt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-border pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-muted leading-relaxed">
              <strong className="text-fg font-medium">What you leave with:</strong>{' '}
              {activeTrack.outcome}
            </p>
            <Link
              href={activeTrack.previewLessonHref}
              className="text-xs font-semibold text-fg hover:text-accent underline underline-offset-3 shrink-0"
            >
              {activeTrack.previewLessonLabel} →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 bg-bg flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
              Early Interest · {activeTrack.code}
            </p>
            <h4 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
              Get notified when {activeTrack.title} opens
            </h4>
            <p className="text-xs text-muted leading-relaxed">
              No obligation. You will hear first when dates are set, receive the free starter
              lessons, and help shape what gets covered live.
            </p>
          </div>

          {isTrackSubmitted ? (
            <div className="border border-accent/40 bg-surface p-4 space-y-2">
              <p className="text-sm font-semibold text-fg">
                You are on the interest list for {activeTrack.title}.
              </p>
              <p className="text-xs text-muted leading-relaxed">
                Want to vote for a second track too? Select any other tab above and submit it with
                the same email.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="track-interest-email"
                  className="block text-xs font-medium text-fg mb-1"
                >
                  Email address
                </label>
                <input
                  id="track-interest-email"
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded border border-border bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-fg"
                />
              </div>

              <div>
                <label
                  htmlFor="track-interest-note"
                  className="block text-xs font-medium text-fg mb-1"
                >
                  Optional: what workflow or topic do you want most?
                </label>
                <input
                  id="track-interest-note"
                  type="text"
                  maxLength={180}
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="e.g., meeting prep, team safety rules, inbox drafts..."
                  className="w-full rounded border border-border bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-fg"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full press-scale rounded bg-accent text-white px-4 py-2.5 text-sm font-medium hover:opacity-92 transition-opacity disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting'
                  ? 'Saving...'
                  : `Notify me about ${activeTrack.code}`}
              </button>

              {status === 'error' && (
                <p role="alert" className="text-xs text-red-700">
                  {errorMsg}
                </p>
              )}

              <p className="text-[11px] text-muted">
                Also includes the free weekly Agentic Architect guides. Unsubscribe any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
