'use client'

import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { dataUrlToUint8Array, packJpegPagesToPdf } from '@/lib/carousel-pdf'
import type { BenchmarkContender, CarouselSlide, VideoScene } from '@/lib/studio-repurposer'

type VisualMode = 'infographic' | 'carousel' | 'video'
type StudioTheme = 'paper' | 'ink'

type StudioVisualLabProps = {
  title: string
  subtitle: string
  metricLabel: string
  contenders: BenchmarkContender[]
  beforeWorkflow: string
  afterWorkflow: string
  impact: string
  takeaways: string[]
  slides: CarouselSlide[]
  storyboard: VideoScene[]
}

function safeGet2dContext(canvas: HTMLCanvasElement | null): CanvasRenderingContext2D | null {
  if (!canvas) return null
  if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent || '')) {
    return null
  }
  try {
    return canvas.getContext('2d')
  } catch {
    return null
  }
}

function getPalette(theme: StudioTheme) {
  if (theme === 'ink') {
    return {
      bg: '#15181E',
      surface: '#1E232D',
      fg: '#F7F8FA',
      muted: '#A3ACBC',
      border: '#2E3646',
      accent: '#2FA37C',
      accentSoft: 'rgba(47, 163, 124, 0.16)',
    }
  }
  return {
    bg: '#F7F8FA',
    surface: '#FFFFFF',
    fg: '#15181E',
    muted: '#5D6472',
    border: '#DCE0E6',
    accent: '#1E6B52',
    accentSoft: 'rgba(30, 107, 82, 0.10)',
  }
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4,
): string[] {
  const paragraphs = String(text || '').split('\n')
  const lines: string[] = []
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean)
    let current = ''
    for (const w of words) {
      const candidate = current ? `${current} ${w}` : w
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate
      } else {
        if (current) lines.push(current)
        current = w
        if (lines.length >= maxLines) return lines.slice(0, maxLines)
      }
    }
    if (current) lines.push(current)
    if (lines.length >= maxLines) return lines.slice(0, maxLines)
  }
  return lines.slice(0, maxLines)
}

function drawInfographicOnCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: StudioTheme,
  data: {
    title: string
    subtitle: string
    metricLabel: string
    contenders: BenchmarkContender[]
    beforeWorkflow: string
    afterWorkflow: string
    impact: string
    takeaways: string[]
  },
) {
  const p = getPalette(theme)
  const pad = Math.round(w * 0.055)
  const innerW = w - pad * 2

  ctx.fillStyle = p.bg
  ctx.fillRect(0, 0, w, h)

  // Architectural 1px outer studio frame
  ctx.strokeStyle = p.border
  ctx.lineWidth = 2
  ctx.strokeRect(pad * 0.65, pad * 0.65, w - pad * 1.3, h - pad * 1.3)

  let y = pad * 1.25

  // Eyebrow badge
  ctx.fillStyle = p.accent
  ctx.font = `600 ${Math.round(w * 0.019)}px monospace`
  ctx.fillText('FIELD BENCHMARK & WORKFLOW REROUTE', pad, y)

  // Title
  y += Math.round(h * 0.048)
  ctx.fillStyle = p.fg
  ctx.font = `700 ${Math.round(w * 0.038)}px sans-serif`
  const titleLines = wrapCanvasLines(ctx, data.title, innerW, 3)
  for (const line of titleLines) {
    ctx.fillText(line, pad, y)
    y += Math.round(w * 0.046)
  }

  // Subtitle
  ctx.fillStyle = p.muted
  ctx.font = `400 ${Math.round(w * 0.022)}px sans-serif`
  const subLines = wrapCanvasLines(ctx, data.subtitle, innerW, 2)
  for (const line of subLines) {
    ctx.fillText(line, pad, y)
    y += Math.round(w * 0.03)
  }

  // Benchmark Box
  y += Math.round(h * 0.018)
  const chartH = Math.round(h * 0.28)
  ctx.fillStyle = p.surface
  ctx.fillRect(pad, y, innerW, chartH)
  ctx.strokeStyle = p.border
  ctx.strokeRect(pad, y, innerW, chartH)

  ctx.fillStyle = p.muted
  ctx.font = `600 ${Math.round(w * 0.018)}px monospace`
  ctx.fillText(data.metricLabel.toUpperCase(), pad + 28, y + 38)

  const rows = data.contenders.slice(0, 4)
  const rowGap = Math.floor((chartH - 64) / Math.max(1, rows.length))
  rows.forEach((item, idx) => {
    const ry = y + 66 + idx * rowGap
    const ratio = Math.max(0.08, Math.min(1, item.score / Math.max(1, item.maxScore)))
    const barMaxW = Math.round(innerW * 0.52)
    const barW = Math.round(barMaxW * ratio)

    ctx.fillStyle = p.fg
    ctx.font = `600 ${Math.round(w * 0.021)}px sans-serif`
    ctx.fillText(item.name, pad + 28, ry + 20)

    ctx.fillStyle = item.highlight ? p.accent : p.muted
    ctx.fillRect(pad + Math.round(innerW * 0.34), ry + 2, barW, 24)

    ctx.fillStyle = p.fg
    ctx.font = `600 ${Math.round(w * 0.018)}px monospace`
    ctx.fillText(
      `${item.score}/${item.maxScore} · ${item.costNote}`,
      pad + Math.round(innerW * 0.34) + barW + 14,
      ry + 20,
    )
  })

  // Before -> After Reroute Strip
  y += chartH + Math.round(h * 0.025)
  const boxH = Math.round(h * 0.19)
  const halfW = Math.floor((innerW - 24) / 2)

  // Before card
  ctx.fillStyle = p.surface
  ctx.fillRect(pad, y, halfW, boxH)
  ctx.strokeStyle = p.border
  ctx.strokeRect(pad, y, halfW, boxH)
  ctx.fillStyle = p.muted
  ctx.font = `600 ${Math.round(w * 0.017)}px monospace`
  ctx.fillText('PREVIOUS WORKFLOW', pad + 24, y + 34)
  ctx.fillStyle = p.fg
  ctx.font = `400 ${Math.round(w * 0.02)}px sans-serif`
  wrapCanvasLines(ctx, data.beforeWorkflow, halfW - 48, 4).forEach((l, idx) => {
    ctx.fillText(l, pad + 24, y + 68 + idx * Math.round(w * 0.027))
  })

  // After card
  const rightX = pad + halfW + 24
  ctx.fillStyle = p.accentSoft
  ctx.fillRect(rightX, y, halfW, boxH)
  ctx.strokeStyle = p.accent
  ctx.strokeRect(rightX, y, halfW, boxH)
  ctx.fillStyle = p.accent
  ctx.font = `600 ${Math.round(w * 0.017)}px monospace`
  ctx.fillText('HOW I REROUTED IT', rightX + 24, y + 34)
  ctx.fillStyle = p.fg
  ctx.font = `500 ${Math.round(w * 0.02)}px sans-serif`
  wrapCanvasLines(ctx, data.afterWorkflow, halfW - 48, 4).forEach((l, idx) => {
    ctx.fillText(l, rightX + 24, y + 68 + idx * Math.round(w * 0.027))
  })

  // 3 Takeaways For Your Stack
  y += boxH + Math.round(h * 0.03)
  ctx.fillStyle = p.accent
  ctx.font = `600 ${Math.round(w * 0.018)}px monospace`
  ctx.fillText(`HOW THIS WORKS FOR YOUR STACK (${data.impact})`, pad, y)

  y += Math.round(h * 0.03)
  ctx.fillStyle = p.fg
  ctx.font = `400 ${Math.round(w * 0.021)}px sans-serif`
  data.takeaways.slice(0, 3).forEach((rule, idx) => {
    const wrapped = wrapCanvasLines(ctx, `${idx + 1}. ${rule}`, innerW, 2)
    wrapped.forEach(line => {
      ctx.fillText(line, pad, y)
      y += Math.round(w * 0.028)
    })
    y += 6
  })

  // Footer hairline
  const footY = h - Math.round(pad * 0.95)
  ctx.strokeStyle = p.border
  ctx.beginPath()
  ctx.moveTo(pad, footY - 26)
  ctx.lineTo(w - pad, footY - 26)
  ctx.stroke()

  ctx.fillStyle = p.fg
  ctx.font = `600 ${Math.round(w * 0.019)}px sans-serif`
  ctx.fillText('Sophia Stein · AI Architect', pad, footY)
  ctx.fillStyle = p.accent
  ctx.font = `600 ${Math.round(w * 0.019)}px monospace`
  ctx.fillText('agenticarchitect.ai', w - pad - Math.round(w * 0.23), footY)
}

function drawCarouselSlideOnCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: StudioTheme,
  slide: CarouselSlide,
) {
  const p = getPalette(theme)
  const pad = 84
  const innerW = w - pad * 2

  ctx.fillStyle = p.bg
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = p.border
  ctx.lineWidth = 2
  ctx.strokeRect(48, 48, w - 96, h - 96)

  // Top tag + slide counter
  ctx.fillStyle = p.accent
  ctx.font = '600 24px monospace'
  ctx.fillText(slide.tag, pad, 130)

  ctx.fillStyle = p.muted
  ctx.fillText(`0${slide.slideNumber} / 0${slide.totalSlides}`, w - pad - 110, 130)

  // Heading
  let y = 260
  ctx.fillStyle = p.fg
  ctx.font = '700 58px sans-serif'
  wrapCanvasLines(ctx, slide.heading, innerW, 4).forEach(line => {
    ctx.fillText(line, pad, y)
    y += 72
  })

  // Highlight Pill
  y += 28
  ctx.fillStyle = p.accentSoft
  ctx.fillRect(pad, y, innerW, 92)
  ctx.strokeStyle = p.accent
  ctx.strokeRect(pad, y, innerW, 92)
  ctx.fillStyle = p.accent
  ctx.font = '600 30px monospace'
  ctx.fillText(slide.highlight, pad + 28, y + 56)

  // Body
  y += 165
  ctx.fillStyle = p.fg
  ctx.font = '400 34px sans-serif'
  wrapCanvasLines(ctx, slide.body, innerW, 7).forEach(line => {
    ctx.fillText(line, pad, y)
    y += 50
  })

  // Footer
  ctx.strokeStyle = p.border
  ctx.beginPath()
  ctx.moveTo(pad, h - 135)
  ctx.lineTo(w - pad, h - 135)
  ctx.stroke()

  ctx.fillStyle = p.fg
  ctx.font = '600 24px sans-serif'
  ctx.fillText('Sophia Stein · AI Architect', pad, h - 90)
  ctx.fillStyle = p.accent
  ctx.font = '600 24px monospace'
  ctx.fillText('Swipe ->', w - pad - 120, h - 90)
}

function drawConceptualVideoFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: StudioTheme,
  progressSec: number,
  props: {
    title: string
    metricLabel: string
    contenders: BenchmarkContender[]
    beforeWorkflow: string
    afterWorkflow: string
    impact: string
    takeaways: string[]
    storyboard: VideoScene[]
  },
) {
  const p = getPalette(theme)
  const pad = Math.round(w * 0.075)
  const innerW = w - pad * 2
  const sceneIdx = Math.min(3, Math.floor(progressSec / 4))
  const localT = Math.min(1, (progressSec - sceneIdx * 4) / 1.2)
  const eased = 1 - Math.pow(1 - localT, 3)

  ctx.fillStyle = p.bg
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = p.border
  ctx.lineWidth = 2
  ctx.strokeRect(36, 36, w - 72, h - 72)

  // Top timeline progress bar
  ctx.fillStyle = p.border
  ctx.fillRect(pad, 78, innerW, 6)
  ctx.fillStyle = p.accent
  ctx.fillRect(pad, 78, Math.round(innerW * Math.min(1, progressSec / 16)), 6)

  const activeScene = props.storyboard[sceneIdx] || {
    scene: sceneIdx + 1,
    window: '0:00-0:04',
    headline: props.title,
    visualMotion: '',
    captionOverlay: props.impact,
  }

  ctx.fillStyle = p.accent
  ctx.font = `600 ${Math.round(w * 0.022)}px monospace`
  ctx.fillText(`SCENE 0${sceneIdx + 1} / 04 · ${activeScene.window}`, pad, 132)

  let y = 210
  ctx.fillStyle = p.fg
  ctx.font = `700 ${Math.round(w * 0.048)}px sans-serif`
  wrapCanvasLines(ctx, activeScene.headline, innerW, 3).forEach(line => {
    ctx.fillText(line, pad, y)
    y += Math.round(w * 0.06)
  })

  y += 30

  if (sceneIdx === 0 || sceneIdx === 1) {
    // Animated Benchmark Race Bars
    ctx.fillStyle = p.muted
    ctx.font = `600 ${Math.round(w * 0.021)}px monospace`
    ctx.fillText(props.metricLabel.toUpperCase(), pad, y)
    y += 44

    props.contenders.slice(0, 3).forEach(item => {
      const ratio = (item.score / Math.max(1, item.maxScore)) * (sceneIdx === 0 ? eased : 1)
      const barW = Math.max(24, Math.round(innerW * 0.72 * ratio))

      ctx.fillStyle = p.fg
      ctx.font = `600 ${Math.round(w * 0.028)}px sans-serif`
      ctx.fillText(`${item.name} (${item.costNote})`, pad, y)
      y += 18

      ctx.fillStyle = item.highlight ? p.accent : p.border
      ctx.fillRect(pad, y, barW, 42)
      ctx.fillStyle = p.fg
      ctx.font = `700 ${Math.round(w * 0.026)}px monospace`
      ctx.fillText(`${Math.round(item.score * (sceneIdx === 0 ? eased : 1))}%`, pad + barW + 16, y + 30)
      y += 88
    })

    if (sceneIdx === 1) {
      ctx.fillStyle = p.accentSoft
      ctx.fillRect(pad, y, innerW, 130)
      ctx.strokeStyle = p.accent
      ctx.strokeRect(pad, y, innerW, 130)
      ctx.fillStyle = p.fg
      ctx.font = `500 ${Math.round(w * 0.027)}px sans-serif`
      wrapCanvasLines(ctx, activeScene.captionOverlay, innerW - 48, 3).forEach((l, i) => {
        ctx.fillText(l, pad + 24, y + 48 + i * 38)
      })
    }
  } else if (sceneIdx === 2) {
    // Animated Workflow Reroute Nodes
    ctx.fillStyle = p.surface
    ctx.fillRect(pad, y, innerW, 170)
    ctx.strokeStyle = p.border
    ctx.strokeRect(pad, y, innerW, 170)
    ctx.fillStyle = p.muted
    ctx.font = `600 ${Math.round(w * 0.02)}px monospace`
    ctx.fillText('OLD SETUP (PHASED OUT)', pad + 24, y + 38)
    ctx.font = `400 ${Math.round(w * 0.026)}px sans-serif`
    wrapCanvasLines(ctx, props.beforeWorkflow, innerW - 48, 3).forEach((l, i) => {
      ctx.fillText(l, pad + 24, y + 78 + i * 34)
    })

    y += 210
    ctx.globalAlpha = Math.max(0.25, eased)
    ctx.fillStyle = p.accentSoft
    ctx.fillRect(pad, y, innerW, 210)
    ctx.strokeStyle = p.accent
    ctx.lineWidth = 3
    ctx.strokeRect(pad, y, innerW, 210)
    ctx.lineWidth = 2
    ctx.fillStyle = p.accent
    ctx.font = `700 ${Math.round(w * 0.022)}px monospace`
    ctx.fillText('REROUTED PRODUCTION STACK', pad + 24, y + 42)
    ctx.fillStyle = p.fg
    ctx.font = `600 ${Math.round(w * 0.027)}px sans-serif`
    wrapCanvasLines(ctx, props.afterWorkflow, innerW - 48, 3).forEach((l, i) => {
      ctx.fillText(l, pad + 24, y + 86 + i * 38)
    })
    ctx.globalAlpha = 1
  } else {
    // Scene 4: 3 Actionable Rules For Your Stack
    props.takeaways.slice(0, 3).forEach((rule, idx) => {
      ctx.fillStyle = p.surface
      ctx.fillRect(pad, y, innerW, 118)
      ctx.strokeStyle = idx === 0 ? p.accent : p.border
      ctx.strokeRect(pad, y, innerW, 118)
      ctx.fillStyle = p.fg
      ctx.font = `500 ${Math.round(w * 0.026)}px sans-serif`
      wrapCanvasLines(ctx, `0${idx + 1}. ${rule}`, innerW - 48, 2).forEach((l, li) => {
        ctx.fillText(l, pad + 24, y + 48 + li * 36)
      })
      y += 140
    })
  }

  // Bottom Sign-off
  ctx.fillStyle = p.fg
  ctx.font = `600 ${Math.round(w * 0.024)}px sans-serif`
  ctx.fillText('Sophia Stein · AI Architect', pad, h - 78)
  ctx.fillStyle = p.accent
  ctx.font = `600 ${Math.round(w * 0.024)}px monospace`
  ctx.fillText('agenticarchitect.ai', w - pad - Math.round(w * 0.28), h - 78)
}

