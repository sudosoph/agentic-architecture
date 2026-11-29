import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { NewsletterSignup } from '@/components/site/newsletter-signup'

describe('NewsletterSignup (Single Clean CTA + Post-Submit 1-Click Segmentation)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders single email input and single Subscribe button with zero iframes, zero competing buttons, and zero em-dashes', () => {
    const { container } = render(<NewsletterSignup />)
    expect(container.querySelectorAll('iframe').length).toBe(0)
    expect(container.textContent).not.toContain('\u2014')
    expect(screen.getByLabelText(/Email address/i)).toBeTruthy()
    expect(screen.getAllByRole('button')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeTruthy()
    expect(container.querySelectorAll('a').length).toBe(0)
  })

  it('supports compact inline variant and custom waitlist buttonLabel without iframes', () => {
    const { container } = render(
      <NewsletterSignup
        variant="inline"
        source="skool-waitlist"
        buttonLabel="Join Founding Waitlist"
      />,
    )
    expect(container.querySelectorAll('iframe').length).toBe(0)
    expect(screen.getByRole('button', { name: 'Join Founding Waitlist' })).toBeTruthy()
  })

  it('reveals optional 1-click offer segmentation pills only after successful signup and posts selection to /api/segment', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify({ ok: true, segment: 'editorial' }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ ok: true, segment: 'advisory' }), { status: 200 }))

    render(<NewsletterSignup source="blog-index" />)
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: 'vp@enterprise.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Subscribe' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Executive strategy & diagnostics/i })).toBeTruthy()
    })

    fireEvent.click(screen.getByRole('button', { name: /Executive strategy & diagnostics/i }))

    await waitFor(() => {
      expect(screen.getByText(/Tailored for executive strategy/i)).toBeTruthy()
    })
    expect(fetchSpy).toHaveBeenCalledTimes(2)
    expect(fetchSpy.mock.calls[1][0]).toBe('/api/segment')
  })
})
