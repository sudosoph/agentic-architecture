import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { getAllPosts } from '@/lib/mdx'
import { convertMdxToSubstackPayload } from '../scripts/mdx-to-substack.mjs'
import { ArticleExplanatoryTool, getToolModeForSlug } from '@/components/site/article-explanatory-tool'
import { ArticleProseEnhancer } from '@/components/site/article-prose-enhancer'
import BlogPostPage from '@/app/(site)/blog/[slug]/page'

describe('Article Table Formatting, Code Copy Button & Pure Reading Layout', () => {
  it('formats Substack tables as mobile-readable bullet lists instead of cramped PNGs', () => {
    const posts = getAllPosts()
    expect(posts.length).toBe(21)

    const payload = convertMdxToSubstackPayload('why-sap-backed-n8n-and-when-zapier-wins')
    const doc = JSON.parse(payload.draft_body)
    const bulletLists = doc.content.filter((n: { type: string }) => n.type === 'bullet_list')
    expect(bulletLists.length).toBeGreaterThanOrEqual(1)
  })

  it('maps active blog slugs across interactive explanatory tool modes cleanly', () => {
    const posts = getAllPosts()
    const modesSeen = new Set<string>()
    for (const post of posts) {
      modesSeen.add(getToolModeForSlug(post.slug, post.track))
    }
    expect(modesSeen.size).toBeGreaterThanOrEqual(3)

    const { unmount: u1 } = render(
      <ArticleExplanatoryTool slug="which-ai-to-use-right-now" track="models-rigs" />,
    )
    const teamSlider = screen.getByLabelText(/Team size/i)
    fireEvent.change(teamSlider, { target: { value: '50' } })
    expect(screen.getByTestId('explanatory-tool-result').textContent).toContain('/yr')
    u1()

    const { unmount: u2 } = render(
      <ArticleExplanatoryTool slug="ai-vendor-data-liability-and-seat-compression" track="small-business" />,
    )
    fireEvent.click(screen.getByRole('button', { name: /Red: Regulated/i }))
    expect(screen.getByTestId('explanatory-tool-result').textContent).toMatch(/Zero-Retention|Private/i)
    u2()
  })

  it('keeps article HTML tables calm without dashboard chrome while adding a quiet Copy button to code blocks', () => {
    const sampleHtml = `
      <h2>Routing matrix</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Lane</th><th>Use Case</th><th>Cost</th></tr></thead>
          <tbody>
            <tr><td>Folder Workhorse</td><td>Inbox triage</td><td>$20/mo</td></tr>
            <tr><td>Private Node</td><td>Board financials</td><td>$0 marginal</td></tr>
          </tbody>
        </table>
      </div>
      <pre><code># Sample config\nAlways stage in Drafts.</code></pre>
    `
    render(
      <ArticleProseEnhancer slug="which-ai-to-use-right-now" title="Stop Paying for 4 AI Subscriptions" html={sampleHtml} />,
    )

    expect(screen.queryByRole('button', { name: /Copy Markdown/i })).toBeNull()
    expect(screen.getByRole('button', { name: /^Copy$/i })).toBeDefined()
  })

  it('keeps BlogPostPage focused on pure reading without injecting interactive calculator widgets', async () => {
    const ui = await BlogPostPage({ params: Promise.resolve({ slug: 'which-ai-to-use-right-now' }) })
    render(ui)
    expect(screen.queryByTestId('article-explanatory-workbench')).toBeNull()
    expect(screen.queryByRole('button', { name: /Copy Markdown/i })).toBeNull()
  })
})
