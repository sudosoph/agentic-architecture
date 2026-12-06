import fs from 'fs'
import path from 'path'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'

const redirectMock = vi.fn()
vi.mock('next/navigation', () => ({
  redirect: (url: string) => {
    redirectMock(url)
    throw new Error(`NEXT_REDIRECT:${url}`)
  },
}))

import MasterclassPage from '@/app/(site)/masterclass/page'
import AcceleratorPage from '@/app/(site)/accelerator/page'
import CoursesPage from '@/app/(site)/courses/page'
import AcademyPage from '@/app/(site)/academy/page'
import StarterKitPage from '@/app/(site)/starter-kit/page'
import WorkWithMePage from '@/app/(site)/work-with-me/page'
import TeachingPage from '@/app/(site)/teaching/page'
import FractionalAiCtoPage from '@/app/(site)/fractional-ai-cto/page'
import StackPage from '@/app/(site)/stack/page'
import LibraryPage from '@/app/(site)/library/page'
import BswPage from '@/app/(site)/bsw/page'
import BswHandoutsPage from '@/app/(site)/bsw/handouts/page'
import GuidesPage from '@/app/(site)/guides/page'
import NowPage from '@/app/(site)/now/page'
import SponsorPage from '@/app/(site)/sponsor/page'
import ResearchPage from '@/app/(site)/research/page'
import WhatIsAgenticArchitectPage from '@/app/(site)/what-is-an-agentic-architect/page'
import BoulderPage from '@/app/(site)/boulder/page'
import { SITE_CONFIG } from '@/lib/site-config'
import { COHORT_TRACKS } from '@/lib/cohort-tracks'
import { sanitizeBswMarkdown } from '../scripts/sync-bsw.mjs'

