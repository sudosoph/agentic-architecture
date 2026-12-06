import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import HomePage from '@/app/(site)/page'
import AboutPage from '@/app/(site)/about/page'

describe('HomePage & AboutPage (Brand-First Publication & Courses Standard)', () => {
  it('renders a brand-first HomePage hero focused on reading and no-code courses with zero personal name or CV leaks', () => {
    const { container } = render(<HomePage />)
    const text = container.textContent ?? ''
    expect(screen.getByTestId('hero-section')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy()
    const hero = screen.getByTestId('hero-section')
    const heroText = hero.textContent ?? ''
    expect(heroText).toContain('Agentic Architect')
    expect(heroText.toLowerCase()).toContain('courses')
    expect(heroText).not.toContain('Sophia Stein')
    expect(heroText).not.toContain('Boulder')
    expect(heroText).not.toContain('Pick where to start')
    expect(heroText).not.toContain('Agentic Architect Lab')
    expect(heroText).not.toContain('$200/mo')

    const ldScript = container.querySelector('script[type="application/ld+json"]')
    expect(ldScript).not.toBeNull()
    const parsedLd = JSON.parse(ldScript!.innerHTML)
    expect(JSON.stringify(parsedLd)).not.toContain('Sophia Stein')
    expect(JSON.stringify(parsedLd)).not.toContain('University Teaching')

    const startHereStrip = screen.getByTestId('start-here-strip')
    const startLinks = Array.from(startHereStrip.querySelectorAll('.grid a')).map(a =>
      a.getAttribute('href'),
    )
    expect(startLinks).toEqual([
      '/courses',
      '/blog/which-ai-to-use-right-now',
      '/blog/why-sap-backed-n8n-and-when-zapier-wins',
      '/blog/how-ai-agents-actually-shop',
    ])

    expect(text).not.toContain('Skool Lab')
    expect(text).toContain('Substack')
    expect(text).toContain('Strategy & Operations')
    expect(text).toContain('Models & Infrastructure')
    expect(text).toContain('Systems Architecture')

    const modelsTab = screen.getByRole('tab', { name: /Models & Infrastructure/i })
    fireEvent.click(modelsTab)
    expect(modelsTab.getAttribute('aria-selected')).toBe('true')
    expect(container.textContent).toContain('Browse all')

    expect(heroText).not.toContain(';')
    expect(text.toLowerCase()).not.toContain('79 nps')
    expect(text.toLowerCase()).not.toContain('$70m')
    expect(text.toLowerCase()).not.toContain('sudosoph')
    expect(text.toLowerCase()).not.toContain('voice.md')
    expect(text).not.toContain('Lesbians Who Tech')
    expect(text).not.toContain('\u2014')
  })

  it('renders AboutPage as Agentic Architect with advisory and university background plus editorial independence', () => {
    const { container } = render(<AboutPage />)
    const text = container.textContent ?? ''
    const wordCount = text.trim().split(/\s+/).length
    expect(screen.getByRole('heading', { level: 1, name: /About Agentic Architect/i })).toBeTruthy()
    expect(wordCount).toBeLessThanOrEqual(540)
    expect(text).toContain('Editorial independence')
    expect(text).toContain('leads AI workshops')
    expect(text).not.toMatch(/Before going independent|Previously at Google|300\+/)
    expect(text.toLowerCase()).toContain('privately')
    expect(text).toMatch(/Adjunct|Visiting Lecturer/i)
    expect(text).toContain('Columbia')
    expect(text).toContain('McKinsey')
    expect(text).toContain('Google')
    const homeLinks = Array.from(container.querySelectorAll('a')).map(a => a.getAttribute('href'))
    expect(homeLinks).toContain('/courses')
    expect(homeLinks).toContain('/work-with-me')
    expect(homeLinks).toContain('/rss.xml')
    expect(text.toLowerCase()).not.toContain('79 nps')
    expect(text.toLowerCase()).not.toContain('$70m')
    expect(text.toLowerCase()).not.toContain('personal capacity')
    expect(text.toLowerCase()).not.toContain('patent-pending')
    expect(text).not.toContain('Lesbians Who Tech')
    expect(text).not.toContain('\u2014')
  })
})
