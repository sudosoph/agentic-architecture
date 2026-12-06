import React from 'react'
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'
import type { DemoManifest, RecordedScene } from './types'

const PAPER_BG = '#FAF8F5'
const SURFACE = '#FFFFFF'
const INK = '#1E242B'
const MUTED = '#5F6B7A'
const BORDER = '#E5E0D8'
const TEAL = '#0F766E'
const TEAL_SOFT = '#E6F4F1'
const AMBER = '#D97706'

function IntroCard({
  kicker,
  title,
  subtitle,
  isSquare,
}: {
  kicker: string
  title: string
  subtitle: string
  isSquare: boolean
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 120 } })
  const translateY = interpolate(enter, [0, 1], [28, 0])
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' })

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER_BG,
        justifyContent: 'center',
        alignItems: 'center',
        padding: isSquare ? 72 : 120,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 36,
          border: `1px solid ${BORDER}`,
          borderRadius: 20,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          maxWidth: isSquare ? 860 : 1280,
          width: '100%',
          transform: `translateY(${translateY}px)`,
          opacity,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 16px',
            borderRadius: 999,
            backgroundColor: TEAL_SOFT,
            border: '1px solid rgba(15, 118, 110, 0.25)',
            color: TEAL,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: isSquare ? 17 : 18,
            fontWeight: 700,
            letterSpacing: '0.06em',
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: TEAL,
              display: 'inline-block',
            }}
          />
          {kicker}
        </div>
        <h1
          style={{
            fontSize: isSquare ? 60 : 76,
            lineHeight: 1.06,
            fontWeight: 700,
            letterSpacing: '-0.035em',
            color: INK,
            margin: 0,
            marginBottom: 24,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontSize: isSquare ? 26 : 30,
            lineHeight: 1.45,
            color: MUTED,
            margin: 0,
            maxWidth: 980,
          }}
        >
          {subtitle}
        </p>
        <div
          style={{
            marginTop: 44,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            color: INK,
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          <span
            style={{
              width: 34,
              height: 4,
              borderRadius: 2,
              backgroundColor: AMBER,
              display: 'inline-block',
            }}
          />
          <span>Sophia Stein · agenticarchitect.ai</span>
        </div>
      </div>
    </AbsoluteFill>
  )
}

