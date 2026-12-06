import React from 'react'
import { Composition } from 'remotion'
import { FacelessDemo } from './FacelessDemo'
import type { DemoManifest } from './types'

const FALLBACK_MANIFEST: DemoManifest = {
  id: 'preview',
  title: 'Stopping an MCP Prompt Injection With Real Guardrails',
  subtitle: 'Real local MCP server + Ollama + Docker n8n at $0 API cost',
  kicker: 'AGENTIC ARCHITECT · LIVE REAL-TOOL DEMO',
  outroTitle: 'Want workflows your team can trust and own?',
  outroSubtitle: 'Download the 1-page AI Workflow Audit Checklist at agenticarchitect.ai/work-with-me',
  outroUrl: 'agenticarchitect.ai/work-with-me',
  displayUrl: 'localhost:6274',
  fps: 30,
  introSec: 0,
  outroSec: 3.0,
  viewport: { width: 1280, height: 760 },
  scenes: [],
}

function calcTotalFrames(manifest: DemoManifest): number {
  const fps = manifest.fps || 30
  const outro = Math.round((manifest.outroSec || 3.0) * fps)
  const scenes = (manifest.scenes || []).reduce(
    (sum, s) => sum + Math.max(fps * 3, Math.round((s.durationSec || 5) * fps)),
    0,
  )
  return Math.max(fps * 4, scenes + outro)
}

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FacelessDemoLandscape"
        component={FacelessDemo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ manifest: FALLBACK_MANIFEST }}
        calculateMetadata={({ props }) => ({
          durationInFrames: calcTotalFrames(props.manifest),
          fps: props.manifest.fps || 30,
        })}
      />
      <Composition
        id="FacelessDemoSquare"
        component={FacelessDemo}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{ manifest: FALLBACK_MANIFEST }}
        calculateMetadata={({ props }) => ({
          durationInFrames: calcTotalFrames(props.manifest),
          fps: props.manifest.fps || 30,
        })}
      />
    </>
  )
}
