'use client'

import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { dataUrlToUint8Array, packJpegPagesToPdf } from '@/lib/carousel-pdf'
import {
  sanitizeStudioCopy,
  type BenchmarkContender,
  type CarouselSlide,
  type VideoScene,
} from '@/lib/studio-repurposer'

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

function clampSingleLine(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  const clean = sanitizeStudioCopy(text)
  if (ctx.measureText(clean).width <= maxWidth) return clean
  let low = 0
  let high = clean.length
  while (low < high) {
    const mid = Math.ceil((low + high) / 2)
    const candidate = `${clean.slice(0, mid).trimEnd()}...`
    if (ctx.measureText(candidate).width <= maxWidth) {
      low = mid
    } else {
      high = mid - 1
    }
  }
  return `${clean.slice(0, Math.max(4, low)).trimEnd()}...`
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4,
): string[] {
  const clean = sanitizeStudioCopy(text)
  const paragraphs = clean.split('\n')
  const lines: string[] = []
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean)
    let current = ''
    for (const w of words) {
      const candidate = current ? `${current} ${w}` : w
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate
      } else {
        if (current) {
          lines.push(current)
          if (lines.length >= maxLines) return lines.slice(0, maxLines)
          current = clampSingleLine(ctx, w, maxWidth)
        } else {
          lines.push(clampSingleLine(ctx, w, maxWidth))
          if (lines.length >= maxLines) return lines.slice(0, maxLines)
          current = ''
        }
      }
    }
    if (current) lines.push(current)
    if (lines.length >= maxLines) return lines.slice(0, maxLines)
  }
  return lines.slice(0, maxLines)
}

