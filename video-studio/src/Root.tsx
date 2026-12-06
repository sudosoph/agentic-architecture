import React from 'react'
import { Composition } from 'remotion'
import { FacelessDemo } from './FacelessDemo'
import type { DemoManifest } from './types'

const FALLBACK_MANIFEST: DemoManifest = {
  id: 'preview',
  title: 'Stopping an MCP Prompt Injection in 40 Seconds',
  subtitle: 'Why naive AI fetch tools leak company data, and the two guardrails that stop it',
  kicker: 'AGENTIC ARCHITECT · LIVE WORKFLOW TEARDOWN',
  outroTitle: 'Want workflows your team can trust and own?',
  outroSubtitle: 'Download the 1-page AI Workflow Audit Checklist at agenticarchitect.ai/work-with-me',
  outroUrl: 'agenticarchitect.ai/work-with-me',
  displayUrl: 'agenticarchitect.ai/workflow-inspector',
  fps: 30,
  introSec: 3,
  outroSec: 3.5,
  viewport: { width: 1280, height: 760 },
  scenes: [],
}

function calcTotalFrames(manifest: DemoManifest): number {
  const fps = manifest.fps || 30
  const intro = Math.round((manifest.introSec || 3) * fps)
  const outro = Math.round((manifest.outroSec || 3.5) * fps)
  const scenes = (manifest.scenes || []).reduce(
    (sum, s) => sum + Math.max(fps * 3, Math.round((s.durationSec || 5) * fps)),
    0,
  )
  return Math.max(fps * 5, intro + scenes + outro)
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
