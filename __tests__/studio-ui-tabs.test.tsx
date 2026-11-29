import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import StudioPage from '@/app/(site)/studio/page'

describe('4-Tab Discoverable Studio Workspace UI', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders 4 Discoverable tabs, loads any of the 25 topics into the 7-channel repurposer and visual infographic/video lab, and supports LinkedIn link mode toggling', () => {
    const { container } = render(<StudioPage />)
    expect(container.textContent).toContain('Agentic Architect Owner Studio')
    expect(container.textContent).not.toContain('\u2014')

    expect(screen.getByRole('tab', { name: /1\. Reroute & Repurpose/i })).toBeTruthy()
    const tab2 = screen.getByRole('tab', { name: /2\. Infographics & Video/i })
    const tab3 = screen.getByRole('tab', { name: /3\. Publish & Inbox/i })
    const tab4 = screen.getByRole('tab', { name: /4\. 10k Discoverable/i })
    expect(tab2).toBeTruthy()
    expect(tab3).toBeTruthy()
    expect(tab4).toBeTruthy()

    expect(screen.getAllByText(/Gemini 4 Neon/i).length).toBeGreaterThan(0)
    const inlineToggle = screen.getByLabelText(/Include clean URL at end of LinkedIn post/i)
    fireEvent.click(inlineToggle)

    fireEvent.click(tab2)
    expect(screen.getByText(/Shareable Infographic/i)).toBeTruthy()

    fireEvent.click(tab4)
    expect(screen.getByText(/1\. Search \(Intent & AI Citation\)/i)).toBeTruthy()
    expect(screen.getByText(/2\. Attention \(Infographics & Faceless Motion\)/i)).toBeTruthy()
    expect(screen.getByText(/3\. Word of Mouth \(Slack & Peer Shares\)/i)).toBeTruthy()
  })

  it('allows editing Tab 1 channel drafts without leaking unrelated crosspost slugs, sanitizes custom inputs into Tab 2, and renders Tab 3 news + inquiry copilot outputs', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
      const body = init?.body ? JSON.parse(String(init.body)) : {}
      if (body.action === 'draft-situation' && body.situation === 'news') {
        return new Response(
          JSON.stringify({
            ok: true,
            draft: {
              situation: 'news',
              substackNote: 'Rendered news Substack Note output',
              newsletterColdOpen: 'Rendered news Cold Open output',
              linkedinPost: 'Rendered news LinkedIn output',
            },
          }),
          { status: 200 },
        )
      }
      if (body.action === 'draft-situation' && body.situation === 'inquiry') {
        return new Response(
          JSON.stringify({
            ok: true,
            draft: {
              situation: 'inquiry',
              subject: 'Northstar Ops · 20-minute workflow scoping',
              body: 'Hi Joshua, rendered scoping follow-up body.',
            },
          }),
          { status: 200 },
        )
      }
      return new Response(JSON.stringify({ ok: true, mode: 'direct' }), { status: 200 })
    })

    render(<StudioPage />)

    // Edit LinkedIn textarea directly in Tab 1 and publish from Topic mode (must send edited text and NO unrelated blog slug)
    const liTextarea = screen.getByLabelText(/Editable LinkedIn Post/i) as HTMLTextAreaElement
    fireEvent.change(liTextarea, { target: { value: 'My custom edited Neon vs OpenAI LinkedIn post.' } })
    expect(screen.getByLabelText(/Editable Zero-Link Reddit Post/i)).toBeTruthy()
    expect(screen.getByLabelText(/Editable Hacker News Comment/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /Publish via LinkedIn API/i }))
    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1))
    const publishPayload = JSON.parse(String(fetchSpy.mock.calls[0][1]?.body))
    expect(publishPayload.text).toBe('My custom edited Neon vs OpenAI LinkedIn post.')
    expect(publishPayload.slug).toBe('')

    // Custom Benchmark Reroute sanitizes CU Boulder & em-dashes before Tab 2
    fireEvent.click(screen.getByRole('button', { name: /Custom Benchmark Reroute/i }))
    const headlineInput = screen.getByLabelText(/Custom Benchmark Headline/i)
    fireEvent.change(headlineInput, {
      target: { value: 'Neon vs OpenAI — CU Boulder Unlock Test' },
    })
    fireEvent.click(screen.getByRole('tab', { name: /2\. Infographics & Video/i }))
    expect(document.body.textContent?.toLowerCase()).not.toContain('cu boulder')
    expect(document.body.textContent).not.toContain('\u2014')

    // Tab 3 renders Benchmark News Reaction AND Warm 20-Min Scoping Note outputs
    fireEvent.click(screen.getByRole('tab', { name: /3\. Publish & Inbox/i }))
    fireEvent.click(screen.getByRole('button', { name: /Benchmark News Reaction/i }))
    fireEvent.click(screen.getByRole('button', { name: /Generate Human-Voice Options/i }))
    await waitFor(() => expect(screen.getByText(/Rendered news Substack Note output/i)).toBeTruthy())
    expect(screen.getByText(/Rendered news Cold Open output/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /Warm 20-Min Scoping Note/i }))
    fireEvent.click(screen.getByRole('button', { name: /Generate Human-Voice Options/i }))
    await waitFor(() =>
      expect(screen.getByText(/Northstar Ops · 20-minute workflow scoping/i)).toBeTruthy(),
    )
    expect(screen.getByText(/Hi Joshua, rendered scoping follow-up body\./i)).toBeTruthy()
  })
})
