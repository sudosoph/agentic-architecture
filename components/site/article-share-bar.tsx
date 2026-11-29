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
  const [copiedCite, setCopiedCite] = useState(false)
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/blog/${slug}`
  const diagramUrl = `${SITE_CONFIG.siteUrl}/images/diagrams/${slug}.png`
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`
  const markdownCitation = `![${title} Architecture Diagram](${diagramUrl})\nSource: [${title}](${canonicalUrl}) by ${SITE_CONFIG.authorName}`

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

  async function handleCopyDiagramCitation() {
    try {
      await navigator.clipboard.writeText(markdownCitation)
      setCopiedCite(true)
      trackFunnelEvent('diagram_citation_copied', { slug })
      setTimeout(() => setCopiedCite(false), 2200)
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 px-4 rounded-md border border-border bg-bg text-xs">
      <span className="font-mono text-muted">
        Reference URL · <span className="text-fg select-all">agenticarchitect.ai/blog/{slug}</span>
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={`Copy link to ${title}`}
          className="press-scale rounded border border-border bg-surface px-2.5 py-1 font-medium text-fg hover:border-fg/40 cursor-pointer"
        >
          {copiedLink ? 'Copied link' : 'Copy link'}
        </button>
        <button
          type="button"
          onClick={handleCopyDiagramCitation}
          aria-label={`Cite diagram for ${title}`}
          className="press-scale rounded border border-border bg-surface px-2.5 py-1 font-medium text-fg hover:border-fg/40 cursor-pointer"
        >
          {copiedCite ? 'Copied Markdown embed' : 'Cite diagram'}
        </button>
        <a
          href={`/images/diagrams/${slug}.png`}
          download={`${slug}-architecture-diagram.png`}
          className="press-scale rounded border border-border bg-surface px-2.5 py-1 font-medium text-muted hover:text-fg hover:border-fg/40"
        >
          Diagram PNG
        </a>
        <a
          href={linkedInShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="press-scale rounded border border-border bg-surface px-2.5 py-1 font-medium text-muted hover:text-fg hover:border-fg/40"
        >
          Share on LinkedIn
        </a>
        <a
          href={SITE_CONFIG.substackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="press-scale rounded border border-accent/30 bg-surface px-2.5 py-1 font-medium text-accent hover:border-accent"
        >
          Weekly Substack Dispatch →
        </a>
      </div>
    </div>
  )
}
