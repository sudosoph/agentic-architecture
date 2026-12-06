import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const STUDIO_ROOT = path.resolve(__dirname, '..')
const CHROME_BIN = process.env.CHROME_BIN || '/usr/bin/google-chrome'
const FFMPEG_BIN = '/usr/bin/ffmpeg'
const FFPROBE_BIN = '/usr/bin/ffprobe'

function parseArgs(argv) {
  const opts = {
    scenario: 'scenarios/mcp-guardrail-demo.json',
    format: 'landscape',
    tts: 'edge',
    skipRender: false,
  }
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--scenario' && argv[i + 1]) opts.scenario = argv[++i]
    else if (argv[i] === '--format' && argv[i + 1]) opts.format = argv[++i]
    else if (argv[i] === '--tts' && argv[i + 1]) opts.tts = argv[++i]
    else if (argv[i] === '--skip-render') opts.skipRender = true
  }
  return opts
}

function probeDurationSec(mediaPath) {
  const out = execFileSync(
    FFPROBE_BIN,
    [
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'default=noprint_wrappers=1:nokey=1',
      mediaPath,
    ],
    { encoding: 'utf8' },
  ).trim()
  const sec = Number.parseFloat(out)
  return Number.isFinite(sec) ? sec : 0
}

function parseSrtTimeSec(ts) {
  const m = ts.match(/(\d+):(\d+):(\d+)[,.](\d+)/)
  if (!m) return 0
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000
}

function parseSrtToWords(srtText) {
  const words = []
  const blocks = String(srtText || '').trim().split(/\r?\n\r?\n/)
  for (const block of blocks) {
    const lines = block.split(/\r?\n/)
    if (lines.length < 3) continue
    const timeMatch = lines[1].match(/(.+?)\s*-->\s*(.+)/)
    if (!timeMatch) continue
    const start = parseSrtTimeSec(timeMatch[1])
    const end = parseSrtTimeSec(timeMatch[2])
    const tokens = lines.slice(2).join(' ').trim().split(/\s+/).filter(Boolean)
    if (tokens.length === 0) continue
    const slice = Math.max(0.08, (end - start) / tokens.length)
    tokens.forEach((word, idx) => {
      words.push({
        word,
        startSec: Number((start + idx * slice).toFixed(3)),
        endSec: Number((start + (idx + 1) * slice).toFixed(3)),
      })
    })
  }
  return words
}

function generateVoiceover({ text, voice, outPath, ttsMode }) {
  if (ttsMode === 'none' || !text?.trim()) return { audioPath: null, words: [] }
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  const srtPath = outPath.replace(/\.mp3$/i, '.srt')

  // Default: $0 neural voice via edge-tts + real word/phrase timestamps (no API key required)
  execFileSync(
    'uvx',
    [
      '--from',
      'edge-tts',
      'edge-tts',
      '--voice',
      voice || 'en-US-JennyNeural',
      '--rate',
      '+8%',
      '--text',
      text,
      '--write-media',
      outPath,
      '--write-subtitles',
      srtPath,
    ],
    { stdio: 'inherit' },
  )
  const words = fs.existsSync(srtPath) ? parseSrtToWords(fs.readFileSync(srtPath, 'utf8')) : []
  return { audioPath: outPath, words }
}

function resolveTargetUrl(rawUrl) {
  if (/demo-apps\/.*\.html/i.test(String(rawUrl || ''))) {
    throw new Error(
      `Refusing mocked HTML demo app (${rawUrl}). Point targetUrl at real software (http://localhost:5678, http://localhost:6274, or a live site).`,
    )
  }
  return rawUrl
}

async function installVisibleCursor(page) {
  await page.addStyleTag({
    content: `
      #__aa_cursor {
        position: fixed;
        top: 0;
        left: 0;
        width: 24px;
        height: 24px;
        z-index: 2147483647;
        pointer-events: none;
        transform: translate(-4px, -2px);
        transition: transform 80ms ease-out;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.28));
      }
    `,
  })
  await page.evaluate(() => {
    if (document.getElementById('__aa_cursor')) return
    const div = document.createElement('div')
    div.id = '__aa_cursor'
    div.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M4 2L19 11.5L11.5 13L8.5 20.5L4 2Z" fill="#1E242B" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>`
    document.body.appendChild(div)
    window.addEventListener('mousemove', e => {
      div.style.left = `${e.clientX}px`
      div.style.top = `${e.clientY}px`
    })
  })
}

