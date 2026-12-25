import fs from 'fs'
import path from 'path'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import {
  convertMdxToSubstackPayload,
  convertCustomMarkdownToSubstackPayload,
} from '../scripts/mdx-to-substack.mjs'
import { buildOutreachCampaignPack } from '../scripts/outreach-engine.mjs'
import { StarterKitBuilder } from '@/components/site/starter-kit-builder'
import { NewsletterSignup } from '@/components/site/newsletter-signup'
import { CurriculumInterestHub } from '@/components/site/curriculum-interest-hub'
import OpenGraphImage from '@/app/opengraph-image'
import BlogPostOpenGraphImage from '@/app/(site)/blog/[slug]/opengraph-image'

describe('MDX-to-Substack converter, Downloadable Products, and Interactive Lead Tools', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('converts MDX blog posts into Substack-native ProseMirror JSON with crisp subtitle, story-first opener, mobile-readable table lists, Swiss Exhibit PNG, and concise human sign-off', () => {
    const payload = convertMdxToSubstackPayload('why-sap-backed-n8n-and-when-zapier-wins')
    expect(payload.draft_title.length).toBeGreaterThan(15)
    expect(payload.draft_subtitle.length).toBeGreaterThanOrEqual(35)
    expect(payload.draft_subtitle.length).toBeLessThanOrEqual(140)
    expect(payload.cover_image).toBe('https://agenticarchitect.ai/images/art/why-sap-backed-n8n-and-when-zapier-wins.jpg')
    expect(payload.draft_body).not.toContain('\u2014')
    expect(payload.draft_body.toLowerCase()).not.toContain('voice.md')
    expect(payload.draft_body.toLowerCase()).not.toContain('company context vault')
    expect(payload.draft_body.toLowerCase()).not.toContain('personal capacity')
    expect(payload.draft_body.toLowerCase()).not.toContain('<svg')
    expect(payload.draft_body).not.toContain('8-Week Accelerator')
    expect(payload.draft_body).not.toContain('30-Second Briefing')
    expect(payload.draft_body).not.toContain('Go Deeper Across the Ecosystem')

    const doc = JSON.parse(payload.draft_body)
    expect(doc.type).toBe('doc')
    expect(Array.isArray(doc.content)).toBe(true)
    expect(doc.content[0].type).toBe('captionedImage')
    expect(doc.content[0].content[0].attrs.src).toBe(
      'https://agenticarchitect.ai/images/art/why-sap-backed-n8n-and-when-zapier-wins.jpg',
    )
    // Story paragraph immediately follows cover image (no H3 briefing wall)
    expect(doc.content[1].type).toBe('paragraph')
    expect(payload.draft_body).not.toContain('Architectural Diagram:')
    expect(payload.draft_body).toContain('/images/charts/sap-n8n-cost-cliff.png')
    expect(payload.draft_body).toContain('https://agenticarchitect.ai/courses')
    expect(payload.draft_body).toContain('https://agenticarchitect.ai/work-with-me')

    const substackLogoPath = path.join(process.cwd(), 'public/images/substack-logo-swiss.png')
    expect(fs.existsSync(substackLogoPath)).toBe(true)
    expect(fs.statSync(substackLogoPath).size).toBeGreaterThan(2000)

    const cornerstone = convertCustomMarkdownToSubstackPayload({
      slug: 'ai-vendor-data-liability-and-seat-compression',
      title: 'Before You Sign That AI Software Contract, Ask These 5 Uncomfortable Questions',
      subtitle: 'Zero-data-retention clauses, hidden egress fees, and when to build instead of buy.',
      briefing: [
        'Point one',
        'Point two',
        'Point three',
      ],
      markdown: '## Core Definition\n\nPlain-English definition with zero vendor lock-in.',
      canonicalUrl: 'https://agenticarchitect.ai/blog/ai-vendor-data-liability-and-seat-compression',
      plateKey: 'buyVsBuild',
    })
    expect(cornerstone.cover_image).toBe(
      'https://agenticarchitect.ai/images/art/ai-vendor-data-liability-and-seat-compression.jpg',
    )
    expect(cornerstone.draft_body).not.toContain('30-Second Briefing')
    expect(cornerstone.draft_body).not.toContain('/starter-kit')
    expect(cornerstone.draft_body).toContain(
      'https://agenticarchitect.ai/blog/ai-vendor-data-liability-and-seat-compression',
    )

    const nycIllustrated = convertCustomMarkdownToSubstackPayload({
      slug: 'ai-agent-conf-nyc-takeaways',
      title: 'Nobody Trusts AI Alone, Yet Everyone Wants More of It (Notes From the Room in NYC)',
      subtitle: 'Field notes from the conference floor.',
      markdown: 'Opening paragraph with a branded Swiss exhibit.',
      canonicalUrl: 'https://agenticarchitect.ai/blog/ai-agent-conf-nyc-takeaways',
    })
    expect(nycIllustrated.cover_image).toBe(
      'https://agenticarchitect.ai/images/art/ai-agent-conf-nyc-takeaways.jpg',
    )

    const textOnly = convertCustomMarkdownToSubstackPayload({
      slug: 'unmapped-text-only-dispatch',
      title: 'Unmapped Dispatch',
      subtitle: 'Text-only fallback.',
      markdown: 'Opening paragraph with no exhibit.',
      canonicalUrl: 'https://agenticarchitect.ai/blog/unmapped-text-only-dispatch',
    })
    expect(textOnly.cover_image).toBeNull()
    expect(JSON.parse(textOnly.draft_body).content[0].type).toBe('paragraph')
  })

  it('ships clean business Starter Kit & Corporate Workshop download files free of voice.md, icp.md, Brand Brain, price tags, and em-dashes', () => {
    const cleanBusinessFiles = [
      'public/downloads/company-operating-rules-template.md',
      'public/downloads/buyer-qualification-criteria.md',
      'public/downloads/20-80-ai-task-audit-scorecard.csv',
      'public/downloads/pre-call-lead-dossier-n8n.json',
      'public/downloads/corporate-ai-workshop-sheet.md',
    ]

    for (const rel of cleanBusinessFiles) {
      const full = path.join(process.cwd(), rel)
      expect(fs.existsSync(full), `${rel} should exist`).toBe(true)
      const content = fs.readFileSync(full, 'utf8')
      expect(content.length).toBeGreaterThan(100)
      expect(content, `${rel} em-dash`).not.toContain('\u2014')
      expect(content.toLowerCase(), `${rel} voice.md`).not.toContain('voice.md')
      expect(content.toLowerCase(), `${rel} icp.md`).not.toContain('icp.md')
      expect(content.toLowerCase(), `${rel} brand brain`).not.toContain('brand brain')
      if (rel.endsWith('.json')) {
        const parsed = JSON.parse(content)
        expect(Array.isArray(parsed.nodes)).toBe(true)
      }
    }
    const headersPath = path.join(process.cwd(), 'public/_headers')
    expect(fs.existsSync(headersPath)).toBe(true)
    const headersRaw = fs.readFileSync(headersPath, 'utf8')
    expect(headersRaw).toContain('Content-Type: text/markdown; charset=utf-8')
  })

  it('renders StarterKitBuilder with 4 clean business download cards and updates workflow readiness score interactively', () => {
    const { container } = render(<StarterKitBuilder />)
    expect(screen.getByTestId('readiness-score').textContent).toContain('21')
    expect(container.textContent).toContain('Ship Now')

    const safetySlider = screen.getByLabelText(/3\. Safety/i)
    const volumeSlider = screen.getByLabelText(/1\. Weekly Volume/i)
    fireEvent.change(volumeSlider, { target: { value: '2' } })
    fireEvent.change(safetySlider, { target: { value: '1' } })
    expect(screen.getByTestId('readiness-score').textContent).toContain('13')
    expect(container.textContent).toContain('Decompose Into 2 Steps')

    const downloadLinks = Array.from(container.querySelectorAll('a[download]')).map(a =>
      a.getAttribute('href'),
    )
    expect(downloadLinks).toHaveLength(5)
    expect(downloadLinks).toContain('/downloads/claude-project-skill-starter-pack.md')
    expect(downloadLinks).toContain('/downloads/company-operating-rules-template.md')
    expect(downloadLinks).toContain('/downloads/buyer-qualification-criteria.md')
    expect(downloadLinks).not.toContain('/downloads/voice-md-brand-brain-template.md')
    expect(downloadLinks).not.toContain('/downloads/icp-and-offer-positioning.md')
  })

  it('submits single-CTA email signup in NewsletterSignup to /api/subscribe and shows confirmation', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    render(<NewsletterSignup source="test-widget" />)
    const input = screen.getByLabelText(/Email address/i)
    fireEvent.change(input, { target: { value: 'founder@company.com' } })
    fireEvent.click(screen.getByRole('button', { name: 'Subscribe' }))

    await waitFor(() => {
      expect(screen.getByText(/Check your inbox|recorded/i)).toBeTruthy()
    })
    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/subscribe',
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('submits track-tagged demand interest from CurriculumInterestHub without public prices', async () => {
    const fetchSpy = vi.spyOn(global, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true, segment: 'courses' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    const { container } = render(<CurriculumInterestHub />)
    expect(container.textContent).not.toMatch(/\$\d+/)
    expect(container.textContent).not.toContain('\u2014')

    fireEvent.click(screen.getByRole('tab', { name: /Sovereign & Private AI Stacks/i }))
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: 'lead@company.com' },
    })
    fireEvent.change(screen.getByLabelText(/what workflow or topic/i), {
      target: { value: 'Team safety rules and tool consolidation' },
    })
    fireEvent.submit(screen.getByRole('button', { name: /Notify me about Track 03/i }).closest('form')!)

    await vi.waitFor(() => {
      expect(container.textContent).toContain('You are on the interest list')
    })

    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/subscribe',
      expect.objectContaining({
        method: 'POST',
        body: expect.stringContaining('"source":"track:sovereign-ai"'),
      }),
    )
    fetchSpy.mockRestore()
  })

  it('generates personalized zero-em-dash outreach sequences across all 5 segments free of CV leaks and builds Logo 1 OG ImageResponses', async () => {
    for (const seg of [
      'warm-founder',
      'corporate-ld',
      'fractional-cto',
      'podcast-partner',
      'university',
    ] as const) {
      const pack = buildOutreachCampaignPack({
        segment: seg,
        prospectName: 'Jordan',
        company: 'Boulder Labs',
        signal: 'expanding operations across Colorado',
      })
      expect(pack.segment).toBe(seg)
      expect(pack.emailTouch1).toContain('Jordan')
      expect(pack.emailTouch1).not.toContain('\u2014')
      expect(pack.emailTouch1.toLowerCase()).not.toContain('columbia')
      expect(pack.emailTouch1.toLowerCase()).not.toContain('mckinsey')
      expect(pack.emailTouch1.toLowerCase()).not.toContain('voice.md')
      expect(pack.emailTouch1.toLowerCase()).not.toContain('brand brain')
      expect(pack.emailTouch1).not.toMatch(/300\+?\s+(?:operators|trained)/i)
      expect(pack.linkedinDm).not.toMatch(/300\+?\s+(?:operators|trained)/i)
      expect(pack.linkedinDm).not.toContain('\u2014')
      expect(pack.followUpDay5).not.toContain('\u2014')
      if (seg === 'fractional-cto') {
        expect(pack.emailTouch1).toContain('/fractional-ai-cto')
      }
    }

    const rootOg = OpenGraphImage()
    expect(rootOg.headers.get('content-type')).toContain('image/png')

    const postOg = await BlogPostOpenGraphImage({
      params: Promise.resolve({ slug: 'which-ai-to-use-right-now' }),
    })
    expect(postOg.headers.get('content-type')).toContain('image/png')
  })
})
