import type { Metadata } from 'next'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { OssHardwareSizer } from '@/components/site/oss-hardware-sizer'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { SITE_CONFIG } from '@/lib/site-config'
import {
  BOOK_CHAPTERS,
  BOOK_CHAPTER_COUNT,
  BOOK_TITLE,
  formatReadingTime,
  getBookTableOfContents,
} from '@/lib/sovereign-stack-book'

const CANONICAL_URL = `${SITE_CONFIG.siteUrl}/sovereign-stack`

export const metadata: Metadata = {
  title: 'The Sovereign Stack · Hardware Physics, Model Routing & 12-Chapter Monograph',
  description:
    'Read all 12 live chapters of The Sovereign Stack free online, size 512GB M5 Ultra vs DGX Spark vs Ryzen AI Halo nodes, and download 3 Markdown field manuals.',
  alternates: {
    canonical: CANONICAL_URL,
  },
}

const FREEBIE_MANUALS = [
  {
    num: 'Manual 01',
    title: 'Cut Your AI & SaaS Bill by 84%',
    meta: 'Markdown Manual · Open-Source Stack + Tiered Model Routing',
    desc: 'Single-node Caddy + Cal.com + n8n + PostHog/Umami blueprint paired with tiered model routing.',
    href: '/downloads/cut-your-ai-bill-84-percent-manual.md',
  },
  {
    num: 'Manual 02',
    title: '512GB & 128GB Hardware + Tailscale Cheatsheet',
    meta: 'Markdown Manual · M5 Ultra (1.2 TB/s) vs DGX Spark vs Ryzen Halo',
    desc: 'Vendor-neutral memory-bandwidth vs sparse-MoE sizing math and zero-port Tailscale Serve setup.',
    href: '/downloads/private-hardware-and-tailscale-rig-guide.md',
  },
  {
    num: 'Manual 03',
    title: 'Loop Verifiers, Credential Vaults & MCP Audit',
    meta: 'Markdown Manual · Git Worktrees, Circuit Breakers & Least Privilege',
    desc: 'Closed-loop verifier checklist, personal agent OAuth hygiene, and a layered evaluation harness.',
    href: '/downloads/trusted-mcp-and-eval-checklist.md',
  },
]