export function drawInfographicOnCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: StudioTheme,
  rawData: {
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
  const isLandscape = w > h
  const pad = isLandscape ? 54 : 64
  const innerW = w - pad * 2
  const footY = h - (isLandscape ? 42 : 54)

  const title = sanitizeStudioCopy(rawData.title)
  const subtitle = sanitizeStudioCopy(rawData.subtitle)
  const metricLabel = sanitizeStudioCopy(rawData.metricLabel)
  const beforeWorkflow = sanitizeStudioCopy(rawData.beforeWorkflow)
  const afterWorkflow = sanitizeStudioCopy(rawData.afterWorkflow)
  const impact = sanitizeStudioCopy(rawData.impact)
  const takeaways = (rawData.takeaways || []).map(t => sanitizeStudioCopy(t))
  const contenders = (rawData.contenders || []).slice(0, 4).map(c => ({
    ...c,
    name: sanitizeStudioCopy(c.name),
    costNote: sanitizeStudioCopy(c.costNote),
  }))

  ctx.fillStyle = p.bg
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = p.border
  ctx.lineWidth = 2
  ctx.strokeRect(28, 28, w - 56, h - 56)

  if (isLandscape) {
    // 16:9 (1600 x 900) Two-Column Data Journalism Layout
    let y = 74
    ctx.fillStyle = p.accent
    ctx.font = '600 18px monospace'
    ctx.fillText('FIELD BENCHMARK & WORKFLOW REROUTE', pad, y)

    y += 38
    ctx.fillStyle = p.fg
    ctx.font = '700 34px sans-serif'
    wrapCanvasLines(ctx, title, innerW, 2).forEach(line => {
      ctx.fillText(line, pad, y)
      y += 40
    })

    ctx.fillStyle = p.muted
    ctx.font = '400 20px sans-serif'
    wrapCanvasLines(ctx, subtitle, innerW, 1).forEach(line => {
      ctx.fillText(line, pad, y + 4)
      y += 28
    })

    const gridTop = y + 18
    const gridH = footY - 40 - gridTop
    const colGap = 28
    const leftW = Math.floor((innerW - colGap) * 0.46)
    const rightW = innerW - colGap - leftW
    const rightX = pad + leftW + colGap

    // Left Column: Benchmark Comparison Box (labels above bars -> zero horizontal overflow)
    ctx.fillStyle = p.surface
    ctx.fillRect(pad, gridTop, leftW, gridH)
    ctx.strokeStyle = p.border
    ctx.strokeRect(pad, gridTop, leftW, gridH)

    ctx.fillStyle = p.muted
    ctx.font = '600 16px monospace'
    ctx.fillText(clampSingleLine(ctx, metricLabel.toUpperCase(), leftW - 44), pad + 22, gridTop + 34)

    const rowH = Math.floor((gridH - 58) / Math.max(1, contenders.length))
    contenders.forEach((item, idx) => {
      const ry = gridTop + 58 + idx * rowH
      const labelLine = `${item.name} · ${item.score}/${item.maxScore} (${item.costNote})`
      ctx.fillStyle = p.fg
      ctx.font = '600 17px sans-serif'
      ctx.fillText(clampSingleLine(ctx, labelLine, leftW - 44), pad + 22, ry + 16)

      const ratio = Math.max(0.08, Math.min(1, item.score / Math.max(1, item.maxScore)))
      const barW = Math.round((leftW - 44) * ratio)
      ctx.fillStyle = item.highlight ? p.accent : p.muted
      ctx.fillRect(pad + 22, ry + 26, barW, 20)
    })

    // Right Column Top: Before -> After Reroute Boxes
    const rerouteH = Math.floor(gridH * 0.46)
    const halfRight = Math.floor((rightW - 18) / 2)

    ctx.fillStyle = p.surface
    ctx.fillRect(rightX, gridTop, halfRight, rerouteH)
    ctx.strokeStyle = p.border
    ctx.strokeRect(rightX, gridTop, halfRight, rerouteH)
    ctx.fillStyle = p.muted
    ctx.font = '600 15px monospace'
    ctx.fillText('PREVIOUS STACK', rightX + 18, gridTop + 30)
    ctx.fillStyle = p.fg
    ctx.font = '400 17px sans-serif'
    wrapCanvasLines(ctx, beforeWorkflow, halfRight - 36, 4).forEach((l, i) => {
      ctx.fillText(l, rightX + 18, gridTop + 58 + i * 24)
    })

    const afterX = rightX + halfRight + 18
    ctx.fillStyle = p.accentSoft
    ctx.fillRect(afterX, gridTop, halfRight, rerouteH)
    ctx.strokeStyle = p.accent
    ctx.strokeRect(afterX, gridTop, halfRight, rerouteH)
    ctx.fillStyle = p.accent
    ctx.font = '600 15px monospace'
    ctx.fillText('REROUTED STACK', afterX + 18, gridTop + 30)
    ctx.fillStyle = p.fg
    ctx.font = '500 17px sans-serif'
    wrapCanvasLines(ctx, afterWorkflow, halfRight - 36, 4).forEach((l, i) => {
      ctx.fillText(l, afterX + 18, gridTop + 58 + i * 24)
    })

    // Right Column Bottom: 3 Takeaways
    let ty = gridTop + rerouteH + 28
    ctx.fillStyle = p.accent
    ctx.font = '600 16px monospace'
    ctx.fillText(
      clampSingleLine(ctx, `HOW IT WORKS FOR YOU (${impact})`, rightW),
      rightX,
      ty,
    )
    ty += 28
    ctx.fillStyle = p.fg
    ctx.font = '400 18px sans-serif'
    takeaways.slice(0, 3).forEach((rule, idx) => {
      wrapCanvasLines(ctx, `${idx + 1}. ${rule}`, rightW, 2).forEach(line => {
        if (ty < footY - 28) {
          ctx.fillText(line, rightX, ty)
          ty += 24
        }
      })
      ty += 4
    })
  } else {
    // 4:5 Portrait (1200 x 1500) Layout
    let y = 86
    ctx.fillStyle = p.accent
    ctx.font = '600 21px monospace'
    ctx.fillText('FIELD BENCHMARK & WORKFLOW REROUTE', pad, y)

    y += 48
    ctx.fillStyle = p.fg
    ctx.font = '700 42px sans-serif'
    wrapCanvasLines(ctx, title, innerW, 3).forEach(line => {
      ctx.fillText(line, pad, y)
      y += 50
    })

    ctx.fillStyle = p.muted
    ctx.font = '400 24px sans-serif'
    wrapCanvasLines(ctx, subtitle, innerW, 2).forEach(line => {
      ctx.fillText(line, pad, y + 4)
      y += 32
    })

    // Benchmark Chart Box (labels stacked cleanly above each bar)
    y += 22
    const chartH = 390
    ctx.fillStyle = p.surface
    ctx.fillRect(pad, y, innerW, chartH)
    ctx.strokeStyle = p.border
    ctx.strokeRect(pad, y, innerW, chartH)

    ctx.fillStyle = p.muted
    ctx.font = '600 19px monospace'
    ctx.fillText(clampSingleLine(ctx, metricLabel.toUpperCase(), innerW - 56), pad + 28, y + 38)

    const rowGap = Math.floor((chartH - 60) / Math.max(1, contenders.length))
    contenders.forEach((item, idx) => {
      const ry = y + 62 + idx * rowGap
      const header = `${item.name} · ${item.score}/${item.maxScore} (${item.costNote})`
      ctx.fillStyle = p.fg
      ctx.font = '600 21px sans-serif'
      ctx.fillText(clampSingleLine(ctx, header, innerW - 56), pad + 28, ry + 18)

      const ratio = Math.max(0.08, Math.min(1, item.score / Math.max(1, item.maxScore)))
      const barW = Math.round((innerW - 56) * ratio)
      ctx.fillStyle = item.highlight ? p.accent : p.muted
      ctx.fillRect(pad + 28, ry + 28, barW, 22)
    })

    // Before -> After Reroute Strip
    y += chartH + 28
    const boxH = 250
    const halfW = Math.floor((innerW - 24) / 2)

    ctx.fillStyle = p.surface
    ctx.fillRect(pad, y, halfW, boxH)
    ctx.strokeStyle = p.border
    ctx.strokeRect(pad, y, halfW, boxH)
    ctx.fillStyle = p.muted
    ctx.font = '600 18px monospace'
    ctx.fillText('PREVIOUS WORKFLOW', pad + 24, y + 36)
    ctx.fillStyle = p.fg
    ctx.font = '400 21px sans-serif'
    wrapCanvasLines(ctx, beforeWorkflow, halfW - 48, 5).forEach((l, idx) => {
      ctx.fillText(l, pad + 24, y + 72 + idx * 30)
    })

    const rightX = pad + halfW + 24
    ctx.fillStyle = p.accentSoft
    ctx.fillRect(rightX, y, halfW, boxH)
    ctx.strokeStyle = p.accent
    ctx.strokeRect(rightX, y, halfW, boxH)
    ctx.fillStyle = p.accent
    ctx.font = '600 18px monospace'
    ctx.fillText('HOW I REROUTED IT', rightX + 24, y + 36)
    ctx.fillStyle = p.fg
    ctx.font = '500 21px sans-serif'
    wrapCanvasLines(ctx, afterWorkflow, halfW - 48, 5).forEach((l, idx) => {
      ctx.fillText(l, rightX + 24, y + 72 + idx * 30)
    })

    // 3 Takeaways
    y += boxH + 38
    ctx.fillStyle = p.accent
    ctx.font = '600 19px monospace'
    ctx.fillText(
      clampSingleLine(ctx, `HOW THIS WORKS FOR YOUR STACK (${impact})`, innerW),
      pad,
      y,
    )

    y += 36
    ctx.fillStyle = p.fg
    ctx.font = '400 22px sans-serif'
    takeaways.slice(0, 3).forEach((rule, idx) => {
      wrapCanvasLines(ctx, `${idx + 1}. ${rule}`, innerW, 2).forEach(line => {
        if (y < footY - 30) {
          ctx.fillText(line, pad, y)
          y += 30
        }
      })
      y += 8
    })
  }

  // Footer hairline
  ctx.strokeStyle = p.border
  ctx.beginPath()
  ctx.moveTo(pad, footY - 24)
  ctx.lineTo(w - pad, footY - 24)
  ctx.stroke()

  ctx.fillStyle = p.fg
  ctx.font = '600 20px sans-serif'
  ctx.fillText('Agentic Architect · agenticarchitect.ai', pad, footY)
  ctx.fillStyle = p.accent
  ctx.font = '600 20px monospace'
  ctx.fillText('agenticarchitect.ai', w - pad - 245, footY)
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

  ctx.fillStyle = p.accent
  ctx.font = '600 24px monospace'
  ctx.fillText(clampSingleLine(ctx, slide.tag, innerW - 140), pad, 130)

  ctx.fillStyle = p.muted
  ctx.fillText(
    `${String(slide.slideNumber).padStart(2, '0')} / ${String(slide.totalSlides).padStart(2, '0')}`,
    w - pad - 110,
    130,
  )

  let y = 260
  ctx.fillStyle = p.fg
  ctx.font = '700 56px sans-serif'
  wrapCanvasLines(ctx, slide.heading, innerW, 4).forEach(line => {
    ctx.fillText(line, pad, y)
    y += 70
  })

  y += 28
  ctx.fillStyle = p.accentSoft
  ctx.fillRect(pad, y, innerW, 92)
  ctx.strokeStyle = p.accent
  ctx.strokeRect(pad, y, innerW, 92)
  ctx.fillStyle = p.accent
  ctx.font = '600 28px monospace'
  ctx.fillText(clampSingleLine(ctx, slide.highlight, innerW - 56), pad + 28, y + 56)

  y += 160
  ctx.fillStyle = p.fg
  ctx.font = '400 34px sans-serif'
  wrapCanvasLines(ctx, slide.body, innerW, 7).forEach(line => {
    ctx.fillText(line, pad, y)
    y += 50
  })

  ctx.strokeStyle = p.border
  ctx.beginPath()
  ctx.moveTo(pad, h - 135)
  ctx.lineTo(w - pad, h - 135)
  ctx.stroke()

  ctx.fillStyle = p.fg
  ctx.font = '600 24px sans-serif'
  ctx.fillText('Agentic Architect · agenticarchitect.ai', pad, h - 90)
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
  ctx.font = `700 ${Math.round(w * 0.046)}px sans-serif`
  wrapCanvasLines(ctx, activeScene.headline, innerW, 3).forEach(line => {
    ctx.fillText(line, pad, y)
    y += Math.round(w * 0.058)
  })

  y += 28

  if (sceneIdx === 0 || sceneIdx === 1) {
    ctx.fillStyle = p.muted
    ctx.font = `600 ${Math.round(w * 0.021)}px monospace`
    ctx.fillText(clampSingleLine(ctx, props.metricLabel.toUpperCase(), innerW), pad, y)
    y += 44

    props.contenders.slice(0, 3).forEach(item => {
      const ratio = (item.score / Math.max(1, item.maxScore)) * (sceneIdx === 0 ? eased : 1)
      const barW = Math.max(24, Math.round(innerW * 0.72 * ratio))

      ctx.fillStyle = p.fg
      ctx.font = `600 ${Math.round(w * 0.026)}px sans-serif`
      ctx.fillText(clampSingleLine(ctx, `${item.name} (${item.costNote})`, innerW), pad, y)
      y += 18

      ctx.fillStyle = item.highlight ? p.accent : p.border
      ctx.fillRect(pad, y, barW, 40)
      ctx.fillStyle = p.fg
      ctx.font = `700 ${Math.round(w * 0.025)}px monospace`
      const val = Math.round(item.score * (sceneIdx === 0 ? eased : 1))
      ctx.fillText(`${val}/${item.maxScore}`, pad + barW + 14, y + 29)
      y += 84
    })

    if (sceneIdx === 1) {
      ctx.fillStyle = p.accentSoft
      ctx.fillRect(pad, y, innerW, 130)
      ctx.strokeStyle = p.accent
      ctx.strokeRect(pad, y, innerW, 130)
      ctx.fillStyle = p.fg
      ctx.font = `500 ${Math.round(w * 0.026)}px sans-serif`
      wrapCanvasLines(ctx, activeScene.captionOverlay, innerW - 48, 3).forEach((l, i) => {
        ctx.fillText(l, pad + 24, y + 48 + i * 36)
      })
    }
  } else if (sceneIdx === 2) {
    ctx.fillStyle = p.surface
    ctx.fillRect(pad, y, innerW, 170)
    ctx.strokeStyle = p.border
    ctx.strokeRect(pad, y, innerW, 170)
    ctx.fillStyle = p.muted
    ctx.font = `600 ${Math.round(w * 0.02)}px monospace`
    ctx.fillText('OLD SETUP (PHASED OUT)', pad + 24, y + 38)
    ctx.font = `400 ${Math.round(w * 0.025)}px sans-serif`
    wrapCanvasLines(ctx, props.beforeWorkflow, innerW - 48, 3).forEach((l, i) => {
      ctx.fillText(l, pad + 24, y + 78 + i * 34)
    })

    y += 205
    ctx.globalAlpha = Math.max(0.25, eased)
    ctx.fillStyle = p.accentSoft
    ctx.fillRect(pad, y, innerW, 205)
    ctx.strokeStyle = p.accent
    ctx.lineWidth = 3
    ctx.strokeRect(pad, y, innerW, 205)
    ctx.lineWidth = 2
    ctx.fillStyle = p.accent
    ctx.font = `700 ${Math.round(w * 0.022)}px monospace`
    ctx.fillText('REROUTED PRODUCTION STACK', pad + 24, y + 42)
    ctx.fillStyle = p.fg
    ctx.font = `600 ${Math.round(w * 0.026)}px sans-serif`
    wrapCanvasLines(ctx, props.afterWorkflow, innerW - 48, 3).forEach((l, i) => {
      ctx.fillText(l, pad + 24, y + 84 + i * 36)
    })
    ctx.globalAlpha = 1
  } else {
    props.takeaways.slice(0, 3).forEach((rule, idx) => {
      ctx.fillStyle = p.surface
      ctx.fillRect(pad, y, innerW, 116)
      ctx.strokeStyle = idx === 0 ? p.accent : p.border
      ctx.strokeRect(pad, y, innerW, 116)
      ctx.fillStyle = p.fg
      ctx.font = `500 ${Math.round(w * 0.025)}px sans-serif`
      wrapCanvasLines(ctx, `0${idx + 1}. ${rule}`, innerW - 48, 2).forEach((l, li) => {
        ctx.fillText(l, pad + 24, y + 46 + li * 34)
      })
      y += 136
    })
  }

  ctx.fillStyle = p.fg
  ctx.font = `600 ${Math.round(w * 0.024)}px sans-serif`
  ctx.fillText('Agentic Architect · agenticarchitect.ai', pad, h - 78)
  ctx.fillStyle = p.accent
  ctx.font = `600 ${Math.round(w * 0.024)}px monospace`
  ctx.fillText('agenticarchitect.ai', w - pad - Math.round(w * 0.28), h - 78)
}

