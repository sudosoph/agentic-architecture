import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Footer } from '@/components/footer'

describe('Footer (Minimal Peer Layout)', () => {
  it('renders three lean footer columns', () => {
    render(<Footer />)
    expect(screen.getByText('Writing')).toBeTruthy()
    expect(screen.getByText('Practice')).toBeTruthy()
    expect(screen.getByText('Follow')).toBeTruthy()
  })

  it('excludes retired sudosoph and X links cleanly', () => {
    const { container } = render(<Footer />)
    expect(container.innerHTML).not.toContain('sudosoph')
    expect(container.innerHTML).not.toContain('x.com')
    expect(container.innerHTML).not.toContain('twitter.com')
  })

  it('renders Substack, Contact, and RSS links without bloat or personal leaks', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: /^Substack$/i }).getAttribute('href')).toBe(
      'https://agenticarchitectai.substack.com',
    )
    expect(screen.getByRole('link', { name: /^Contact$/i }).getAttribute('href')).toBe('/contact')
    expect(screen.getByRole('link', { name: /RSS Feed/i }).getAttribute('href')).toBe('/rss.xml')
    expect(screen.getAllByRole('link').length).toBeLessThanOrEqual(10)
  })

  it('renders clean legal line with zero personal-capacity disclaimers or em-dashes', () => {
    const { container } = render(<Footer />)
    expect(screen.getByText(/2026 Agentic Architecture LLC/)).toBeTruthy()
    expect(container.textContent?.toLowerCase()).not.toContain('personal capacity')
    expect(container.textContent?.toLowerCase()).not.toContain('views my own')
    expect(container.textContent).not.toContain('\u2014')
  })
})
