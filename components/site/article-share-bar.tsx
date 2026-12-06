'use client'

import { useState } from 'react'
import { SITE_CONFIG } from '@/lib/site-config'
import { trackFunnelEvent } from '@/lib/attribution'

interface ArticleShareBarProps {
  slug: string
  title: string
}

export function ArticleShareBar({ slug, title }: ArticleShareBarProps) {
  const [copiedLink, setCopiedLink] = useState(false)
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/blog/${slug}`
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(canonicalUrl)
      setCopiedLink(true)
      trackFunnelEvent('article_link_copied', { slug })
      setTimeout(() => setCopiedLink(false), 2000)
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-t border-border text-xs">
      <span className="text-muted">Found this useful? Share it with a teammate.</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={`Copy link to ${title}`}
          className="press-scale rounded border border-border bg-surface px-2.5 py-1 font-medium text-fg hover:border-fg/40 cursor-pointer"
        >
          {copiedLink ? 'Copied link' : 'Copy link'}
        </button>
        <a
          href={linkedInShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="press-scale rounded border border-border bg-surface px-2.5 py-1 font-medium text-muted hover:text-fg hover:border-fg/40"
        >
          Share on LinkedIn
        </a>
      </div>
    </div>
  )
}
