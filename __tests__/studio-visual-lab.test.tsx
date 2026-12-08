import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { dataUrlToUint8Array, packJpegPagesToPdf } from '@/lib/carousel-pdf'
import { drawInfographicOnCanvas, StudioVisualLab } from '@/components/site/studio-visual-lab'

describe('Zero-Dependency PDF Packer & Faceless Visual / Conceptual Video Lab', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('packs multiple JPEG byte buffers into a valid PDF-1.4 document with exact xref byte offsets', () => {
    expect(() => packJpegPagesToPdf([])).toThrow(/at least one page/i)

    const fakeJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0xff, 0xd9])
    const pdfBytes = packJpegPagesToPdf([
      { jpegBytes: fakeJpeg, widthPx: 1080, heightPx: 1350 },
      { jpegBytes: fakeJpeg, widthPx: 1080, heightPx: 1350 },
    ])
    const ascii = new TextDecoder('latin1').decode(pdfBytes)
    expect(ascii.startsWith('%PDF-1.4\n')).toBe(true)
    expect(ascii).toContain('/Count 2')
    expect(ascii).toContain('/Filter /DCTDecode')
    expect(ascii.trimEnd().endsWith('%%EOF')).toBe(true)

    const xrefIdx = ascii.indexOf('xref\n')
    expect(xrefIdx).toBeGreaterThan(0)
    const obj1Match = ascii.match(/(\d{10}) 00000 n /)
    expect(obj1Match).toBeTruthy()
    const recordedOffset = Number(obj1Match![1])
    expect(ascii.slice(recordedOffset, recordedOffset + 7)).toBe('1 0 obj')

    const b64 = `data:image/jpeg;base64,${Buffer.from(fakeJpeg).toString('base64')}`
    expect(Array.from(dataUrlToUint8Array(b64))).toEqual(Array.from(fakeJpeg))
  })

  it('renders Shareable Infographic, 6-Slide Carousel, and Faceless Conceptual Video modes and handles missing MediaRecorder gracefully', () => {
    render(
      <StudioVisualLab
        title="Gemini 4 Neon vs. OpenAI: Workflow Reroute"
        subtitle="Surprising schema adherence jump at 62% lower cost"
        metricLabel="Structured Tool-Call Pass Rate (%)"
        contenders={[
          { name: 'Gemini 4 Neon', score: 94, maxScore: 100, costNote: '$0.38 / 1k runs', highlight: true },
          { name: 'OpenAI GPT-5.5', score: 89, maxScore: 100, costNote: '$1.05 / 1k runs' },
        ]}
        beforeWorkflow="Single frontier model for planning + extraction"
        afterWorkflow="Frontier planner -> Neon extraction -> Deterministic verifier"
        impact="62% lower cost per 1,000 runs"
        takeaways={['Test 30 real rows', 'Swap extraction layer first', 'Keep human gate on sends']}
        slides={[
          { slideNumber: 1, totalSlides: 6, tag: '01 / SIGNAL', heading: 'Neon Jumped Ahead', body: '94% vs 89% on tool schemas.', highlight: '-62% cost' },
          { slideNumber: 2, totalSlides: 6, tag: '02 / SURPRISE', heading: 'Where It Surprised Me', body: 'Zero JSON retries over 200 runs.', highlight: '0 retries' },
          { slideNumber: 3, totalSlides: 6, tag: '03 / BEFORE', heading: 'My Previous Stack', body: 'Everything hit one frontier endpoint.', highlight: '$1.05/1k' },
          { slideNumber: 4, totalSlides: 6, tag: '04 / REROUTE', heading: 'How I Changed My Workflow', body: 'Moved extraction to Neon.', highlight: '$0.38/1k' },
          { slideNumber: 5, totalSlides: 6, tag: '05 / GUARDRAIL', heading: 'Verification Stayed Strict', body: 'Zod schema + human sign-off.', highlight: '100% typed' },
          { slideNumber: 6, totalSlides: 6, tag: '06 / YOUR MOVE', heading: 'How To Use This Monday', body: 'Benchmark 30 rows and swap Layer 2.', highlight: 'agenticarchitect.ai' },
        ]}
        storyboard={[
          { scene: 1, window: '0:00-0:04', headline: 'Look where Neon landed vs OpenAI', visualMotion: 'Animated benchmark bars', captionOverlay: '94% vs 89% schema pass rate' },
          { scene: 2, window: '0:04-0:08', headline: 'The surprising delta: 62% lower cost', visualMotion: 'Cost counter drop', captionOverlay: '$1.05 -> $0.38 per 1k runs' },
          { scene: 3, window: '0:08-0:12', headline: 'How I rerouted my workflow', visualMotion: 'Node graph transition', captionOverlay: 'Planner -> Neon -> Verifier' },
          { scene: 4, window: '0:12-0:16', headline: 'How this works for your stack', visualMotion: '3-rule summary card', captionOverlay: 'agenticarchitect.ai' },
        ]}
      />,
    )

    expect(screen.getByText(/Shareable Infographic/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /Conceptual Motion Video/i }))
    const exportVideoBtn = screen.getByRole('button', { name: /Export Conceptual Video/i })
    fireEvent.click(exportVideoBtn)
    expect(screen.getByText(/browser supports MediaRecorder|Chrome or Edge/i)).toBeTruthy()
  })

  it('keeps all drawn infographic text and bars strictly inside bounds on both 4:5 (1200x1500) and 16:9 (1600x900) canvases and sanitizes dirty strings', () => {
    for (const [w, h] of [
      [1200, 1500],
      [1600, 900],
    ] as const) {
      const textDraws: Array<{ text: string; x: number; y: number }> = []
      const rectDraws: Array<{ x: number; y: number; rw: number; rh: number }> = []
      const mockCtx = {
        fillStyle: '',
        strokeStyle: '',
        lineWidth: 1,
        font: '',
        globalAlpha: 1,
        fillRect: (x: number, y: number, rw: number, rh: number) => {
          rectDraws.push({ x, y, rw, rh })
        },
        strokeRect: () => {},
        beginPath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        stroke: () => {},
        measureText: (str: string) => ({ width: str.length * 11 }),
        fillText: (text: string, x: number, y: number) => {
          textDraws.push({ text, x, y })
        },
      } as unknown as CanvasRenderingContext2D

      drawInfographicOnCanvas(mockCtx, w, h, 'paper', {
        title: 'Gemini 4 Neon vs. OpenAI GPT-5.5: The Surprising Tool-Use Jump — CU Boulder Game-Changer',
        subtitle: 'Unlock faster schema routing -- Spot on across 1,000 production runs',
        metricLabel: 'Multi-Step Tool & Schema Pass Rate (%)',
        contenders: [
          {
            name: '1 Workspace + Pay-Per-Token Routing',
            score: 96,
            maxScore: 100,
            costNote: '$0.38 / 1k runs',
            highlight: true,
          },
          {
            name: '6 Overlapping Pro/Max Subscriptions',
            score: 91,
            maxScore: 100,
            costNote: '$220-$340 / mo',
          },
        ],
        beforeWorkflow: 'Every planning and structured extraction step hit one expensive frontier endpoint.',
        afterWorkflow: 'Frontier planner stays on ambiguous architecture; extraction moved to Neon.',
        impact: '64% lower API spend per 1,000 completed extractions with zero schema drops',
        takeaways: [
          'Pull 30 real production inputs from your highest-volume extraction step.',
          'Run Neon side-by-side against your current default behind a strict JSON check.',
          'Swap the middle workhorse step first while keeping human sign-off on sends.',
        ],
      })

      const footerDraw = textDraws.find(d => d.text.includes('Agentic Architect'))
      expect(footerDraw, `missing footer on ${w}x${h}`).toBeTruthy()
      const nonFooter = textDraws.filter(
        d => !d.text.includes('Agentic Architect') && !d.text.includes('agenticarchitect.ai'),
      )
      for (const d of nonFooter) {
        expect(d.y, `"${d.text}" overflowed footer on ${w}x${h} (y=${d.y}, footer=${footerDraw!.y})`).toBeLessThan(
          footerDraw!.y - 24,
        )
        expect(d.x + d.text.length * 9, `"${d.text}" overflowed right edge on ${w}x${h}`).toBeLessThanOrEqual(w)
        expect(d.text).not.toContain('\u2014')
        expect(d.text.toLowerCase()).not.toContain('cu boulder')
        expect(d.text.toLowerCase()).not.toContain('unlock')
      }
      for (const r of rectDraws.slice(1)) {
        expect(r.x + r.rw).toBeLessThanOrEqual(w)
        expect(r.y + r.rh).toBeLessThanOrEqual(h)
      }
    }
  })

  it('catches Safari MediaRecorder unsupported-codec errors gracefully without crashing', () => {
    const origMediaRecorder = globalThis.MediaRecorder
    const origCapture = (HTMLCanvasElement.prototype as unknown as { captureStream?: unknown }).captureStream
    ;(HTMLCanvasElement.prototype as unknown as { captureStream: () => object }).captureStream = () => ({
      getTracks: () => [{ stop: vi.fn() }],
    })
    ;(globalThis as unknown as { MediaRecorder: unknown }).MediaRecorder = Object.assign(
      function UnsupportedSafariRecorder() {
        throw new DOMException('MimeType is not supported', 'NotSupportedError')
      },
      { isTypeSupported: () => false },
    )

    try {
      render(
        <StudioVisualLab
          title="Safari Codec Check"
          subtitle="Sub"
          metricLabel="Pass (%)"
          contenders={[
            { name: 'Neon', score: 94, maxScore: 100, costNote: '$0.38', highlight: true },
            { name: 'OpenAI', score: 89, maxScore: 100, costNote: '$1.05' },
          ]}
          beforeWorkflow="Before"
          afterWorkflow="After"
          impact="Impact"
          takeaways={['One', 'Two', 'Three']}
          slides={[
            { slideNumber: 1, totalSlides: 1, tag: '01', heading: 'H', body: 'B', highlight: 'Hi' },
          ]}
          storyboard={[
            { scene: 1, window: '0:00-0:04', headline: 'H', visualMotion: 'M', captionOverlay: 'C' },
          ]}
        />,
      )
      fireEvent.click(screen.getByRole('button', { name: /Conceptual Motion Video/i }))
      fireEvent.click(screen.getByRole('button', { name: /Export Conceptual Video/i }))
      expect(screen.getByText(/does not support canvas video recording|Chrome or Edge/i)).toBeTruthy()
    } finally {
      ;(globalThis as unknown as { MediaRecorder: unknown }).MediaRecorder = origMediaRecorder
      ;(HTMLCanvasElement.prototype as unknown as { captureStream?: unknown }).captureStream = origCapture
    }
  })
})
