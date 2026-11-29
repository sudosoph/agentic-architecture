import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { dataUrlToUint8Array, packJpegPagesToPdf } from '@/lib/carousel-pdf'
import { StudioVisualLab } from '@/components/site/studio-visual-lab'

describe('Zero-Dependency PDF Packer & Faceless Visual / Conceptual Video Lab', () => {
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
})
