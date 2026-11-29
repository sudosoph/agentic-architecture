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
import { SITE_CONFIG } from '@/lib/site-config'
import { sanitizeBswMarkdown } from '../scripts/sync-bsw.mjs'

describe('Option A Funnel, Skool Lab, Teaching, Stack, and Redirect Pages', () => {
  it('renders all active site pages free of stale placeholders, CV leaks, rate cards, and em-dashes', () => {
    const pages = [
      { name: 'MasterclassPage', Comp: MasterclassPage },
      { name: 'CoursesPage', Comp: CoursesPage },
      { name: 'AcademyPage', Comp: AcademyPage },
      { name: 'StarterKitPage', Comp: StarterKitPage },
      { name: 'WorkWithMePage', Comp: WorkWithMePage },
      { name: 'TeachingPage', Comp: TeachingPage },
      { name: 'FractionalAiCtoPage', Comp: FractionalAiCtoPage },
      { name: 'StackPage', Comp: StackPage },
      { name: 'BswPage', Comp: BswPage },
      { name: 'BswHandoutsPage', Comp: BswHandoutsPage },
      { name: 'GuidesPage', Comp: GuidesPage },
      { name: 'NowPage', Comp: NowPage },
      { name: 'SponsorPage', Comp: SponsorPage },
      { name: 'ResearchPage', Comp: ResearchPage },
      { name: 'WhatIsAgenticArchitectPage', Comp: WhatIsAgenticArchitectPage },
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

  it('renders MasterclassPage with 60-minute live agenda and Skool Lab (/courses) bridge', () => {
    const { container } = render(<MasterclassPage />)
    expect(container.textContent).toMatch(/60-Min/i)
    const links = Array.from(container.querySelectorAll('a')).map(a => a.getAttribute('href'))
    expect(links).toContain('/courses')
  })

  it('renders Skool Lab tracks, unlocked lessons, Founding Waitlist, and 5-day email sequence on CoursesPage & AcademyPage', () => {
    const { container: academyContainer } = render(<AcademyPage />)
    expect(academyContainer.textContent).toContain('Claude Superuser')
    expect(academyContainer.textContent).toContain('Become an AI Architect')
    expect(academyContainer.textContent).not.toContain('$297')

    const rawLessons = fs.readFileSync(
      path.join(process.cwd(), 'content/courses/five-day-prompt-to-system.json'),
      'utf8',
    )
    expect(rawLessons).not.toContain('\u2014')
    expect(rawLessons.toLowerCase()).not.toContain('voice.md')
    expect(rawLessons).not.toContain('corporate-ld-reimbursement')
    const lessons = JSON.parse(rawLessons)
    expect(lessons).toHaveLength(4)

    const { container: coursesContainer } = render(<CoursesPage />)
    expect(coursesContainer.textContent).toContain('The Agentic Architect Lab')
    expect(coursesContainer.textContent).toContain('4-Week Live Cohort')
    expect(coursesContainer.textContent).toContain('Team AI Workflow Registry')
    expect(coursesContainer.textContent).toContain('Private Cohort for Your Team')
    expect(coursesContainer.textContent).toContain('Who This Is Not For')
    expect(coursesContainer.textContent).toContain('Claude Superuser & Cowork OS')
    expect(coursesContainer.textContent).toContain('Kill the $200/mo AI Subscription Stack')
    expect(coursesContainer.textContent).toContain('Become an AI Architect')
    expect(coursesContainer.textContent).not.toContain('Manager L&D Approval')
    for (const lesson of lessons) {
      expect(coursesContainer.textContent).toContain(lesson.subject)
    }
    const courseLinks = Array.from(coursesContainer.querySelectorAll('a')).map(a =>
      a.getAttribute('href'),
    )
    expect(courseLinks).toContain('/courses/1-1-2026-ai-landscape-model-matrix')
    expect(courseLinks).toContain('/courses/2-1-vertical-ai-build-vs-buy-framework')
    expect(courseLinks).toContain('/courses/3-1-production-harnesses-multi-model-routing')
    expect(courseLinks).toContain('/courses/4-1-open-weights-vs-frontier-economics')
  })

  it('redirects legacy /accelerator and /library routes cleanly to /courses', () => {
    expect(() => AcceleratorPage()).toThrow('NEXT_REDIRECT:/courses')
    expect(redirectMock).toHaveBeenCalledWith('/courses')
    redirectMock.mockClear()
    expect(() => LibraryPage()).toThrow('NEXT_REDIRECT:/courses')
    expect(redirectMock).toHaveBeenCalledWith('/courses')
  })

  it('renders WorkWithMePage with 20-min scoping flow, verified Cal.com slugs, and zero public price menus', () => {
    const { container } = render(<WorkWithMePage />)
    const links = Array.from(container.querySelectorAll('a')).map(a => a.getAttribute('href'))
    expect(links).toContain('/courses')
    expect(links).toContain('https://cal.com/sophia-stein/speaking')
    expect(links).toContain('https://cal.com/sophia-stein/scoping')
    expect(links).not.toContain('https://cal.com/sophia-stein/audit')
    expect(links).not.toContain('https://cal.com/sophia-stein/office-hours')
    expect(container.textContent).not.toContain('$750')
    expect(container.textContent).not.toContain('$2,500')
    expect(container.textContent).toMatch(/Forward Deployed/i)
    const scopingDownload = container.querySelector(
      'a[href="/downloads/forward-deployed-ai-scoping-guide.md"]',
    )
    expect(scopingDownload).not.toBeNull()
    expect(scopingDownload?.hasAttribute('download')).toBe(true)
    expect(scopingDownload?.className).toContain('bg-transparent')
    expect(scopingDownload?.className).not.toContain('border-border')

    const blueprintHeading = Array.from(container.querySelectorAll('h3')).find(
      h => h.textContent === 'Intake, Research & Proposal Triage',
    )
    const blueprintCard = blueprintHeading?.parentElement?.parentElement
    expect(blueprintCard).not.toBeNull()
    expect(blueprintCard?.className).toContain('flex-col')
    expect(blueprintCard?.className).not.toContain('justify-between')

    const offersSection = container.querySelector('#offers')
    expect(offersSection).not.toBeNull()
    expect(container.textContent).not.toMatch(/fee-credit|money-back/i)
    const offerHeadings = Array.from(offersSection!.querySelectorAll('h3')).map(h => h.textContent)
    expect(offerHeadings).toEqual([
      'Private Team Cohort & Executive Workflow Lab',
      '2-Week Stack Diagnostic & Working Workflow Slice',
      'Forward Deployed Sprint & Fractional CAIO / CTO',
    ])
    expect(offersSection!.textContent).not.toContain('Free Starter Kit')
    expect(links).toContain('/starter-kit')

    const fullText = container.textContent ?? ''
    expect('accelerator' in SITE_CONFIG.cal).toBe(false)
    const processGrid = container.querySelector('section .grid')
    expect(processGrid?.className).not.toContain('sm:divide-x')
    expect(fullText).not.toContain('what to buy off the shelf, what to skip')
    expect(fullText).toContain('two active team sprints per quarter')
    expect(fullText).toContain('Intake, Research & Proposal Triage')
    expect(fullText).toContain('Multi-Model Routing & Data-Boundary Governance')
    expect(fullText).toContain('Cross-Functional Team Workflow Rollout')
    expect(fullText.toLowerCase()).not.toContain('operators trained')
    expect(fullText.toLowerCase()).toContain('which model fits')

    const comparisonTable = container.querySelector('.overflow-x-auto table')
    expect(comparisonTable).not.toBeNull()
    expect(comparisonTable?.className).toContain('min-w-[600px]')
    expect(comparisonTable?.querySelectorAll('th[scope="col"]')).toHaveLength(3)
    const firstBodyRow = comparisonTable?.querySelector('tbody tr')
    expect(firstBodyRow?.className).toContain('align-top')
    const firstCell = firstBodyRow?.querySelector('td')
    expect(firstCell?.className).not.toContain('whitespace-nowrap')
    const tableText = comparisonTable!.textContent ?? ''
    expect(tableText).toContain('Internal DIY Chat Tabs')
    expect(tableText).toContain('Slide-Deck Strategy Firms')
    expect(tableText).toContain('Black-Box Automation Agencies')
    expect(tableText).toContain('Agentic Architect (In-Repo & Team-Owned)')

    const workLdScript = container.querySelector('script[type="application/ld+json"]')
    expect(workLdScript).not.toBeNull()
    const workTypes = JSON.parse(workLdScript!.innerHTML)['@graph'].map(
      (n: { '@type': string }) => n['@type'],
    )
    expect(workTypes).toContain('Service')
    expect(workTypes).toContain('FAQPage')
  })

  it('renders TeachingPage with domain-matched speaking/workshop proof, 1-of-80 Women Who Code talk, non-tech & engineering workshop tracks, Adjunct availability, and zero campus name-dropping', () => {
    const { container } = render(<TeachingPage />)
    const text = container.textContent ?? ''
    expect(text).toContain('Women Who Code')
    expect(text).toContain('1 of 80')
    expect(text).toContain('3,000+')
    expect(text.toLowerCase()).toContain('local, offline ai')
    expect(text).toContain('Dozens of Workshops')
    expect(text).toContain('6+ Teams')
    expect(text).toContain('3 Live Labs')
    expect(text).toContain('300+ Participants')
    expect(text).not.toContain('Columbia CS & Campus')
    expect(text).not.toContain('300+ Trained Live')
    const statsSection = container.querySelector('section.grid')
    expect(statsSection?.className).toContain('md:grid-cols-3')
    expect(statsSection?.className).not.toContain('sm:grid-cols-3')
    expect(text).toMatch(/Adjunct Faculty|Adjunct Professor/i)
    expect(text).toContain('Google')
    expect(text).toContain('McKinsey')
    expect(text).toContain('Columbia')
    expect(text).not.toMatch(/CU Boulder|University of Colorado|Leeds School|ATLAS Institute/i)

    const { container: nowContainer } = render(<NowPage />)
    expect(nowContainer.textContent).toMatch(/Adjunct|Visiting/i)
    expect(nowContainer.textContent).toContain('1 of 80')
  })

  it('renders FractionalAiCtoPage with Fractional CAIO + Fractional AI CTO mandates, qualitative trade-off table, Service + FAQPage JSON-LD, and zero salary/CV bravado', () => {
    const { container } = render(<FractionalAiCtoPage />)
    const text = container.textContent ?? ''
    expect(text).toMatch(/Fractional Chief AI Officer/i)
    expect(text).toMatch(/Fractional AI CTO/i)
    expect(text).toContain('McKinsey')
    expect(text).toContain('Columbia')
    expect(text).toContain('Google')
    expect(text).toContain('(systems')
    expect(text.toLowerCase()).not.toContain('personal capacity')
    expect(text).not.toContain('$250,000')
    expect(text).not.toContain('$450,000')
    expect(text).toContain('Scope Fractional CAIO Fit')
    expect(text).toContain('Scope Fractional AI CTO Fit')
    expect(text).toContain('Book 2-Week Diagnostic Call')
    const ld = container.querySelector('script[type="application/ld+json"]')
    expect(ld).not.toBeNull()
    const types = JSON.parse(ld!.innerHTML)['@graph'].map((n: { '@type': string }) => n['@type'])
    expect(types).toContain('Service')
    expect(types).toContain('FAQPage')
  })

  it('switches StackPage between 15-Minute Team & Loop Stack and Private & Sovereign AI Rig', () => {
    render(<StackPage />)
    expect(screen.getAllByText(/Cal\.com/i).length).toBeGreaterThan(0)
    expect(screen.queryByText(/DeepSeek 4\.1/i)).toBeNull()
    const rigTab = screen.getByRole('tab', { name: /Private & Sovereign/i })
    fireEvent.click(rigTab)
    expect(screen.getAllByText(/Tailscale/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/DeepSeek 4\.1/i)).toBeTruthy()
    expect(screen.getByText(/Framework 16/i)).toBeTruthy()
  })

  it('cleans content/bsw/tutorial.md and sanitizes BSW markdown on sync', () => {
    const tutorialMd = fs.readFileSync(
      path.join(process.cwd(), 'content/bsw/tutorial.md'),
      'utf8',
    )
    expect(tutorialMd).not.toContain('architect-audit-bsw')
    expect(tutorialMd).not.toContain('Sophia Stein/bsw26-agentic-workflows')
    expect(tutorialMd).not.toContain('\u2014')

    const bswSlides = fs.readFileSync(path.join(process.cwd(), 'public/slides/bsw26.html'), 'utf8')
    expect(bswSlides).not.toContain('github.com/Sophia Stein')
    expect(bswSlides).not.toContain('reveal.js@5.1.0/plugin/highlight/github.css')

    const masterclassSlides = fs.readFileSync(
      path.join(process.cwd(), 'public/slides/masterclass-2026.html'),
      'utf8',
    )
    expect(masterclassSlides).not.toContain('Georgia, serif')

    const { container: handoutsContainer } = render(<BswHandoutsPage />)
    const handoutsText = handoutsContainer.textContent ?? ''
    expect(handoutsText).not.toContain('**Workshop:**')
    expect(handoutsText).not.toContain("Sophia's voice")
    expect(handoutsText).not.toContain(' : ')

    const sample =
      '**Office Hours · 5 free 30-min audits for BSW attendees:** [cal.com/sophia-stein/architect-audit-bsw](https://cal.com/sophia-stein/architect-audit-bsw) (capped at 5 bookings)\n**Newsletter:** [agenticarchitect.ai/blog](https://agenticarchitect.ai/blog) — weekly deep-dives'
    const cleaned = sanitizeBswMarkdown(sample)
    expect(cleaned).not.toContain('architect-audit-bsw')
    expect(cleaned).not.toContain('\u2014')
    expect(cleaned).toContain('agenticarchitect.ai/work-with-me')
    expect(cleaned).toContain('agenticarchitectai.substack.com')
  })
})