export function StudioVisualLab({
  title,
  subtitle,
  metricLabel,
  contenders,
  beforeWorkflow,
  afterWorkflow,
  impact,
  takeaways,
  slides,
  storyboard,
}: StudioVisualLabProps) {
  const [mode, setMode] = useState<VisualMode>('infographic')
  const [theme, setTheme] = useState<StudioTheme>('paper')
  const [activeSlideIdx, setActiveSlideIdx] = useState(0)
  const [editableSlides, setEditableSlides] = useState<CarouselSlide[]>(slides)
  const [videoAspect, setVideoAspect] = useState<'4:5' | '9:16'>('4:5')
  const [playingVideo, setPlayingVideo] = useState(false)
  const [videoSec, setVideoSec] = useState(0.9)
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    setEditableSlides(slides)
    setActiveSlideIdx(0)
  }, [slides])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = safeGet2dContext(canvas)
    if (!canvas || !ctx) return

    if (mode === 'infographic') {
      canvas.width = 1200
      canvas.height = 1500
      drawInfographicOnCanvas(ctx, 1200, 1500, theme, {
        title,
        subtitle,
        metricLabel,
        contenders,
        beforeWorkflow,
        afterWorkflow,
        impact,
        takeaways,
      })
    } else if (mode === 'carousel') {
      canvas.width = 1080
      canvas.height = 1350
      const slide = editableSlides[activeSlideIdx] || editableSlides[0]
      if (slide) drawCarouselSlideOnCanvas(ctx, 1080, 1350, theme, slide)
    } else {
      canvas.width = 1080
      canvas.height = videoAspect === '9:16' ? 1920 : 1350
      drawConceptualVideoFrame(ctx, canvas.width, canvas.height, theme, videoSec, {
        title,
        metricLabel,
        contenders,
        beforeWorkflow,
        afterWorkflow,
        impact,
        takeaways,
        storyboard,
      })
    }
  }, [
    mode,
    theme,
    title,
    subtitle,
    metricLabel,
    contenders,
    beforeWorkflow,
    afterWorkflow,
    impact,
    takeaways,
    editableSlides,
    activeSlideIdx,
    videoAspect,
    videoSec,
    storyboard,
  ])

  useEffect(() => {
    if (!playingVideo || mode !== 'video') return
    let raf = 0
    const start = performance.now() - videoSec * 1000
    const tick = (now: number) => {
      const elapsed = ((now - start) / 1000) % 16
      setVideoSec(elapsed)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playingVideo, mode])

  function triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 2500)
  }

  function handleDownloadInfographic(aspect: '4:5' | '16:9') {
    const offscreen = document.createElement('canvas')
    offscreen.width = aspect === '4:5' ? 1200 : 1600
    offscreen.height = aspect === '4:5' ? 1500 : 900
    const ctx = safeGet2dContext(offscreen)
    if (!ctx) {
      setStatusNotice('Canvas export requires an interactive browser window.')
      return
    }
    drawInfographicOnCanvas(ctx, offscreen.width, offscreen.height, theme, {
      title,
      subtitle,
      metricLabel,
      contenders,
      beforeWorkflow,
      afterWorkflow,
      impact,
      takeaways,
    })
    offscreen.toBlob(blob => {
      if (blob) {
        triggerDownload(blob, `infographic-${aspect.replace(':', 'x')}.png`)
        setStatusNotice(`Downloaded high-resolution ${aspect} PNG infographic.`)
      }
    }, 'image/png')
  }

  function handleDownloadCarouselPdf() {
    const offscreen = document.createElement('canvas')
    offscreen.width = 1080
    offscreen.height = 1350
    const ctx = safeGet2dContext(offscreen)
    if (!ctx) {
      setStatusNotice('PDF export requires an interactive browser window.')
      return
    }
    const pages = editableSlides.map(slide => {
      drawCarouselSlideOnCanvas(ctx!, 1080, 1350, theme, slide)
      const dataUrl = offscreen.toDataURL('image/jpeg', 0.92)
      return {
        jpegBytes: dataUrlToUint8Array(dataUrl),
        widthPx: 1080,
        heightPx: 1350,
        pageWidthPt: 540,
        pageHeightPt: 675,
      }
    })
    const pdfBytes = packJpegPagesToPdf(pages)
    triggerDownload(
      new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }),
      'linkedin-6-slide-carousel.pdf',
    )
    setStatusNotice('Downloaded 6-slide LinkedIn PDF carousel (upload via Add a document on LinkedIn).')
  }

  function handleExportConceptualVideo() {
    const canvas = canvasRef.current
    const canCapture =
      Boolean(canvas) &&
      typeof (canvas as HTMLCanvasElement & { captureStream?: unknown }).captureStream === 'function' &&
      typeof MediaRecorder !== 'undefined'

    if (!canCapture || !canvas) {
      setStatusNotice(
        'Open Studio in Chrome or Edge where your browser supports MediaRecorder to record the 16s .webm conceptual video.',
      )
      return
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    setStatusNotice('Recording 16-second faceless conceptual motion video (30 fps)...')
    const stream = canvas.captureStream(30)
    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm'
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 5_000_000 })
    const chunks: BlobPart[] = []

    recorder.ondataavailable = e => {
      if (e.data && e.data.size > 0) chunks.push(e.data)
    }
    recorder.onstop = () => {
      const videoBlob = new Blob(chunks, { type: 'video/webm' })
      triggerDownload(videoBlob, `conceptual-reroute-${videoAspect.replace(':', 'x')}.webm`)
      setStatusNotice('Exported 16s faceless conceptual motion video (.webm).')
    }

    recorder.start()
    const startMs = performance.now()
    const renderLoop = (now: number) => {
      const sec = (now - startMs) / 1000
      if (sec >= 16) {
        recorder.stop()
        return
      }
      setVideoSec(sec)
      drawConceptualVideoFrame(ctx, canvas.width, canvas.height, theme, sec, {
        title,
        metricLabel,
        contenders,
        beforeWorkflow,
        afterWorkflow,
        impact,
        takeaways,
        storyboard,
      })
      requestAnimationFrame(renderLoop)
    }
    requestAnimationFrame(renderLoop)
  }

  function updateSlideField(idx: number, field: keyof CarouselSlide, val: string) {
    setEditableSlides(prev => prev.map((s, i) => (i === idx ? { ...s, [field]: val } : s)))
  }

  return (
    <div className="space-y-6">
      {/* Mode & Palette Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['infographic', '1. Shareable Infographic (.PNG)'],
              ['carousel', '2. 6-Slide LinkedIn Carousel (.PDF)'],
              ['video', '3. Conceptual Motion Video (.WebM)'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setPlayingVideo(false)
                setMode(key)
              }}
              className={`rounded-md px-3.5 py-2 text-xs font-medium border cursor-pointer ${
                mode === key
                  ? 'bg-fg text-bg border-fg'
                  : 'bg-white text-muted border-border hover:text-fg'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted">Palette:</span>
          {(
            [
              ['paper', 'Swiss Paper (#F7F8FA)'],
              ['ink', 'Studio Ink (#15181E)'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTheme(key)}
              className={`rounded px-2.5 py-1 text-xs font-mono border cursor-pointer ${
                theme === key
                  ? 'border-accent text-accent font-semibold bg-surface'
                  : 'border-border text-muted bg-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {statusNotice && (
        <p className="rounded-lg border border-border bg-surface px-4 py-2.5 font-mono text-xs text-fg">
          {statusNotice}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Canvas Preview */}
        <Card className="lg:col-span-7 p-5 bg-surface space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="online">
              {mode === 'infographic'
                ? 'Slack & Feed Benchmark Card'
                : mode === 'carousel'
                  ? `Swipeable PDF Slide ${activeSlideIdx + 1} of ${editableSlides.length}`
                  : `Faceless Kinetic Storyboard (${videoAspect})`}
            </Badge>
            {mode === 'infographic' && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadInfographic('4:5')}
                  className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                >
                  Download 4:5 Poster (.png)
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadInfographic('16:9')}
                  className="rounded-md border border-border bg-white px-3 py-1.5 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
                >
                  Download 16:9 Card (.png)
                </button>
              </div>
            )}
            {mode === 'carousel' && (
              <button
                type="button"
                onClick={handleDownloadCarouselPdf}
                className="rounded-md bg-accent px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
              >
                Download 6-Slide LinkedIn Carousel (.pdf)
              </button>
            )}
            {mode === 'video' && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPlayingVideo(v => !v)}
                  className="rounded-md border border-border bg-white px-3 py-1.5 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
                >
                  {playingVideo ? 'Pause Preview' : 'Play 16s Motion Preview'}
                </button>
                <button
                  type="button"
                  onClick={handleExportConceptualVideo}
                  className="rounded-md bg-accent px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                >
                  Export Conceptual Video (.webm)
                </button>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-border bg-white p-3 flex justify-center">
            <canvas
              ref={canvasRef}
              aria-label="Swiss Studio visual asset preview"
              className="w-full max-w-[460px] h-auto rounded border border-border"
            />
          </div>
        </Card>

        {/* Right-Hand Inspector */}
        <Card className="lg:col-span-5 p-5 space-y-4">
          {mode === 'infographic' && (
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Why This Format Drives Word of Mouth
              </p>
              <p className="text-xs text-muted leading-relaxed">
                Designed around Tim Soulo&apos;s <em>Discoverable</em> framework: combines a real
                benchmark jump ({metricLabel}) with your concrete Before/After workflow reroute so
                peers screenshot it into internal team Slack channels.
              </p>
              <div className="space-y-2 border-t border-border pt-3">
                {contenders.map(c => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between text-xs rounded border border-border bg-surface px-3 py-2"
                  >
                    <span className={c.highlight ? 'font-bold text-accent' : 'font-medium text-fg'}>
                      {c.name}
                    </span>
                    <span className="font-mono text-muted">
                      {c.score}/{c.maxScore} · {c.costNote}
                    </span>
                  </div>
                ))}
              </div>
              <div className="rounded border border-border bg-surface p-3 space-y-1.5 text-xs">
                <p>
                  <strong className="text-fg">Before:</strong>{' '}
                  <span className="text-muted">{beforeWorkflow}</span>
                </p>
                <p>
                  <strong className="text-accent">Rerouted:</strong>{' '}
                  <span className="text-fg">{afterWorkflow}</span>
                </p>
              </div>
            </div>
          )}

          {mode === 'carousel' && editableSlides[activeSlideIdx] && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {editableSlides.map((s, idx) => (
                  <button
                    key={s.slideNumber}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`rounded px-2.5 py-1 font-mono text-xs border cursor-pointer ${
                      activeSlideIdx === idx
                        ? 'bg-fg text-bg border-fg'
                        : 'bg-surface text-muted border-border'
                    }`}
                  >
                    0{s.slideNumber}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs font-semibold text-fg block">Slide Tag</label>
                <input
                  type="text"
                  value={editableSlides[activeSlideIdx].tag}
                  onChange={e => updateSlideField(activeSlideIdx, 'tag', e.target.value)}
                  className="w-full rounded border border-border bg-white px-3 py-1.5 font-mono text-xs text-fg"
                />
                <label className="font-mono text-xs font-semibold text-fg block">Heading</label>
                <input
                  type="text"
                  value={editableSlides[activeSlideIdx].heading}
                  onChange={e => updateSlideField(activeSlideIdx, 'heading', e.target.value)}
                  className="w-full rounded border border-border bg-white px-3 py-1.5 text-xs text-fg"
                />
                <label className="font-mono text-xs font-semibold text-fg block">
                  Highlight Metric Pill
                </label>
                <input
                  type="text"
                  value={editableSlides[activeSlideIdx].highlight}
                  onChange={e => updateSlideField(activeSlideIdx, 'highlight', e.target.value)}
                  className="w-full rounded border border-border bg-white px-3 py-1.5 font-mono text-xs text-fg"
                />
                <label className="font-mono text-xs font-semibold text-fg block">Body Copy</label>
                <textarea
                  rows={4}
                  value={editableSlides[activeSlideIdx].body}
                  onChange={e => updateSlideField(activeSlideIdx, 'body', e.target.value)}
                  className="w-full rounded border border-border bg-white p-2.5 text-xs text-fg"
                />
              </div>
            </div>
          )}

          {mode === 'video' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Zero-Camera Kinetic Storyboard
                </p>
                <div className="flex gap-1.5">
                  {(['4:5', '9:16'] as const).map(ratio => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => setVideoAspect(ratio)}
                      className={`rounded px-2 py-0.5 font-mono text-xs border cursor-pointer ${
                        videoAspect === ratio
                          ? 'bg-fg text-bg border-fg'
                          : 'bg-white text-muted border-border'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {storyboard.map((scene, idx) => (
                  <button
                    key={scene.scene}
                    type="button"
                    onClick={() => {
                      setPlayingVideo(false)
                      setVideoSec(idx * 4 + 1.2)
                    }}
                    className="w-full text-left rounded-lg border border-border bg-surface p-3 hover:border-accent space-y-1 cursor-pointer"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-accent">
                      <span>Scene 0{scene.scene}</span>
                      <span>{scene.window}</span>
                    </div>
                    <p className="text-xs font-semibold text-fg">{scene.headline}</p>
                    <p className="text-[11px] text-muted">{scene.visualMotion}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