async function recordScenario(scenario, audioDurations, captureDir) {
  const rawVideoDir = path.join(captureDir, '_raw')
  fs.mkdirSync(rawVideoDir, { recursive: true })

  const viewport = scenario.viewport || { width: 1280, height: 760 }
  const browser = await chromium.launch({
    executablePath: CHROME_BIN,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  })

  let context
  let videoHandle
  const sceneMeta = []
  try {
    context = await browser.newContext({
      viewport,
      deviceScaleFactor: 1,
      recordVideo: { dir: rawVideoDir, size: viewport },
    })
    const page = await context.newPage()

    const recordingStartedAt = Date.now()
    const targetUrl = resolveTargetUrl(scenario.targetUrl)
    await page.goto(targetUrl, { waitUntil: 'networkidle' })
    await installVisibleCursor(page)
    await page.mouse.move(viewport.width * 0.5, viewport.height * 0.5, { steps: 6 })
    await page.waitForTimeout(350)

    let lastCursor = { x: viewport.width * 0.5, y: viewport.height * 0.5 }

    for (let i = 0; i < scenario.scenes.length; i += 1) {
      const scene = scenario.scenes[i]
      const sceneStartSec = (Date.now() - recordingStartedAt) / 1000
      const clicks = []

      for (const action of scene.actions || []) {
        if (action.type === 'wait') {
          await page.waitForTimeout(action.ms || 600)
        } else if (action.type === 'scroll') {
          await page.evaluate(y => window.scrollTo({ top: y, behavior: 'smooth' }), action.y || 0)
          await page.waitForTimeout(650)
        } else if (action.type === 'click' && action.selector) {
          const loc = page.locator(action.selector).first()
          const box = await loc.boundingBox()
          if (box) {
            const cx = box.x + box.width / 2
            const cy = box.y + box.height / 2
            await page.mouse.move(cx, cy, { steps: 18 })
            lastCursor = { x: cx, y: cy }
            await page.waitForTimeout(160)
            const clickRelSec = (Date.now() - recordingStartedAt) / 1000 - sceneStartSec
            clicks.push({
              timeSec: Number(clickRelSec.toFixed(2)),
              xNorm: Number((cx / viewport.width).toFixed(4)),
              yNorm: Number((cy / viewport.height).toFixed(4)),
            })
            await page.mouse.click(cx, cy)
          }
        } else if (action.type === 'fill' && action.selector) {
          const loc = page.locator(action.selector).first()
          const box = await loc.boundingBox()
          if (box) {
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 14 })
          }
          await loc.fill(action.value || '')
        }
      }

      // Measure zoom focus box after scene actions complete
      let zoom = { xNorm: 0.5, yNorm: 0.5, scale: 1.0, delaySec: 0.5 }
      if (scene.zoom?.selector) {
        const box = await page.locator(scene.zoom.selector).first().boundingBox()
        if (box) {
          zoom = {
            xNorm: Number(((box.x + box.width / 2) / viewport.width).toFixed(4)),
            yNorm: Number(((box.y + box.height / 2) / viewport.height).toFixed(4)),
            scale: scene.zoom.scale || 1.25,
            delaySec: scene.zoom.delaySec ?? 0.6,
          }
        }
      }

      // Hold slightly longer if voiceover is longer than actions so video motion never runs dry
      const elapsedActionSec = (Date.now() - recordingStartedAt) / 1000 - sceneStartSec
      const targetDurSec = Math.max(elapsedActionSec + 0.6, (audioDurations[i] || 4) + 0.7)
      const remainingMs = Math.max(250, Math.round((targetDurSec - elapsedActionSec) * 1000))
      await page.mouse.move(lastCursor.x + 2, lastCursor.y + 1, { steps: 4 })
      await page.waitForTimeout(remainingMs)

      const sceneEndSec = (Date.now() - recordingStartedAt) / 1000
      sceneMeta.push({
        sceneStartSec,
        sceneEndSec,
        durationSec: Number((sceneEndSec - sceneStartSec).toFixed(2)),
        zoom,
        clicks,
      })
    }

    videoHandle = page.video()
  } finally {
    if (context) await context.close()
    await browser.close()
  }

  const rawWebmPath = await videoHandle.path()
  const rawDuration = probeDurationSec(rawWebmPath)

  // Slice one crisp H.264 MP4 per scene synced to its voiceover duration
  const recordedClips = []
  for (let i = 0; i < scenario.scenes.length; i += 1) {
    const scene = scenario.scenes[i]
    const meta = sceneMeta[i]
    const clipOut = path.join(captureDir, `scene-${String(i + 1).padStart(2, '0')}-${scene.id}.mp4`)
    const safeStart = Math.max(0, Math.min(meta.sceneStartSec, Math.max(0, rawDuration - 0.5)))
    const clipDur = Math.max(3.0, meta.durationSec)

    execFileSync(
      FFMPEG_BIN,
      [
        '-y',
        '-ss',
        safeStart.toFixed(3),
        '-i',
        rawWebmPath,
        '-t',
        clipDur.toFixed(3),
        '-vf',
        `fps=30,tpad=stop_mode=clone:stop_duration=4`,
        '-t',
        clipDur.toFixed(3),
        '-c:v',
        'libx264',
        '-preset',
        'fast',
        '-crf',
        '18',
        '-pix_fmt',
        'yuv420p',
        '-an',
        clipOut,
      ],
      { stdio: 'ignore' },
    )

    recordedClips.push({
      videoRelPath: `captures/${scenario.id}/${path.basename(clipOut)}`,
      durationSec: Number(probeDurationSec(clipOut).toFixed(2)),
      zoom: meta.zoom,
      clicks: meta.clicks,
    })
  }

  fs.rmSync(rawVideoDir, { recursive: true, force: true })
  return recordedClips
}

