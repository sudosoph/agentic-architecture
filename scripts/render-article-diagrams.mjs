#!/usr/bin/env node
// Renders inline <svg> architectural schematics from content/blog/*.mdx (plus
// app/(site)/what-is-an-agentic-architect/page.tsx) into crisp 2x high-DPI studio PNGs
// in public/images/diagrams/<slug>.png with subtle Swiss Studio framing so they:
// 1. Embed directly as real high-res captionedImage diagrams inside Substack issues & emails.
// 2. Serve as indexable TechArticle.image assets for Google Images & AI search citations.
// 3. Power 1-click "Cite / Embed Diagram" passive backlink attribution on every essay.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const BLOG_DIR = path.join(ROOT, 'content', 'blog')
const OUT_DIR = path.join(ROOT, 'public', 'images', 'diagrams')

function wrapSvgInStudioCard(rawSvg) {
  const vbMatch = rawSvg.match(/viewBox=["']\s*([\d.-]+)\s+([\d.-]+)\s+([\d.]+)\s+([\d.]+)\s*["']/i)
  const vbX = vbMatch ? Number(vbMatch[1]) : 0
  const vbY = vbMatch ? Number(vbMatch[2]) : 0
  const vbW = vbMatch ? Number(vbMatch[3]) : 720
  const vbH = vbMatch ? Number(vbMatch[4]) : 220

  const padX = 28
  const padTop = 24
  const footerH = 34
  const cardW = vbW + padX * 2
  const cardH = vbH + padTop + footerH

  // Extract inner content inside <svg ...>...</svg> and scale font-size by 0.87x
  // so DejaVu/Liberation glyph widths on Linux stay cleanly inside every box border
  const inner = rawSvg
    .replace(/^[\s\S]*?<svg[^>]*>/i, '')
    .replace(/<\/svg>[\s\S]*$/i, '')
    .replace(/font-family=["'][^"']*["']/gi, '')
    .replace(/font-size=["']([\d.]+)["']/gi, (_m, sz) => {
      const scaled = (Number(sz) * 0.86).toFixed(2)
      return `font-size="${scaled}"`
    })

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${cardW * 2}" height="${cardH * 2}" viewBox="0 0 ${cardW} ${cardH}">
  <style>
    text { font-family: "Liberation Sans", "Inter", "DejaVu Sans", Arial, sans-serif; letter-spacing: -0.15px; }
  </style>
  <rect x="0" y="0" width="${cardW}" height="${cardH}" fill="#FBFBF9" />
  <rect x="8" y="8" width="${cardW - 16}" height="${cardH - 16}" rx="8" fill="#FFFFFF" stroke="#DCE0E6" stroke-width="1" />
  <line x1="8" y1="11" x2="${cardW - 8}" y2="11" stroke="#1E6B52" stroke-width="3" />
  <g transform="translate(${padX - vbX}, ${padTop - vbY})">
    ${inner}
  </g>
  <line x1="24" y1="${cardH - 28}" x2="${cardW - 24}" y2="${cardH - 28}" stroke="#EEF0F4" stroke-width="1" />
  <text x="28" y="${cardH - 14}" fill="#5D6472" font-size="10" font-weight="600">Agentic Architect · Sophia Stein</text>
  <text x="${cardW - 28}" y="${cardH - 14}" text-anchor="end" fill="#1E6B52" font-size="10" font-weight="600">agenticarchitect.ai</text>
</svg>`
}

function buildCornerstoneSvg() {
  return `<svg viewBox="0 0 720 220">
    <rect x="16" y="18" width="156" height="184" rx="6" fill="#F7F8FA" stroke="#DCE0E6" />
    <text x="30" y="46" fill="#1E6B52" font-size="11" font-weight="700">LAYER 01 · CONTEXT</text>
    <text x="30" y="68" fill="#15181E" font-size="12" font-weight="600">Owned Plain Folder</text>
    <text x="30" y="92" fill="#5D6472" font-size="10.5">- Operating SOPs</text>
    <text x="30" y="110" fill="#5D6472" font-size="10.5">- Qualification rubric</text>
    <text x="30" y="128" fill="#5D6472" font-size="10.5">- 5 gold examples</text>
    <text x="30" y="146" fill="#5D6472" font-size="10.5">- Intake SKILL.md</text>
    <line x1="172" y1="110" x2="196" y2="110" stroke="#15181E" stroke-width="1.5" />
    <rect x="196" y="18" width="156" height="184" rx="6" fill="#FFFFFF" stroke="#1E6B52" stroke-width="1.5" />
    <text x="210" y="46" fill="#1E6B52" font-size="11" font-weight="700">LAYER 02 · ROUTING</text>
    <text x="210" y="68" fill="#15181E" font-size="12" font-weight="600">Right-Sized Models</text>
    <text x="210" y="92" fill="#5D6472" font-size="10.5">- 80% fast workhorse</text>
    <text x="210" y="110" fill="#5D6472" font-size="10.5">- 15% citation search</text>
    <text x="210" y="128" fill="#5D6472" font-size="10.5">- 5% deep reasoning</text>
    <text x="210" y="146" fill="#5D6472" font-size="10.5">- ZDR / local Red tier</text>
    <line x1="352" y1="110" x2="376" y2="110" stroke="#15181E" stroke-width="1.5" />
    <rect x="376" y="18" width="156" height="184" rx="6" fill="#F7F8FA" stroke="#DCE0E6" />
    <text x="390" y="46" fill="#1E6B52" font-size="11" font-weight="700">LAYER 03 · HARNESS</text>
    <text x="390" y="68" fill="#15181E" font-size="12" font-weight="600">Scoped Execution</text>
    <text x="390" y="92" fill="#5D6472" font-size="10.5">- Read-only MCP default</text>
    <text x="390" y="110" fill="#5D6472" font-size="10.5">- Per-run budget cap</text>
    <text x="390" y="128" fill="#5D6472" font-size="10.5">- Schema validation</text>
    <text x="390" y="146" fill="#5D6472" font-size="10.5">- 25-case binary evals</text>
    <line x1="532" y1="110" x2="556" y2="110" stroke="#15181E" stroke-width="1.5" />
    <rect x="556" y="18" width="148" height="184" rx="6" fill="#FFFFFF" stroke="#15181E" stroke-width="1.5" />
    <text x="570" y="46" fill="#15181E" font-size="11" font-weight="700">LAYER 04 · GATE</text>
    <text x="570" y="68" fill="#15181E" font-size="12" font-weight="600">Rung-2 Sign-Off</text>
    <text x="570" y="92" fill="#5D6472" font-size="10.5">- Staged in Drafts</text>
    <text x="570" y="110" fill="#5D6472" font-size="10.5">- Source spans intact</text>
    <text x="570" y="128" fill="#5D6472" font-size="10.5">- 10s human approval</text>
    <text x="570" y="164" fill="#1E6B52" font-size="10.5" font-weight="700">Zero Lock-In Stack</text>
  </svg>`
}

export async function renderAllDiagrams() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const files = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.mdx')).sort()
  let count = 0

  for (const file of files) {
    const slug = file.replace(/\.mdx$/, '')
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8')
    const svgMatch = raw.match(/<svg[\s\S]*?<\/svg>/i)
    if (!svgMatch) {
      throw new Error(`Missing <svg> in content/blog/${file}`)
    }
    const cardSvg = wrapSvgInStudioCard(svgMatch[0])
    const outPath = path.join(OUT_DIR, `${slug}.png`)
    await sharp(Buffer.from(cardSvg))
      .png({ compressionLevel: 9, palette: true, quality: 92 })
      .toFile(outPath)
    count += 1
  }

  // Also render cornerstone diagram for /what-is-an-agentic-architect (Substack Post #2)
  const cornerstoneSvg = wrapSvgInStudioCard(buildCornerstoneSvg())
  await sharp(Buffer.from(cornerstoneSvg))
    .png({ compressionLevel: 9, palette: true, quality: 92 })
    .toFile(path.join(OUT_DIR, 'what-is-an-agentic-architect.png'))
  count += 1

  return count
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  renderAllDiagrams()
    .then(n => console.log(`[render-article-diagrams] Rendered ${n} high-DPI PNG diagrams to public/images/diagrams/`))
    .catch(err => {
      console.error(err)
      process.exit(1)
    })
}
