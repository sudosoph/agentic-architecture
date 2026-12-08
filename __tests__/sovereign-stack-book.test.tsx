import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import SovereignStackPage from '@/app/(site)/sovereign-stack/page'
import { BookChapterNav } from '@/components/site/book-chapter-nav'
import { getAllPosts } from '@/lib/mdx'
import {
  BOOK_CHAPTERS,
  BOOK_CHAPTER_COUNT,
  BOOK_PARTS,
  getBookChapterNav,
  getBookTableOfContents,
} from '@/lib/sovereign-stack-book'
import { SOVEREIGN_STACK_PARTS } from '../scripts/compile-book-and-freebies.mjs'

describe('The Sovereign Stack book definition', () => {
  it('has 12 chapters numbered 1..12 in four parts, mirroring the manuscript source', () => {
    expect(BOOK_CHAPTER_COUNT).toBe(12)
    expect(BOOK_CHAPTERS.map(ch => ch.number)).toEqual(Array.from({ length: 12 }, (_, i) => i + 1))
    expect(BOOK_PARTS).toHaveLength(4)
    expect(BOOK_PARTS.map(p => p.label)).toEqual(['Part I', 'Part II', 'Part III', 'Part IV'])

    const source = SOVEREIGN_STACK_PARTS.flatMap(p => p.chapters)
    expect(BOOK_CHAPTERS.map(ch => ch.slug)).toEqual(source.map(ch => ch.slug))
    expect(BOOK_CHAPTERS.map(ch => ch.number)).toEqual(source.map(ch => ch.num))
    expect(BOOK_CHAPTERS.map(ch => ch.title)).toEqual(source.map(ch => ch.title))
  })

  it('maps every chapter to a published blog post', () => {
    const slugs = new Set(getAllPosts().map(p => p.slug))
    for (const ch of BOOK_CHAPTERS) {
      expect(slugs.has(ch.slug), `missing chapter post ${ch.slug}`).toBe(true)
    }
  })

  it('returns correct prev/next links at the boundaries and in the middle', () => {
    const first = getBookChapterNav(BOOK_CHAPTERS[0].slug)
    expect(first).not.toBeNull()
    expect(first!.chapterNumber).toBe(1)
    expect(first!.total).toBe(12)
    expect(first!.partTitle).toBe(BOOK_PARTS[0].title)
    expect(first!.prev).toBeNull()
    expect(first!.next?.slug).toBe(BOOK_CHAPTERS[1].slug)

    const last = getBookChapterNav(BOOK_CHAPTERS[11].slug)
    expect(last!.chapterNumber).toBe(12)
    expect(last!.partTitle).toBe(BOOK_PARTS[3].title)
    expect(last!.next).toBeNull()
    expect(last!.prev?.slug).toBe(BOOK_CHAPTERS[10].slug)

    // Crossing a part boundary: chapter 4 opens Part II, chapter 3 closes Part I.
    const fourth = getBookChapterNav(BOOK_CHAPTERS[3].slug)
    expect(fourth!.partTitle).toBe(BOOK_PARTS[1].title)
    expect(fourth!.prev?.number).toBe(3)
    expect(fourth!.next?.number).toBe(5)

    expect(getBookChapterNav('not-a-book-chapter')).toBeNull()
  })

  it('enriches the table of contents with blurbs and reading minutes', () => {
    const { parts, totalReadingMinutes } = getBookTableOfContents()
    const chapters = parts.flatMap(p => p.chapters)
    expect(chapters).toHaveLength(12)
    for (const ch of chapters) {
      expect(ch.blurb.length, `${ch.slug} blurb`).toBeGreaterThan(0)
      expect(ch.readingMinutes).toBeGreaterThan(0)
    }
    expect(totalReadingMinutes).toBe(chapters.reduce((s, c) => s + c.readingMinutes, 0))
  })
})

describe('BookChapterNav', () => {
  it('renders nothing for posts outside the book', () => {
    const { container } = render(<BookChapterNav slug="not-a-book-chapter" />)
    expect(container.innerHTML).toBe('')
  })

  it('renders chapter position, contents link, and prev/next links for a chapter', () => {
    const ch = BOOK_CHAPTERS[4]
    render(<BookChapterNav slug={ch.slug} />)
    const nav = screen.getByTestId('book-chapter-nav')
    expect(nav.textContent).toContain('Chapter 5 of 12')
    expect(nav.textContent).toContain(ch.partTitle)
    expect(within(nav).getByRole('link', { name: 'Contents' }).getAttribute('href')).toBe(
      '/sovereign-stack',
    )
    const prev = nav.querySelector(`a[href="/blog/${BOOK_CHAPTERS[3].slug}"]`)
    expect(prev).not.toBeNull()
    expect(prev!.textContent).toContain(BOOK_CHAPTERS[3].title.slice(0, 18))
    const next = nav.querySelector(`a[href="/blog/${BOOK_CHAPTERS[5].slug}"]`)
    expect(next).not.toBeNull()
    expect(next!.textContent).toContain(BOOK_CHAPTERS[5].title.slice(0, 18))
    expect(nav.textContent).not.toContain('\u2014')
  })
})

describe('SovereignStackPage', () => {
  it('renders a table of contents with all 12 chapters and a link to chapter 1', () => {
    const { container } = render(<SovereignStackPage />)
    const toc = container.querySelector('#contents') as HTMLElement
    expect(toc).not.toBeNull()

    for (const ch of BOOK_CHAPTERS) {
      expect(toc.textContent, `TOC missing ${ch.title}`).toContain(ch.title)
      expect(toc.textContent).toContain(`Chapter ${ch.number}`)
      expect(toc.querySelector(`a[href="/blog/${ch.slug}"]`), `TOC link ${ch.slug}`).not.toBeNull()
    }

    const start = screen.getByRole('link', { name: /Start reading: Chapter 1/ })
    expect(start.getAttribute('href')).toBe(`/blog/${BOOK_CHAPTERS[0].slug}`)

    expect(screen.getByTestId('book-total-reading-time').textContent).toMatch(/Total reading time/)

    // Sizer sits below the table of contents.
    const savings = screen.getByTestId('oss-annual-savings')
    expect(toc.compareDocumentPosition(savings) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

    expect(container.textContent).not.toContain('\u2014')
    expect(container.textContent).not.toMatch(/\s--\s/)
  })
})
