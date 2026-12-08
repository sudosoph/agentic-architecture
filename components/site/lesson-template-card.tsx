'use client'

import { useState } from 'react'
import { trackFunnelEvent } from '@/lib/attribution'

interface LessonTemplateCardProps {
  slug: string
  title: string
  subtitle: string
  whereToUse: string
  body: string
}

export function LessonTemplateCard({
  slug,
  title,
  subtitle,
  whereToUse,
  body,
}: LessonTemplateCardProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(body)
      setCopied(true)
      trackFunnelEvent('kit_downloaded', { asset: `lesson-template:${slug}`, title })
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      aria-label="Copy-paste lesson template"
      className="border border-border bg-surface divide-y divide-border"
    >
      <div className="p-5 sm:p-6 bg-bg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
            Try It Today · Works in {whereToUse}
          </p>
          <h2 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-fg">
            {title}
          </h2>
          <p className="text-xs text-muted leading-relaxed">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="press-scale shrink-0 rounded bg-accent text-white px-4 py-2 text-xs font-medium hover:opacity-92 transition-opacity cursor-pointer"
        >
          {copied ? 'Copied to clipboard' : 'Copy template'}
        </button>
      </div>

      <pre className="p-5 sm:p-6 text-xs sm:text-[13px] font-mono text-fg/95 overflow-x-auto leading-relaxed whitespace-pre-wrap bg-surface m-0">
        {body}
      </pre>
    </section>
  )
}
