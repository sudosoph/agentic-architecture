import React from 'react'
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'
import type { DemoManifest, RecordedScene, SubtitleWord } from './types'

const PAPER_BG = '#FAF8F5'
const SURFACE = '#FFFFFF'
const INK = '#1E242B'
const MUTED = '#5F6B7A'
const BORDER = '#E5E0D8'
const TEAL = '#0F766E'
const TEAL_SOFT = '#E6F4F1'

function KineticSubtitles({
  words,
  fallbackCaption,
  currentTimeSec,
  isSquare,
}: {
  words: SubtitleWord[]
  fallbackCaption: string
  currentTimeSec: number
  isSquare: boolean
}) {
  if (!words || words.length === 0) {
    return (
      <div
        style={{
          backgroundColor: 'rgba(30, 36, 43, 0.94)',
          color: '#FAF8F5',
          padding: isSquare ? '14px 22px' : '14px 26px',
          borderRadius: 12,
          fontSize: isSquare ? 24 : 26,
          fontWeight: 700,
          lineHeight: 1.3,
          maxWidth: isSquare ? 940 : 1320,
          textAlign: 'center',
        }}
      >
        {fallbackCaption}
      </div>
    )
  }

  // Group words into crisp 4-word chunks and highlight the active spoken word
  const CHUNK_SIZE = 4
  let activeIndex = words.findIndex(w => currentTimeSec >= w.startSec && currentTimeSec <= w.endSec + 0.12)
  if (activeIndex === -1) {
    const past = words.filter(w => w.startSec <= currentTimeSec)
    activeIndex = past.length > 0 ? past.length - 1 : 0
  }

  const chunkStart = Math.floor(activeIndex / CHUNK_SIZE) * CHUNK_SIZE
  const chunk = words.slice(chunkStart, chunkStart + CHUNK_SIZE)

  return (
    <div
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: 'rgba(20, 25, 31, 0.94)',
        padding: isSquare ? '14px 24px' : '14px 28px',
        borderRadius: 14,
        boxShadow: '0 10px 28px rgba(0,0,0,0.28)',
      }}
    >
      {chunk.map((item, idx) => {
        const globalIdx = chunkStart + idx
        const isCurrent = globalIdx === activeIndex
        return (
          <span
            key={`${globalIdx}-${item.word}`}
            style={{
              fontSize: isSquare ? 30 : 34,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: isCurrent ? '#5EEAD4' : '#FAF8F5',
              transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
              transition: 'transform 80ms ease',
            }}
          >
            {item.word}
          </span>
        )
      })}
    </div>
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
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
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
          gap: 22,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, ui-monospace, monospace',
            fontSize: 18,
            letterSpacing: '0.08em',
            color: '#5EEAD4',
            textTransform: 'uppercase',
            fontWeight: 700,
          }}
        >
          AGENTIC ARCHITECT
        </div>
        <h2
          style={{
            fontSize: isSquare ? 50 : 64,
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            margin: 0,
          }}
        >
          {title}
        </h2>
        <p style={{ fontSize: isSquare ? 24 : 28, lineHeight: 1.4, color: '#CBD5E1', margin: 0, maxWidth: 820 }}>
          {subtitle}
        </p>
        <div
          style={{
            marginTop: 12,
            padding: '18px 34px',
            borderRadius: 12,
            backgroundColor: TEAL,
            color: '#FFFFFF',
            fontFamily: 'JetBrains Mono, ui-monospace, monospace',
            fontSize: isSquare ? 24 : 28,
            fontWeight: 700,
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
  hookTitle,
  displayUrl,
  isSquare,
}: {
  scene: RecordedScene
  sceneIndex: number
  allScenes: RecordedScene[]
  hookTitle: string
  displayUrl: string
  isSquare: boolean
}) {
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()
  const currentTimeSec = frame / fps

  // 0-second kinetic hook overlay during the first 2.4 seconds of Scene 1 (no blank intro slate)
  const showHook = sceneIndex === 0 && currentTimeSec < 2.5
  const hookOpacity = interpolate(frame, [0, 8, Math.round(2.1 * fps), Math.round(2.5 * fps)], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Optional 2.4s diagram cutaway in the middle of the scene for fast online visual rhythm
  const diagramStart = Math.round(durationInFrames * 0.62)
  const diagramEnd = Math.min(durationInFrames - 10, diagramStart + Math.round(2.4 * fps))
  const showDiagramCutaway = Boolean(scene.diagramSrc) && frame >= diagramStart && frame <= diagramEnd

  const zoomDelayFrame = Math.round(scene.zoom.delaySec * fps)
  const zoomOutStart = Math.max(zoomDelayFrame + 24, durationInFrames - 22)
  const zoomInSpring = spring({ frame: Math.max(0, frame - zoomDelayFrame), fps, config: { damping: 24, stiffness: 90 } })
  const zoomOutSpring = spring({ frame: Math.max(0, frame - zoomOutStart), fps, config: { damping: 24, stiffness: 90 } })

  const activeZoom = Math.max(0, zoomInSpring - zoomOutSpring)
  const targetScale = isSquare ? Math.min(scene.zoom.scale, 1.22) : scene.zoom.scale
  const scale = interpolate(activeZoom, [0, 1], [1, targetScale])
  const panFactor = isSquare ? 0.96 : 0.72
  const offsetX = (0.5 - scene.zoom.xNorm) * 100 * (scale - 1) * panFactor
  const offsetY = (0.5 - scene.zoom.yNorm) * 100 * (scale - 1) * panFactor

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER_BG,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        padding: isSquare ? '28px 30px 30px' : '26px 48px 30px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Progress Pills */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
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
                  fontFamily: 'JetBrains Mono, ui-monospace, monospace',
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
        <div style={{ fontFamily: 'JetBrains Mono, ui-monospace, monospace', fontSize: 15, color: MUTED, fontWeight: 600 }}>
          agenticarchitect.ai
        </div>
      </div>

      {/* Live Real-Software Browser Stage */}
      <div
        style={{
          flex: 1,
          marginTop: 14,
          marginBottom: 14,
          borderRadius: 16,
          border: `1.5px solid ${BORDER}`,
          backgroundColor: SURFACE,
          boxShadow: '0 20px 48px rgba(30, 36, 43, 0.11)',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            height: 38,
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
              marginLeft: 12,
              padding: '3px 12px',
              borderRadius: 6,
              backgroundColor: '#FFFFFF',
              border: `1px solid ${BORDER}`,
              fontFamily: 'JetBrains Mono, ui-monospace, monospace',
              fontSize: 13,
              color: MUTED,
            }}
          >
            {displayUrl}
          </div>
        </div>

        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', backgroundColor: PAPER_BG }}>
          {showDiagramCutaway && scene.diagramSrc ? (
            <Img
              src={staticFile(scene.diagramSrc)}
              style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: PAPER_BG }}
            />
          ) : (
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
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
              {scene.clicks.map((click, idx) => {
                const clickFrame = Math.round(click.timeSec * fps)
                const delta = frame - clickFrame
                if (delta < 0 || delta > 24) return null
                const ringScale = interpolate(delta, [0, 24], [0.4, 2.4], { extrapolateRight: 'clamp' })
                const ringOpacity = interpolate(delta, [0, 6, 24], [0.95, 0.75, 0], { extrapolateRight: 'clamp' })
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
          )}

          {/* 0-Second Kinetic Hook Title Overlay */}
          {showHook ? (
            <div
              style={{
                position: 'absolute',
                top: 24,
                left: 24,
                right: 24,
                display: 'flex',
                justifyContent: 'center',
                opacity: hookOpacity,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(15, 118, 110, 0.96)',
                  color: '#FFFFFF',
                  padding: '16px 28px',
                  borderRadius: 12,
                  fontSize: isSquare ? 30 : 36,
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.28)',
                  textAlign: 'center',
                }}
              >
                {hookTitle}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Word-Level Animated Kinetic Subtitles */}
      <div style={{ display: 'flex', justifyContent: 'center', minHeight: 68, alignItems: 'center' }}>
        <KineticSubtitles
          words={scene.words}
          fallbackCaption={scene.caption}
          currentTimeSec={currentTimeSec}
          isSquare={isSquare}
        />
      </div>

      {scene.audioSrc ? <Audio src={staticFile(scene.audioSrc)} /> : null}
    </AbsoluteFill>
  )
}

export const FacelessDemo: React.FC<{ manifest: DemoManifest }> = ({ manifest }) => {
  const { fps, width, height } = useVideoConfig()
  const isSquare = Math.abs(width - height) < 80
  const outroFrames = Math.round((manifest.outroSec || 3.0) * fps)

  let cursorFrame = 0
  const sceneSlices = manifest.scenes.map((scene, index) => {
    const durationInFrames = Math.max(fps * 3, Math.round(scene.durationSec * fps))
    const slice = { scene, index, from: cursorFrame, durationInFrames }
    cursorFrame += durationInFrames
    return slice
  })

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER_BG }}>
      {sceneSlices.map(({ scene, index, from, durationInFrames }) => (
        <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
          <SceneStage
            scene={scene}
            sceneIndex={index}
            allScenes={manifest.scenes}
            hookTitle={manifest.title}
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
