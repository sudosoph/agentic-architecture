import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { getAllPosts } from '@/lib/mdx'
import { convertMdxToSubstackPayload } from '../scripts/mdx-to-substack.mjs'
import { ArticleExplanatoryTool, getToolModeForSlug } from '@/components/site/article-explanatory-tool'
import { ArticleProseEnhancer } from '@/components/site/article-prose-enhancer'
import BlogPostPage from '@/app/(site)/blog/[slug]/page'

describe('Article 2x Table Cards, Interactive Table/Code Toolbar & Contextual Explanatory Tools', () => {
  it('renders crisp 2x PNG comparison table cards on disk for web download while formatting Substack tables as mobile-readable bullet lists', () => {
    const posts = getAllPosts()
    expect(posts.length).toBe(38)

    for (const post of posts) {
      const tablePng = path.join(process.cwd(), 'public', 'images', 'tables', `${post.slug}-table-1.png`)
      expect(fs.existsSync(tablePng), `missing table PNG for ${post.slug}`).toBe(true)
      expect(fs.statSync(tablePng).size).toBeGreaterThan(5000)
    }

    const payload = convertMdxToSubstackPayload('ai-back-office')
    const doc = JSON.parse(payload.draft_body)
    const imageSrcs = doc.content
      .filter((n: { type: string }) => n.type === 'captionedImage')
      .map((n: { content: Array<{ attrs?: { src?: string } }> }) => n.content[0]?.attrs?.src)

    // Substack converts dense tables into native mobile-readable bullet_list blocks instead of tiny 5-col PNGs
    expect(imageSrcs).not.toContain('https://agenticarchitect.ai/images/tables/ai-back-office-table-1.png')
    const bulletLists = doc.content.filter((n: { type: string }) => n.type === 'bullet_list')
    expect(bulletLists.length).toBeGreaterThanOrEqual(1)
  })

  it('maps every single blog slug across all 5 interactive explanatory tool modes and updates live calculations on user input', () => {
    const posts = getAllPosts()
    const modesSeen = new Set<string>()
    for (const post of posts) {
      const mode = getToolModeForSlug(post.slug, post.track)
      modesSeen.add(mode)
    }
    expect(modesSeen.size).toBe(5)

    // 1. Model routing & wrapper consolidation calculator
    const { unmount: u1 } = render(
      <ArticleExplanatoryTool slug="which-ai-to-use-right-now" track="small-business" />,
    )
    const teamSlider = screen.getByLabelText(/Team size/i)
    fireEvent.change(teamSlider, { target: { value: '50' } })
    expect(screen.getByTestId('explanatory-tool-result').textContent).toContain('/yr')
    u1()

    // 2. Governance & autonomy gate diagnostic
    const { unmount: u2 } = render(
      <ArticleExplanatoryTool slug="ai-vendor-data-liability-and-seat-compression" track="small-business" />,
    )
    fireEvent.click(screen.getByRole('button', { name: /Red: Regulated/i }))
    expect(screen.getByTestId('explanatory-tool-result').textContent).toMatch(/Zero-Retention|Private/i)
    u2()

    // 3. Private compute break-even sizer
    const { unmount: u3 } = render(
      <ArticleExplanatoryTool slug="mac-studio-512gb-vs-dgx-spark" track="models-rigs" />,
    )
    const tokenSlider = screen.getByLabelText(/Daily token volume/i)
    fireEvent.change(tokenSlider, { target: { value: '80' } })
    expect(screen.getByTestId('explanatory-tool-result').textContent).toMatch(/GB\/s|Break-even|Amortized/i)
    u3()
  })

  it('enhances article HTML tables with Copy Markdown, Export CSV, quick filter, and Table PNG links plus pre code Copy template controls', () => {
    const sampleHtml = `
      <h2>1. Routing matrix</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Lane</th><th>Use Case</th><th>Cost</th></tr></thead>
          <tbody>
            <tr><td>Folder Workhorse</td><td>Inbox triage</td><td>$20/mo</td></tr>
            <tr><td>Deep Reasoning</td><td>Pricing strategy</td><td>$8/mo</td></tr>
            <tr><td>Citation Search</td><td>Market diligence</td><td>$5/mo</td></tr>
            <tr><td>Private Node</td><td>Board financials</td><td>$0 marginal</td></tr>
          </tbody>
        </table>
      </div>
      <pre><code># Sample SKILL.md\nAlways stage in Drafts.</code></pre>
    `
    const { container } = render(
      <ArticleProseEnhancer slug="which-ai-to-use-right-now" title="Which AI Model to Use" html={sampleHtml} />,
    )

    expect(screen.getByRole('button', { name: /Copy Markdown/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /Export CSV/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /Copy template/i })).toBeDefined()

    const filterInput = screen.getByPlaceholderText(/Filter rows/i)
    fireEvent.change(filterInput, { target: { value: 'Board financials' } })
    const visibleRows = Array.from(container.querySelectorAll('tbody tr')).filter(
      tr => !(tr as HTMLElement).hidden,
    )
    expect(visibleRows.length).toBe(1)
  })

  it('renders both enhanced prose tables and the contextual explanatory workbench inside BlogPostPage', async () => {
    const ui = await BlogPostPage({ params: Promise.resolve({ slug: 'which-ai-to-use-right-now' }) })
    render(ui)
    expect(screen.getByTestId('article-explanatory-workbench')).toBeDefined()
    expect(screen.getAllByRole('button', { name: /Copy Markdown/i }).length).toBeGreaterThan(0)
  })
})
