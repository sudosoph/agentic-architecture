import Link from 'next/link'
import { BOOK_PATH, BOOK_TITLE, getBookChapterNav } from '@/lib/sovereign-stack-book'

/**
 * Chapter-to-chapter navigation for posts that belong to The Sovereign Stack.
 * Renders nothing for posts that are not book chapters. Server-safe: no hooks.
 */
export function BookChapterNav({ slug }: { slug: string }) {
  const nav = getBookChapterNav(slug)
  if (!nav) return null

  return (
    <nav
      aria-label={`${BOOK_TITLE} chapter navigation`}
      data-testid="book-chapter-nav"
      className="mt-12 rounded-lg border border-border bg-surface p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <p className="text-xs text-muted leading-relaxed">
          <Link href={BOOK_PATH} className="font-medium text-fg hover:text-accent">
            {BOOK_TITLE}
          </Link>
          <span aria-hidden="true"> · </span>
          <span className="tabular-nums">
            Chapter {nav.chapterNumber} of {nav.total}
          </span>
          <span aria-hidden="true"> · </span>
          <span>{nav.partTitle}</span>
        </p>
        <Link
          href={BOOK_PATH}
          className="text-xs font-medium text-muted hover:text-fg underline underline-offset-3 decoration-border"
        >
          Contents
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {nav.prev ? (
          <Link
            href={nav.prev.href}
            rel="prev"
            className="group block rounded-md border border-border bg-bg p-4 hover:border-fg/45 transition-colors"
          >
            <span className="block text-xs text-muted tabular-nums">
              ← Previous: Chapter {nav.prev.number}
            </span>
            <span className="mt-1 block text-sm font-semibold text-fg group-hover:text-accent leading-snug">
              {nav.prev.title}
            </span>
          </Link>
        ) : (
          <Link
            href={BOOK_PATH}
            className="group block rounded-md border border-border bg-bg p-4 hover:border-fg/45 transition-colors"
          >
            <span className="block text-xs text-muted">← Back to the book</span>
            <span className="mt-1 block text-sm font-semibold text-fg group-hover:text-accent leading-snug">
              Table of contents
            </span>
          </Link>
        )}

        {nav.next ? (
          <Link
            href={nav.next.href}
            rel="next"
            className="group block rounded-md border border-border bg-bg p-4 hover:border-fg/45 transition-colors sm:text-right"
          >
            <span className="block text-xs text-muted tabular-nums">
              Next: Chapter {nav.next.number} →
            </span>
            <span className="mt-1 block text-sm font-semibold text-fg group-hover:text-accent leading-snug">
              {nav.next.title}
            </span>
          </Link>
        ) : (
          <Link
            href={BOOK_PATH}
            className="group block rounded-md border border-border bg-bg p-4 hover:border-fg/45 transition-colors sm:text-right"
          >
            <span className="block text-xs text-muted">You finished the book</span>
            <span className="mt-1 block text-sm font-semibold text-fg group-hover:text-accent leading-snug">
              Back to the table of contents →
            </span>
          </Link>
        )}
      </div>
    </nav>
  )
}