async function main() {
  const opts = parseArgs(process.argv.slice(2))
  const scenarioPath = path.resolve(STUDIO_ROOT, opts.scenario)
  const scenario = JSON.parse(fs.readFileSync(scenarioPath, 'utf8'))

  const captureDir = path.join(STUDIO_ROOT, 'public', 'captures', scenario.id)
  const audioDir = path.join(STUDIO_ROOT, 'public', 'audio', scenario.id)
  const outDir = path.join(STUDIO_ROOT, 'out')
  fs.mkdirSync(captureDir, { recursive: true })
  fs.mkdirSync(audioDir, { recursive: true })
  fs.mkdirSync(outDir, { recursive: true })

  console.log(`\n[1/3] Generating voiceovers & word-level timestamps (mode: ${opts.tts})...`)
  const audioRelPaths = []
  const audioDurations = []
  const sceneWords = []
  for (let i = 0; i < scenario.scenes.length; i += 1) {
    const scene = scenario.scenes[i]
    const mp3Path = path.join(audioDir, `scene-${String(i + 1).padStart(2, '0')}-${scene.id}.mp3`)
    const { audioPath: created, words } = generateVoiceover({
      text: scene.narration,
      voice: scenario.voice,
      outPath: mp3Path,
      ttsMode: opts.tts,
    })
    sceneWords.push(words)
    if (created && fs.existsSync(created)) {
      const dur = probeDurationSec(created)
      audioRelPaths.push(`audio/${scenario.id}/${path.basename(created)}`)
      audioDurations.push(dur)
      console.log(`  - ${scene.id}: ${dur.toFixed(2)}s (${words.length} timed words)`)
    } else {
      audioRelPaths.push(null)
      audioDurations.push(4.5)
    }
  }

  console.log(`\n[2/3] Recording live software actions via Playwright (${scenario.targetUrl})...`)
  const clips = await recordScenario(scenario, audioDurations, captureDir)

  const displayUrl = scenario.targetUrl.replace(/^https?:\/\//, '')

  const manifest = {
    id: scenario.id,
    title: scenario.title,
    subtitle: scenario.subtitle,
    kicker: scenario.kicker,
    outroTitle: scenario.outroTitle,
    outroSubtitle: scenario.outroSubtitle,
    outroUrl: scenario.outroUrl,
    displayUrl,
    fps: 30,
    introSec: 0,
    outroSec: 3.0,
    viewport: scenario.viewport || { width: 1280, height: 760 },
    scenes: scenario.scenes.map((scene, idx) => ({
      id: scene.id,
      stepLabel: scene.stepLabel,
      caption: scene.caption,
      narration: scene.narration,
      videoSrc: clips[idx].videoRelPath,
      diagramSrc: scene.diagramSrc || null,
      audioSrc: audioRelPaths[idx],
      words: sceneWords[idx] || [],
      durationSec: Math.max(clips[idx].durationSec, (audioDurations[idx] || 4) + 0.4),
      zoom: clips[idx].zoom,
      clicks: clips[idx].clicks,
    })),
  }

  const propsPath = path.join(captureDir, 'props.json')
  fs.writeFileSync(propsPath, JSON.stringify({ manifest }, null, 2))
  console.log(`  - Saved manifest -> ${path.relative(STUDIO_ROOT, propsPath)}`)

  if (opts.skipRender) {
    console.log('\n[--skip-render] Done capturing.')
    return
  }

  const compositionId =
    opts.format === 'square' ? 'FacelessDemoSquare' : 'FacelessDemoLandscape'
  const outMp4 = path.join(outDir, `${scenario.id}-${opts.format}.mp4`)

  console.log(`\n[3/3] Rendering ${compositionId} via Remotion -> ${path.relative(STUDIO_ROOT, outMp4)}...`)
  execFileSync(
    'npx',
    [
      'remotion',
      'render',
      'src/index.ts',
      compositionId,
      outMp4,
      `--props=${propsPath}`,
      `--browser-executable=${CHROME_BIN}`,
      '--log=error',
    ],
    { cwd: STUDIO_ROOT, stdio: 'inherit' },
  )

  const finalDur = probeDurationSec(outMp4)
  const sizeMb = (fs.statSync(outMp4).size / (1024 * 1024)).toFixed(2)
  console.log(`\n[DONE] Rendered ${outMp4} (${finalDur.toFixed(1)}s, ${sizeMb} MB)`)
}

main().catch(err => {
  console.error('[video-studio] Build failed:', err)
  process.exitCode = 1
})
