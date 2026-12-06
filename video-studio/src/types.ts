export interface ClickEvent {
  timeSec: number
  xNorm: number
  yNorm: number
}

export interface SubtitleWord {
  word: string
  startSec: number
  endSec: number
}

export interface RecordedScene {
  id: string
  stepLabel: string
  caption: string
  narration: string
  videoSrc: string
  diagramSrc?: string | null
  audioSrc: string | null
  durationSec: number
  words: SubtitleWord[]
  zoom: {
    xNorm: number
    yNorm: number
    scale: number
    delaySec: number
  }
  clicks: ClickEvent[]
}

export interface DemoManifest {
  id: string
  title: string
  subtitle: string
  kicker: string
  outroTitle: string
  outroSubtitle: string
  outroUrl: string
  displayUrl: string
  fps: number
  introSec: number
  outroSec: number
  viewport: { width: number; height: number }
  scenes: RecordedScene[]
}
