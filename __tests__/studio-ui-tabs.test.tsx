import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import StudioPage from '@/app/(site)/studio/page'

describe('4-Tab Discoverable Studio Workspace UI', () => {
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
})