function pickSupportedVideoMime(): { mimeType: string; ext: 'webm' | 'mp4' } | null {
  if (typeof MediaRecorder === 'undefined') return null
  if (typeof MediaRecorder.isTypeSupported !== 'function') {
    return { mimeType: 'video/webm', ext: 'webm' }
  }
  const candidates: Array<{ mimeType: string; ext: 'webm' | 'mp4' }> = [
    { mimeType: 'video/webm;codecs=vp9', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp8', ext: 'webm' },
    { mimeType: 'video/webm', ext: 'webm' },
    { mimeType: 'video/mp4', ext: 'mp4' },
  ]
  return candidates.find(c => MediaRecorder.isTypeSupported(c.mimeType)) || null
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
  const [isRecording, setIsRecording] = useState(false)
  const [videoSec, setVideoSec] = useState(0.9)
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const recordingRafRef = useRef<number>(0)
  const activeRecorderRef = useRef<MediaRecorder | null>(null)
  const activeStreamRef = useRef<MediaStream | null>(null)

  const cleanTitle = sanitizeStudioCopy(title)
  const cleanSubtitle = sanitizeStudioCopy(subtitle)
  const cleanMetric = sanitizeStudioCopy(metricLabel)
  const cleanBefore = sanitizeStudioCopy(beforeWorkflow)
  const cleanAfter = sanitizeStudioCopy(afterWorkflow)
  const cleanImpact = sanitizeStudioCopy(impact)
  const cleanTakeaways = takeaways.map(t => sanitizeStudioCopy(t))

  function cleanupRecordingHandles() {
    if (recordingRafRef.current) {
      cancelAnimationFrame(recordingRafRef.current)
      recordingRafRef.current = 0
    }
    if (activeRecorderRef.current && activeRecorderRef.current.state !== 'inactive') {
      try {
        activeRecorderRef.current.stop()
      } catch {
        // ignore
      }
    }
    activeRecorderRef.current = null
    if (activeStreamRef.current) {
      activeStreamRef.current.getTracks().forEach(t => t.stop())
      activeStreamRef.current = null
    }
  }

  useEffect(() => {
    return () => cleanupRecordingHandles()
  }, [])

  useEffect(() => {
    setEditableSlides(slides)
    setActiveSlideIdx(0)
  }, [slides])

  // Resize backing canvas ONLY when mode or aspect ratio changes (never per animation frame)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (mode === 'infographic') {
      canvas.width = 1200
      canvas.height = 1500
    } else if (mode === 'carousel') {
      canvas.width = 1080
      canvas.height = 1350
    } else {
      canvas.width = 1080
      canvas.height = videoAspect === '9:16' ? 1920 : 1350
    }
  }, [mode, videoAspect])

  useEffect(() => {
    if (isRecording) return
    const canvas = canvasRef.current
    const ctx = safeGet2dContext(canvas)
    if (!canvas || !ctx) return

    if (mode === 'infographic') {
      drawInfographicOnCanvas(ctx, canvas.width, canvas.height, theme, {
        title: cleanTitle,
        subtitle: cleanSubtitle,
        metricLabel: cleanMetric,
        contenders,
        beforeWorkflow: cleanBefore,
        afterWorkflow: cleanAfter,
        impact: cleanImpact,
        takeaways: cleanTakeaways,
      })
    } else if (mode === 'carousel') {
      const slide = editableSlides[activeSlideIdx] || editableSlides[0]
      if (slide) drawCarouselSlideOnCanvas(ctx, canvas.width, canvas.height, theme, slide)
    } else {
      drawConceptualVideoFrame(ctx, canvas.width, canvas.height, theme, videoSec, {
        title: cleanTitle,
        metricLabel: cleanMetric,
        contenders,
        beforeWorkflow: cleanBefore,
        afterWorkflow: cleanAfter,
        impact: cleanImpact,
        takeaways: cleanTakeaways,
        storyboard,
      })
    }
  }, [
    isRecording,
    mode,
    theme,
    cleanTitle,
    cleanSubtitle,
    cleanMetric,
    contenders,
    cleanBefore,
    cleanAfter,
    cleanImpact,
    cleanTakeaways,
    editableSlides,
    activeSlideIdx,
    videoAspect,
    videoSec,
    storyboard,
  ])

  useEffect(() => {
    if (!playingVideo || mode !== 'video' || isRecording) return
    let raf = 0
    const start = performance.now() - videoSec * 1000
    const tick = (now: number) => {
      const elapsed = ((now - start) / 1000) % 16
      setVideoSec(elapsed)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playingVideo, mode, isRecording])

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
      title: cleanTitle,
      subtitle: cleanSubtitle,
      metricLabel: cleanMetric,
      contenders,
      beforeWorkflow: cleanBefore,
      afterWorkflow: cleanAfter,
      impact: cleanImpact,
      takeaways: cleanTakeaways,
    })
    offscreen.toBlob(blob => {
      if (blob) {
        triggerDownload(blob, `infographic-${aspect.replace(':', 'x')}.png`)
        setStatusNotice(`Downloaded high-resolution ${aspect} PNG infographic.`)
      }
    }, 'image/png')
  }

  function handleDownloadCarouselPdf() {
    if (editableSlides.length === 0) return
    const offscreen = document.createElement('canvas')
    offscreen.width = 1080
    offscreen.height = 1350
    const ctx = safeGet2dContext(offscreen)
    if (!ctx) {
      setStatusNotice('PDF export requires an interactive browser window.')
      return
    }
    const pages = editableSlides.map(slide => {
      drawCarouselSlideOnCanvas(ctx, 1080, 1350, theme, slide)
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
    if (isRecording) return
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

    const picked = pickSupportedVideoMime()
    if (!picked) {
      setStatusNotice(
        'Your browser does not support canvas video recording; open Studio in Chrome or Edge to export .webm.',
      )
      return
    }

    const ctx = safeGet2dContext(canvas)
    if (!ctx) {
      setStatusNotice(
        'Your browser does not support canvas video recording; open Studio in Chrome or Edge to export .webm.',
      )
      return
    }

    setPlayingVideo(false)
    let stream: MediaStream | null = null
    let recorder: MediaRecorder | null = null
    try {
      stream = canvas.captureStream(30)
      recorder = new MediaRecorder(stream, {
        mimeType: picked.mimeType,
        videoBitsPerSecond: 5_000_000,
      })
    } catch {
      stream?.getTracks().forEach(t => t.stop())
      setStatusNotice(
        'Your browser does not support canvas video recording; open Studio in Chrome or Edge to export .webm.',
      )
      return
    }

    activeStreamRef.current = stream
    activeRecorderRef.current = recorder
    setIsRecording(true)
    setStatusNotice(`Recording 16-second faceless conceptual motion video (.${picked.ext})...`)

    const chunks: BlobPart[] = []
    recorder.ondataavailable = e => {
      if (e.data && e.data.size > 0) chunks.push(e.data)
    }
    recorder.onstop = () => {
      stream?.getTracks().forEach(t => t.stop())
      activeStreamRef.current = null
      activeRecorderRef.current = null
      setIsRecording(false)
      if (chunks.length > 0) {
        const videoBlob = new Blob(chunks, { type: picked.mimeType })
        triggerDownload(videoBlob, `conceptual-reroute-${videoAspect.replace(':', 'x')}.${picked.ext}`)
        setStatusNotice(`Exported 16s faceless conceptual motion video (.${picked.ext}).`)
      }
    }

    recorder.start()
    const startMs = performance.now()
    const renderLoop = (now: number) => {
      const sec = (now - startMs) / 1000
      if (sec >= 16) {
        if (recorder && recorder.state !== 'inactive') recorder.stop()
        return
      }
      drawConceptualVideoFrame(ctx, canvas.width, canvas.height, theme, sec, {
        title: cleanTitle,
        metricLabel: cleanMetric,
        contenders,
        beforeWorkflow: cleanBefore,
        afterWorkflow: cleanAfter,
        impact: cleanImpact,
        takeaways: cleanTakeaways,
        storyboard,
      })
      recordingRafRef.current = requestAnimationFrame(renderLoop)
    }
    recordingRafRef.current = requestAnimationFrame(renderLoop)
  }

  function updateSlideField(idx: number, field: keyof CarouselSlide, val: string) {
    setEditableSlides(prev =>
      prev.map((s, i) => (i === idx ? { ...s, [field]: sanitizeStudioCopy(val) } : s)),
    )
  }

  return (
    <div className="space-y-6">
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
              disabled={isRecording}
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
                  disabled={isRecording}
                  onClick={() => setPlayingVideo(v => !v)}
                  className="rounded-md border border-border bg-white px-3 py-1.5 text-xs font-semibold text-fg hover:border-accent cursor-pointer"
                >
                  {playingVideo ? 'Pause Preview' : 'Play 16s Motion Preview'}
                </button>
                <button
                  type="button"
                  disabled={isRecording}
                  onClick={handleExportConceptualVideo}
                  className="rounded-md bg-accent px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                >
                  {isRecording ? 'Recording 16s...' : 'Export Conceptual Video (.webm)'}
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

        <Card className="lg:col-span-5 p-5 space-y-4">
          {mode === 'infographic' && (
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Why This Format Drives Word of Mouth
              </p>
              <p className="text-xs text-muted leading-relaxed">
                Designed around Tim Soulo&apos;s <em>Discoverable</em> framework: combines a real
                benchmark jump ({cleanMetric}) with your concrete Before/After workflow reroute so
                peers screenshot it into internal team Slack channels.
              </p>
              <div className="space-y-2 border-t border-border pt-3">
                {contenders.map(c => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between text-xs rounded border border-border bg-surface px-3 py-2"
                  >
                    <span className={c.highlight ? 'font-bold text-accent' : 'font-medium text-fg'}>
                      {sanitizeStudioCopy(c.name)}
                    </span>
                    <span className="font-mono text-muted">
                      {c.score}/{c.maxScore} · {sanitizeStudioCopy(c.costNote)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="rounded border border-border bg-surface p-3 space-y-1.5 text-xs">
                <p>
                  <strong className="text-fg">Before:</strong>{' '}
                  <span className="text-muted">{cleanBefore}</span>
                </p>
                <p>
                  <strong className="text-accent">Rerouted:</strong>{' '}
                  <span className="text-fg">{cleanAfter}</span>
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
                    {String(s.slideNumber).padStart(2, '0')}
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
                      disabled={isRecording}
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
                    disabled={isRecording}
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
                    <p className="text-xs font-semibold text-fg">{sanitizeStudioCopy(scene.headline)}</p>
                    <p className="text-[11px] text-muted">{sanitizeStudioCopy(scene.visualMotion)}</p>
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
