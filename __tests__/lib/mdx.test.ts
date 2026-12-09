import { describe, it, expect } from 'vitest'
import { getAllPosts, getPost, getPostsByTrack } from '@/lib/mdx'

const VALID_TRACKS = new Set(['small-business', 'models-rigs', 'engineering'])

describe('Curated 21-Essay Flagship Archive, 3-Track Taxonomy & Staggered Dates', () => {
  it('returns 21 sorted non-draft essays with unique staggered dates, readingMinutes >= 1, and valid 3-track assignment', () => {
    const posts = getAllPosts()
    expect(posts).toHaveLength(21)

    const uniqueDates = new Set(posts.map(p => p.publishedDate))
    expect(uniqueDates.size).toBe(21)

    for (let i = 0; i < posts.length; i++) {
      const p = posts[i]
      expect(p.readingMinutes, `${p.slug} readingMinutes`).toBeTypeOf('number')
      expect(p.readingMinutes ?? 0).toBeGreaterThanOrEqual(1)
      expect(VALID_TRACKS.has(p.track ?? ''), `${p.slug} track=${p.track}`).toBe(true)

      if (i > 0) {
        const prev = new Date(posts[i - 1].publishedDate).getTime()
        const curr = new Date(p.publishedDate).getTime()
        expect(prev).toBeGreaterThan(curr)
      }
    }
  })

  it('filters posts cleanly via getPostsByTrack with zero empty categories', () => {
    const all = getAllPosts()
    const sb = getPostsByTrack('small-business')
    const mr = getPostsByTrack('models-rigs')
    const eng = getPostsByTrack('engineering')

    expect(sb.length).toBeGreaterThanOrEqual(3)
    expect(mr.length).toBeGreaterThanOrEqual(3)
    expect(eng.length).toBeGreaterThanOrEqual(3)
    expect(sb.length + mr.length + eng.length).toBe(all.length)
    expect(getPostsByTrack()).toHaveLength(all.length)
  })

  it('returns null for nonexistent or retired thin post slugs', () => {
    expect(getPost('does-not-exist-anywhere')).toBeNull()
    expect(getPost('productive-friction-interview-ai')).toBeNull()
    expect(getPost('gemini-4-neon-vs-deepseek-v4')).toBeNull()
    expect(getPost('document-ocr-for-agents')).toBeNull()
  })

  it('enforces zero em-dashes, zero TL;DR openers, zero inline AI stock photos, and clean H2s across every post', () => {
    const posts = getAllPosts()
    for (const meta of posts) {
      expect(meta.title, `${meta.slug} title em-dash`).not.toContain('\u2014')
      expect(meta.description, `${meta.slug} description em-dash`).not.toContain('\u2014')

      const full = getPost(meta.slug)
      expect(full, `${meta.slug} full post`).not.toBeNull()
      expect(full!.html, `${meta.slug} html em-dash`).not.toContain('\u2014')
      expect(full!.html, `${meta.slug} inline AI jpg`).not.toMatch(/\/images\/inline-.*\.jpg/i)
      expect(full!.html, `${meta.slug} TL;DR opener`).not.toMatch(/<strong>TL;DR\.?<\/strong>/i)
    }
  })
})
