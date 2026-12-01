import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import HomePage from '@/app/(site)/page'
import AboutPage from '@/app/(site)/about/page'

describe('HomePage & AboutPage (Option B Swiss Studio Grid)', () => {
  it('renders HomePage Swiss Studio grid hero, interactive blog categories & topic clusters, 3-surface ecosystem, and zero CV/bravado leaks', () => {
    const { container } = render(<HomePage />)
    const text = container.textContent ?? ''
    expect(screen.getByTestId('hero-section')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy()
    const hero = screen.getByTestId('hero-section')
    const heroText = hero.textContent ?? ''
    const guidesIdx = heroText.indexOf('Practical Guides & Benchmarks')
    const workIdx = heroText.indexOf('Work With Me')
    const coursesIdx = heroText.indexOf('Free Lessons & Email Course')
    expect(guidesIdx).toBeGreaterThan(-1)
    expect(workIdx).toBeGreaterThan(guidesIdx)
    expect(coursesIdx).toBeGreaterThan(workIdx)
    expect(heroText).toContain('Fractional AI leadership')
    expect(heroText).not.toContain('Agentic Architect Lab')
    expect(heroText).not.toContain('$200/mo')

    const ldScript = container.querySelector('script[type="application/ld+json"]')
    expect(ldScript).not.toBeNull()
    const parsedLd = JSON.parse(ldScript!.innerHTML)
    expect(JSON.stringify(parsedLd)).not.toContain('University Teaching')

    const startHereStrip = screen.getByTestId('start-here-strip')
    const startLinks = Array.from(startHereStrip.querySelectorAll('a')).map(a =>
      a.getAttribute('href'),
    )
    expect(startLinks).toEqual([
      '/blog/which-ai-to-use-right-now',
      '/what-is-an-agentic-architect',
      '/blog/why-team-ai-trainings-fail-and-what-sticks',
      '/sovereign-stack',
    ])
    const startGrid = startHereStrip.querySelector('.grid')
    expect(startGrid?.className).not.toContain('sm:divide-x')
    expect(startHereStrip.querySelector('a')?.className).toContain('sm:border-r')

    expect(text).toContain('Free Lessons & Email Course')
    expect(text).not.toContain('Skool Lab')
    expect(text).toContain('Substack')
    expect(text).toContain('Strategy & Operations')
    expect(text).toContain('Models & Infrastructure')
    expect(text).toContain('Systems Architecture')
    expect(text).toContain('Local models')
    expect(text).toContain('Agent architecture')

    const modelsTab = screen.getByRole('tab', { name: /Models & Infrastructure/i })
    fireEvent.click(modelsTab)
    expect(modelsTab.getAttribute('aria-selected')).toBe('true')
    expect(container.textContent).toContain('Browse all')

    expect(text).toContain('Columbia')
    expect(text).toContain('McKinsey')
    expect(text).toContain('Google')
    expect(heroText).not.toContain('(systems')
    expect(heroText).not.toContain('for build-vs-buy strategy')
    expect(text.toLowerCase()).not.toContain('university syllabi')
    expect(text.toLowerCase()).toContain('2-week')
    const homeLinks = Array.from(container.querySelectorAll('a')).map(a => a.getAttribute('href'))
    expect(homeLinks).toContain('/work-with-me')
    expect(text.toLowerCase()).not.toContain('79 nps')
    expect(text.toLowerCase()).not.toContain('$70m')
    expect(text.toLowerCase()).not.toContain('sudosoph')
    expect(text.toLowerCase()).not.toContain('zero dropped leads')
    expect(text.toLowerCase()).not.toContain('ai org chart')
    expect(text.toLowerCase()).not.toContain('voice.md')
    expect(text).not.toContain('Lesbians Who Tech')
    expect(text).not.toContain('\u2014')
  })

  it('renders AboutPage in concise first-person peer voice (<= 480 words) without parenthetical resume formulas or corporate surface jargon', () => {
    const { container } = render(<AboutPage />)
    const text = container.textContent ?? ''
    const wordCount = text.trim().split(/\s+/).length
    expect(screen.getByRole('heading', { level: 1, name: /Sophia Stein/i })).toBeTruthy()
    expect(wordCount).toBeLessThanOrEqual(480)
    expect(text).not.toContain('(systems')
    expect(text).not.toContain('Open Invitations & Mandates')
    expect(text).not.toContain('Three surfaces, one coherent point of view')
    expect(text).toContain('currently lead AI workshops')
    expect(text).not.toMatch(/Before going independent|Previously at Google|300\+/)
    expect(text.toLowerCase()).toContain('privately')
    expect(text).toMatch(/Adjunct|Visiting Lecturer/i)
    expect(text).toContain('Columbia')
    expect(text).toContain('McKinsey')
    expect(text).toContain('Google')
    expect(text.toLowerCase()).not.toContain('university syllabi')
    expect(text.toLowerCase()).toContain('two-week')
    const homeLinks = Array.from(container.querySelectorAll('a')).map(a => a.getAttribute('href'))
    expect(homeLinks).toContain('/work-with-me')
    expect(text.toLowerCase()).not.toContain('79 nps')
    expect(text.toLowerCase()).not.toContain('$70m')
    expect(text.toLowerCase()).not.toContain('personal capacity')
    expect(text.toLowerCase()).not.toContain('patent-pending')
    expect(text).not.toContain('Lesbians Who Tech')
    expect(text).not.toContain('\u2014')
  })
})