function OutroCard({
  title,
  subtitle,
  url,
  isSquare,
}: {
  title: string
  subtitle: string
  url: string
  isSquare: boolean
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 120 } })
  const scale = interpolate(enter, [0, 1], [0.96, 1])

  return (
    <AbsoluteFill
      style={{
        backgroundColor: INK,
        color: PAPER_BG,
        justifyContent: 'center',
        alignItems: 'center',
        padding: isSquare ? 72 : 120,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          textAlign: 'center',
          transform: `scale(${scale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <div
          style={{
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: 18,
            letterSpacing: '0.08em',
            color: '#5EEAD4',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          AGENTIC ARCHITECT
        </div>
        <h2
          style={{
            fontSize: isSquare ? 52 : 66,
            lineHeight: 1.08,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            margin: 0,
            color: '#FAF8F5',
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontSize: isSquare ? 24 : 28,
            lineHeight: 1.45,
            color: '#CBD5E1',
            margin: 0,
            maxWidth: 820,
          }}
        >
          {subtitle}
        </p>
        <div
          style={{
            marginTop: 14,
            padding: '18px 34px',
            borderRadius: 12,
            backgroundColor: TEAL,
            color: '#FFFFFF',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: isSquare ? 24 : 28,
            fontWeight: 700,
            letterSpacing: '-0.01em',
            boxShadow: '0 12px 32px rgba(15, 118, 110, 0.35)',
          }}
        >
          {url}
        </div>
      </div>
    </AbsoluteFill>
  )
}

function SceneStage({
  scene,
  sceneIndex,
  allScenes,
  displayUrl,
  isSquare,
}: {
  scene: RecordedScene
  sceneIndex: number
  allScenes: RecordedScene[]
  displayUrl: string
  isSquare: boolean
}) {
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()

  const zoomDelayFrame = Math.round(scene.zoom.delaySec * fps)
  const zoomOutStart = Math.max(zoomDelayFrame + 24, durationInFrames - 22)

  const zoomInSpring = spring({
    frame: Math.max(0, frame - zoomDelayFrame),
    fps,
    config: { damping: 24, stiffness: 90 },
  })
  const zoomOutSpring = spring({
    frame: Math.max(0, frame - zoomOutStart),
    fps,
    config: { damping: 24, stiffness: 90 },
  })

  const activeZoom = Math.max(0, zoomInSpring - zoomOutSpring)
  const targetScale = isSquare ? Math.min(scene.zoom.scale, 1.22) : scene.zoom.scale
  const scale = interpolate(activeZoom, [0, 1], [1, targetScale])

  // Pan viewport toward focus point smoothly as we zoom in (stronger pan on square to avoid edge crop)
  const panFactor = isSquare ? 0.96 : 0.72
  const offsetX = (0.5 - scene.zoom.xNorm) * 100 * (scale - 1) * panFactor
  const offsetY = (0.5 - scene.zoom.yNorm) * 100 * (scale - 1) * panFactor

  const captionOpacity = interpolate(frame, [0, 10, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER_BG,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        padding: isSquare ? '34px 36px 36px' : '30px 56px 34px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Chapter Progress Strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {allScenes.map((s, idx) => {
            const active = idx === sceneIndex
            const completed = idx < sceneIndex
            return (
              <div
                key={s.id}
                style={{
                  padding: '7px 14px',
                  borderRadius: 999,
                  fontSize: isSquare ? 15 : 16,
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  fontWeight: active ? 700 : 500,
                  backgroundColor: active ? INK : completed ? TEAL_SOFT : SURFACE,
                  color: active ? '#FFFFFF' : completed ? TEAL : MUTED,
                  border: `1px solid ${active ? INK : completed ? 'rgba(15,118,110,0.3)' : BORDER}`,
                }}
              >
                {s.stepLabel}
              </div>
            )
          })}
        </div>
        <div
          style={{
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: 15,
            color: MUTED,
            fontWeight: 600,
          }}
        >
          agenticarchitect.ai
        </div>
      </div>

      {/* Framed Browser Stage with Spring Auto-Zoom & Click Ripples */}
      <div
        style={{
          flex: 1,
          marginTop: 18,
          marginBottom: 18,
          borderRadius: 16,
          border: `1px solid ${BORDER}`,
          backgroundColor: SURFACE,
          boxShadow: '0 22px 54px rgba(30, 36, 43, 0.12)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Crisp Browser Chrome */}
        <div
          style={{
            height: 40,
            backgroundColor: '#F4F1EC',
            borderBottom: `1px solid ${BORDER}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: 8,
            flexShrink: 0,
          }}
        >
          <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#E57373' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#10B981' }} />
          <div
            style={{
              marginLeft: 14,
              padding: '4px 14px',
              borderRadius: 6,
              backgroundColor: '#FFFFFF',
              border: `1px solid ${BORDER}`,
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: 13,
              color: MUTED,
            }}
          >
            {displayUrl}
          </div>
        </div>

        {/* Zoomable Live Playwright Recording Surface */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: PAPER_BG,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              position: 'relative',
              transform: `translate(${offsetX}%, ${offsetY}%) scale(${scale})`,
              transformOrigin: 'center center',
            }}
          >
            <OffthreadVideo
              src={staticFile(scene.videoSrc)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />

            {/* Animated Teal Click Ripples Synced to Playwright Click Timestamps */}
            {scene.clicks.map((click, idx) => {
              const clickFrame = Math.round(click.timeSec * fps)
              const delta = frame - clickFrame
              if (delta < 0 || delta > 24) return null
              const ringScale = interpolate(delta, [0, 24], [0.4, 2.5], {
                extrapolateRight: 'clamp',
              })
              const ringOpacity = interpolate(delta, [0, 6, 24], [0.95, 0.75, 0], {
                extrapolateRight: 'clamp',
              })
              return (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: `${click.xNorm * 100}%`,
                    top: `${click.yNorm * 100}%`,
                    width: 44,
                    height: 44,
                    marginLeft: -22,
                    marginTop: -22,
                    borderRadius: '50%',
                    border: `3.5px solid ${TEAL}`,
                    backgroundColor: 'rgba(15, 118, 110, 0.18)',
                    transform: `scale(${ringScale})`,
                    opacity: ringOpacity,
                    pointerEvents: 'none',
                  }}
                />
              )
            })}
          </div>
        </div>
      </div>

      {/* High-Contrast Editorial Caption Pill */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          opacity: captionOpacity,
        }}
      >
        <div
          style={{
            backgroundColor: INK,
            color: '#FAF8F5',
            padding: isSquare ? '16px 24px' : '14px 28px',
            borderRadius: 12,
            fontSize: isSquare ? 22 : 24,
            fontWeight: 500,
            lineHeight: 1.35,
            maxWidth: isSquare ? 960 : 1460,
            textAlign: 'center',
            boxShadow: '0 8px 24px rgba(30, 36, 43, 0.16)',
          }}
        >
          {scene.caption}
        </div>
      </div>

      {scene.audioSrc ? <Audio src={staticFile(scene.audioSrc)} /> : null}
    </AbsoluteFill>
  )
}

export const FacelessDemo: React.FC<{ manifest: DemoManifest }> = ({ manifest }) => {
  const { fps, width, height } = useVideoConfig()
  const isSquare = Math.abs(width - height) < 80

  const introFrames = Math.round(manifest.introSec * fps)
  const outroFrames = Math.round(manifest.outroSec * fps)

  let cursorFrame = introFrames
  const sceneSlices = manifest.scenes.map((scene, index) => {
    const durationInFrames = Math.max(fps * 3, Math.round(scene.durationSec * fps))
    const slice = { scene, index, from: cursorFrame, durationInFrames }
    cursorFrame += durationInFrames
    return slice
  })

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER_BG }}>
      <Sequence from={0} durationInFrames={introFrames}>
        <IntroCard
          kicker={manifest.kicker}
          title={manifest.title}
          subtitle={manifest.subtitle}
          isSquare={isSquare}
        />
      </Sequence>

      {sceneSlices.map(({ scene, index, from, durationInFrames }) => (
        <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
          <SceneStage
            scene={scene}
            sceneIndex={index}
            allScenes={manifest.scenes}
            displayUrl={manifest.displayUrl}
            isSquare={isSquare}
          />
        </Sequence>
      ))}

      <Sequence from={cursorFrame} durationInFrames={outroFrames}>
        <OutroCard
          title={manifest.outroTitle}
          subtitle={manifest.outroSubtitle}
          url={manifest.outroUrl}
          isSquare={isSquare}
        />
      </Sequence>
    </AbsoluteFill>
  )
}