describe('Debloated Core Pages, Multi-Track Courses Hub, and Pruned Legacy Redirects', () => {
  it('renders all active core pages free of stale placeholders, CV leaks, rate cards, and em-dashes', () => {
    const pages = [
      { name: 'CoursesPage', Comp: CoursesPage },
      { name: 'WorkWithMePage', Comp: WorkWithMePage },
      { name: 'TeachingPage', Comp: TeachingPage },
    ]

    for (const { name, Comp } of pages) {
      const { container, unmount } = render(<Comp />)
      const text = container.textContent ?? ''
      const lower = text.toLowerCase()
      const html = container.innerHTML

      expect(text, `${name} should have no Coming soon`).not.toMatch(/coming soon/i)
      expect(text, `${name} should have no Lesbians Who Tech`).not.toMatch(/lesbians who tech/i)
      expect(html, `${name} should have no architect-audit-bsw`).not.toContain('architect-audit-bsw')
      expect(text, `${name} should have no Listmonk`).not.toMatch(/listmonk/i)
      expect(lower, `${name} 79 nps`).not.toContain('79 nps')
      expect(lower, `${name} $70m`).not.toContain('$70m')
      expect(lower, `${name} sudosoph`).not.toContain('sudosoph')
      expect(lower, `${name} voice.md`).not.toContain('voice.md')
      expect(lower, `${name} brand brain`).not.toContain('brand brain')
      expect(lower, `${name} ai org chart`).not.toContain('ai org chart')
      expect(text, `${name} should have no em-dash`).not.toContain('\u2014')
      expect(html, `${name} should use font-display instead of legacy font-serif`).not.toContain(
        'font-serif',
      )
      unmount()
    }
  })

  it('redirects all pruned legacy pages cleanly to core destinations', () => {
    const legacyRedirects: Array<[string, () => unknown, string]> = [
      ['/masterclass', MasterclassPage, '/courses'],
      ['/academy', AcademyPage, '/courses'],
      ['/accelerator', AcceleratorPage, '/courses'],
      ['/library', LibraryPage, '/courses'],
      ['/starter-kit', StarterKitPage, '/courses'],
      ['/bsw', BswPage, '/courses'],
      ['/bsw/handouts', BswHandoutsPage, '/courses'],
      ['/guides', GuidesPage, '/courses'],
      ['/boulder', BoulderPage, '/teaching'],
      ['/now', NowPage, '/about'],
      ['/what-is-an-agentic-architect', WhatIsAgenticArchitectPage, '/about'],
      ['/sponsor', SponsorPage, '/work-with-me'],
      ['/fractional-ai-cto', FractionalAiCtoPage, '/work-with-me'],
      ['/research', ResearchPage, '/blog'],
      ['/stack', StackPage, '/blog/which-ai-to-use-right-now'],
    ]

    for (const [route, Comp, dest] of legacyRedirects) {
      redirectMock.mockClear()
      expect(() => Comp(), `${route} -> ${dest}`).toThrow(`NEXT_REDIRECT:${dest}`)
      expect(redirectMock).toHaveBeenCalledWith(dest)
    }
  })

  it('renders multi-track demand-testing CoursesPage with zero public prices, 4 free lessons, and plain-English email course', () => {
    const rawLessons = fs.readFileSync(
      path.join(process.cwd(), 'content/courses/five-day-prompt-to-system.json'),
      'utf8',
    )
    expect(rawLessons).not.toContain('\u2014')
    expect(rawLessons.toLowerCase()).not.toContain('voice.md')
    expect(rawLessons.toLowerCase()).not.toContain('skill.md')
    expect(rawLessons).not.toContain('corporate-ld-reimbursement')
    const lessons = JSON.parse(rawLessons)
    expect(lessons).toHaveLength(4)

    const { container: coursesContainer } = render(<CoursesPage />)
    const text = coursesContainer.textContent ?? ''
    expect(coursesContainer.querySelector('figure')).toBeNull()
    expect(text).not.toMatch(/waitlist|Skool|\$\d+/i)
    expect(text).not.toContain('Manager L&D Approval')
    expect(text).toContain('Free lessons')
    expect(text).toContain('Free email course')
    expect(text).toContain('Private course for your team')
    expect(text).toContain('Vendor-neutral')

    // All 4 editable curriculum tracks are selectable without public pricing
    expect(COHORT_TRACKS).toHaveLength(4)
    for (const track of COHORT_TRACKS) {
      expect(text).toContain(track.title)
    }

    // Switching tabs shows the selected track's syllabus outline
    fireEvent.click(screen.getByRole('tab', { name: /No-Code Workflow Automation/i }))
    expect(coursesContainer.textContent).toContain('Notify me about Track 02')

    for (const lesson of lessons) {
      expect(text).toContain(lesson.subject)
    }

    const courseLinks = Array.from(coursesContainer.querySelectorAll('a')).map(a =>
      a.getAttribute('href'),
    )
    expect(courseLinks).toContain('/courses/1-1-2026-ai-landscape-model-matrix')
    expect(courseLinks).toContain('/courses/2-1-vertical-ai-build-vs-buy-framework')
    expect(courseLinks).toContain('/courses/3-1-production-harnesses-multi-model-routing')
    expect(courseLinks).toContain('/courses/4-1-open-weights-vs-frontier-economics')
  })

  it('renders WorkWithMePage with 20-min scoping flow, verified Cal.com slugs, and zero public price menus', () => {
    const { container } = render(<WorkWithMePage />)
    const links = Array.from(container.querySelectorAll('a')).map(a => a.getAttribute('href'))
    expect(links).toContain('/courses')
    expect(links).toContain('/teaching')
    expect(links).toContain('#how-it-works')
    expect(links).toContain('https://cal.com/sophia-stein/scoping')
    expect(links).not.toContain('https://cal.com/sophia-stein/audit')
    expect(links).not.toContain('https://cal.com/sophia-stein/office-hours')
    expect(container.textContent).not.toContain('$750')
    expect(container.textContent).not.toContain('$2,500')
    expect(container.textContent).toMatch(/Fractional Chief AI Officer/i)
    expect(container.querySelector('figure')).toBeNull()
    expect(container.textContent).not.toContain('(systems')
    const workWords = (container.textContent ?? '').trim().split(/\s+/).length
    expect(workWords).toBeLessThanOrEqual(720)
    const scopingDownload = container.querySelector(
      'a[href="/downloads/forward-deployed-ai-scoping-guide.md"]',
    )
    expect(scopingDownload).not.toBeNull()
    expect(scopingDownload?.hasAttribute('download')).toBe(true)
    expect(scopingDownload?.className).toContain('bg-transparent')
    expect(scopingDownload?.className).not.toContain('border-border')

    const offersSection = container.querySelector('#offers')
    expect(offersSection).not.toBeNull()
    expect(container.textContent).not.toMatch(/fee-credit|money-back/i)
    const offerHeadings = Array.from(offersSection!.querySelectorAll('h3')).map(h => h.textContent)
    expect(offerHeadings).toEqual([
      'Fractional AI Leadership',
      'Two-Week AI Diagnostic',
      'Build Sprint',
    ])
    expect(offersSection!.textContent).not.toContain('Free Starter Kit')

    const fullText = container.textContent ?? ''
    expect('accelerator' in SITE_CONFIG.cal).toBe(false)
    expect(fullText.toLowerCase()).not.toContain('operators trained')
    expect(fullText.toLowerCase()).toContain('fractional')
    expect(container.querySelector('table')).toBeNull()

    const workLdScript = container.querySelector('script[type="application/ld+json"]')
    expect(workLdScript).not.toBeNull()
    const workTypes = JSON.parse(workLdScript!.innerHTML)['@graph'].map(
      (n: { '@type': string }) => n['@type'],
    )
    expect(workTypes).toContain('Service')
    expect(workTypes).toContain('FAQPage')
  })

  it('renders TeachingPage in concise peer voice without duplicate hero photos or parenthetical resume formulas', () => {
    const { container } = render(<TeachingPage />)
    const text = container.textContent ?? ''
    expect(container.querySelector('figure')).toBeNull()
    expect(text).not.toContain('(systems')
    expect(text).toContain('Women Who Code')
    expect(text).not.toContain('Boulder Startup Week')
    expect(text).not.toContain('300+')
    expect(text.toLowerCase()).toContain('local')
    expect(text).toContain('currently lead AI workshops')
    expect(text).not.toContain('Columbia CS & Campus')
    expect(text).not.toContain('300+ Trained Live')
    expect(text).toMatch(/Adjunct Faculty|Adjunct Professor|Visiting Lecturer/i)
    expect(text).not.toMatch(/CU Boulder|University of Colorado|Leeds School|ATLAS Institute/i)
  })

  it('keeps BSW markdown sanitization clean', () => {
    const sample =
      '**Office Hours · 5 free 30-min audits for BSW attendees:** [cal.com/sophia-stein/architect-audit-bsw](https://cal.com/sophia-stein/architect-audit-bsw) (capped at 5 bookings)\n**Newsletter:** [agenticarchitect.ai/blog](https://agenticarchitect.ai/blog) — weekly deep-dives'
    const cleaned = sanitizeBswMarkdown(sample)
    expect(cleaned).not.toContain('architect-audit-bsw')
    expect(cleaned).not.toContain('\u2014')
    expect(cleaned).toContain('agenticarchitect.ai/work-with-me')
    expect(cleaned).toContain('agenticarchitectai.substack.com')
  })
})