export default function SovereignStackPage() {
  const { parts, totalReadingMinutes } = getBookTableOfContents()
  const firstChapter = BOOK_CHAPTERS[0]

  const bookLd = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: 'The Sovereign Stack: Open-Weight Routing, Private Hardware Rigs, and AI Unit Economics',
    author: {
      '@type': 'Person',
      '@id': `${SITE_CONFIG.siteUrl}/#person`,
      name: SITE_CONFIG.authorName,
      url: `${SITE_CONFIG.siteUrl}/about`,
    },
    url: CANONICAL_URL,
    bookFormat: 'https://schema.org/EBook',
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.siteName,
    },
    hasPart: BOOK_CHAPTERS.map(ch => ({
      '@type': 'Chapter',
      position: ch.number,
      name: ch.title,
      url: `${SITE_CONFIG.siteUrl}${ch.href}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bookLd).replace(/</g, '\\u003c'),
        }}
      />

      <div className="space-y-16">
        {/* Book cover block */}
        <header className="border-b border-border pb-9 pt-1">
          <p
            data-testid="page-header-meta"
            className="text-xs font-medium text-muted tabular-nums mb-2.5"
          >
            Free open book · {BOOK_CHAPTER_COUNT} chapters in {parts.length} parts ·{' '}
            {formatReadingTime(totalReadingMinutes)} of reading
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-semibold tracking-[-0.03em] text-fg leading-[1.1]">
            {BOOK_TITLE}
          </h1>
          <p
            data-testid="page-header-description"
            className="mt-4 max-w-2xl text-base text-muted leading-relaxed"
          >
            I wrote this book to show how I run AI work on context, hardware, and accounts I
            control, from shared operating rules and review gates to private desk machines and
            tested agent loops. Every chapter is free to read here, in order or on its own.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" href={firstChapter.href}>
              Start reading: Chapter 1
            </Button>
            <Button variant="outline" size="lg" href="#contents">
              Table of contents
            </Button>
            <a
              href="/downloads/the-sovereign-stack-full-book.md"
              download
              className="text-sm font-medium text-muted hover:text-fg underline underline-offset-3"
            >
              Download the full book
            </a>
          </div>
        </header>

        {/* Table of Contents */}
        <section id="contents" aria-labelledby="toc-heading" className="space-y-8 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2
              id="toc-heading"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg"
            >
              Contents
            </h2>
            <p className="text-sm text-muted tabular-nums" data-testid="book-total-reading-time">
              Total reading time: {formatReadingTime(totalReadingMinutes)}
            </p>
          </div>

          <div className="space-y-10">
            {parts.map(part => (
              <div key={part.title} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">{part.label}</p>
                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-fg mt-0.5">
                      {part.name}
                    </h3>
                    <p className="text-sm text-muted mt-1 max-w-2xl leading-relaxed">
                      {part.summary}
                    </p>
                  </div>
                  <span className="text-xs text-muted tabular-nums shrink-0">
                    {formatReadingTime(part.readingMinutes)}
                  </span>
                </div>

                <ol className="space-y-1">
                  {part.chapters.map(ch => (
                    <li key={ch.slug}>
                      <Link
                        href={ch.href}
                        className="group grid grid-cols-[5.5rem_1fr_auto] items-baseline gap-x-4 rounded-md px-2 py-3 -mx-2 hover:bg-surface transition-colors"
                      >
                        <span className="text-xs font-medium text-muted tabular-nums">
                          Chapter {ch.number}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-base font-semibold text-fg group-hover:text-accent leading-snug">
                            {ch.title}
                          </span>
                          {ch.blurb && (
                            <span className="block text-sm text-muted mt-1 leading-relaxed">
                              {ch.blurb}
                            </span>
                          )}
                        </span>
                        <span className="text-xs text-muted tabular-nums whitespace-nowrap">
                          {ch.readingMinutes} min
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button variant="primary" size="md" href={firstChapter.href}>
              Begin with Chapter 1: {firstChapter.title}
            </Button>
          </div>
        </section>

        {/* Interactive OSS & Hardware Sizer (companion tool, below the contents) */}
        <OssHardwareSizer />

        {/* Field Manuals */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-muted">Field manuals</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg mt-1">
                Three copy-paste reference sheets
              </h2>
            </div>
            <Link href="/starter-kit" className="text-xs font-medium text-muted hover:text-fg">
              Need the non-technical Workflow Starter Kit instead?
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FREEBIE_MANUALS.map(m => (
              <Card key={m.href} className="p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-medium text-muted tabular-nums">{m.num}</span>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg leading-snug">{m.title}</h3>
                  <p className="text-xs text-muted">{m.meta}</p>
                  <p className="text-sm text-muted leading-relaxed">{m.desc}</p>
                </div>
                <a
                  href={m.href}
                  download
                  className="inline-flex items-center text-xs font-medium text-fg hover:text-accent pt-3 border-t border-border"
                >
                  Download Markdown Manual
                </a>
              </Card>
            ))}
          </div>
        </section>

        {/* Workshop & Advisory Bridge */}
        <section className="rounded-lg border border-border bg-surface p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg">
              Planning open-weight routing or private compute for your organization?
            </h2>
            <p className="text-sm text-muted">
              I run architecture reviews and hands-on engineering workshops covering tiered model
              routing, MCP security boundaries, and private compute.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="primary" size="sm" href="/work-with-me">
              Work With Me
            </Button>
            <Button variant="outline" size="sm" href="/contact">
              Send Technical Inquiry
            </Button>
          </div>
        </section>

        <NewsletterSignup source="sovereign-stack-book" />
      </div>
    </>
  )
}
