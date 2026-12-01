import { SOVEREIGN_STACK_PARTS } from '@/scripts/compile-book-and-freebies.mjs'
import { getPost } from '@/lib/mdx'

/**
 * Typed view of The Sovereign Stack open book.
 *
 * The single source of truth for parts, chapter order, and chapter titles is
 * `SOVEREIGN_STACK_PARTS` in `scripts/compile-book-and-freebies.mjs`, which also
 * compiles the Markdown manuscript. This module only derives typed helpers from it.
 */

export const BOOK_TITLE = 'The Sovereign Stack'
export const BOOK_PATH = '/sovereign-stack'

export interface BookChapter {
  /** 1-based reading order across the whole book. */
  number: number
  slug: string
  title: string
  href: string
  /** 0-based index of the part this chapter belongs to. */
  partIndex: number
  /** Full part heading, e.g. "Part I · Portable Context & Human-in-the-Loop Governance". */
  partTitle: string
}

export interface BookPart {
  /** Short label, e.g. "Part I". */
  label: string
  /** Part name without the label, e.g. "Portable Context & Human-in-the-Loop Governance". */
  name: string
  /** Full part heading as written in the manuscript. */
  title: string
  summary: string
  chapters: BookChapter[]
}

export interface BookChapterLink {
  number: number
  slug: string
  title: string
  href: string
}

export interface BookChapterNavData {
  chapterNumber: number
  total: number
  partTitle: string
  prev: BookChapterLink | null
  next: BookChapterLink | null
}

function splitPartTitle(title: string): { label: string; name: string } {
  const idx = title.indexOf(' · ')
  if (idx === -1) return { label: title, name: title }
  return { label: title.slice(0, idx).trim(), name: title.slice(idx + 3).trim() }
}

let runningNumber = 0

export const BOOK_PARTS: BookPart[] = SOVEREIGN_STACK_PARTS.map((part, partIndex) => {
  const { label, name } = splitPartTitle(part.part)
  return {
    label,
    name,
    title: part.part,
    summary: part.summary,
    chapters: part.chapters.map(ch => {
      runningNumber += 1
      return {
        number: runningNumber,
        slug: ch.slug,
        title: ch.title,
        href: `/blog/${ch.slug}`,
        partIndex,
        partTitle: part.part,
      }
    }),
  }
})

export const BOOK_CHAPTERS: BookChapter[] = BOOK_PARTS.flatMap(p => p.chapters)

export const BOOK_CHAPTER_COUNT = BOOK_CHAPTERS.length

export function getBookChapter(slug: string): BookChapter | null {
  return BOOK_CHAPTERS.find(ch => ch.slug === slug) ?? null
}

function toLink(ch: BookChapter | undefined): BookChapterLink | null {
  if (!ch) return null
  return { number: ch.number, slug: ch.slug, title: ch.title, href: ch.href }
}

export function getBookChapterNav(slug: string): BookChapterNavData | null {
  const idx = BOOK_CHAPTERS.findIndex(ch => ch.slug === slug)
  if (idx === -1) return null
  const current = BOOK_CHAPTERS[idx]
  return {
    chapterNumber: current.number,
    total: BOOK_CHAPTER_COUNT,
    partTitle: current.partTitle,
    prev: toLink(BOOK_CHAPTERS[idx - 1]),
    next: toLink(BOOK_CHAPTERS[idx + 1]),
  }
}

export interface BookTocChapter extends BookChapter {
  /** Short line under the title: post subtitle, else post description. */
  blurb: string
  readingMinutes: number
}

export interface BookTocPart extends Omit<BookPart, 'chapters'> {
  chapters: BookTocChapter[]
  readingMinutes: number
}

const DEFAULT_READING_MINUTES = 6

/** Table of contents enriched with each chapter post's subtitle and reading time. */
export function getBookTableOfContents(): { parts: BookTocPart[]; totalReadingMinutes: number } {
  const parts = BOOK_PARTS.map(part => {
    const chapters = part.chapters.map(ch => {
      const fm = getPost(ch.slug)?.frontmatter
      return {
        ...ch,
        blurb: fm?.subtitle?.trim() || fm?.description?.trim() || '',
        readingMinutes: fm?.readingMinutes ?? DEFAULT_READING_MINUTES,
      }
    })
    return {
      ...part,
      chapters,
      readingMinutes: chapters.reduce((sum, ch) => sum + ch.readingMinutes, 0),
    }
  })
  return {
    parts,
    totalReadingMinutes: parts.reduce((sum, p) => sum + p.readingMinutes, 0),
  }
}

/** Formats minutes as "45 min" or "3 hr 20 min". */
export function formatReadingTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`
}
