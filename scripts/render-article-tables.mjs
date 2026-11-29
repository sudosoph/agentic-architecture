#!/usr/bin/env node
// Renders every GFM Markdown comparison table across content/blog/*.mdx (plus the
// /what-is-an-agentic-architect 4-layer matrix) into crisp 2x high-DPI Swiss Studio
// PNG cards in public/images/tables/<slug>-table-<index>.png so:
// 1. Substack issues display true visual comparison matrices instead of flattened text bullets.
// 2. Website readers can download board-ready PNG matrices directly from any article table.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const BLOG_DIR = path.join(ROOT, 'content', 'blog')
const OUT_DIR = path.join(ROOT, 'public', 'images', 'tables')

function plainTextFromMdast(node) {
  if (!node) return ''
  if (node.type === 'text' || node.type === 'inlineCode') return node.value || ''
  if (Array.isArray(node.children)) return node.children.map(plainTextFromMdast).join('')
  return ''
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function wrapCellLines(text, maxChars) {
  const words = String(text || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean)
  if (words.length === 0) return ['']
  const lines = []
  let current = ''
  for (const w of words) {
    if (!current) {
      current = w
    } else if (current.length + 1 + w.length <= maxChars) {
      current += ` ${w}`
    } else {
      lines.push(current)
      current = w
    }
  }
  if (current) lines.push(current)
  return lines
}

function buildTableCardSvg(headers, rows, titleCaption = '') {
  const colCount = Math.max(headers.length, 1)
  const cardW = 860
  const outerPad = 20
  const innerW = cardW - outerPad * 2

  // Compute proportional column widths clamped so narrow columns stay readable
  const rawWeights = headers.map((h, c) => {
    const maxLen = Math.max(
      String(h || '').length,
      ...rows.map(r => Math.min(String(r[c] || '').length, 72)),
      12,
    )
    return Math.pow(maxLen, 0.65)
  })
  const totalWeight = rawWeights.reduce((a, b) => a + b, 0) || 1
  const colWidths = rawWeights.map(w => Math.round((w / totalWeight) * innerW))
  const widthDiff = innerW - colWidths.reduce((a, b) => a + b, 0)
  colWidths[colWidths.length - 1] += widthDiff

  const cellPadX = 12
  const cellPadY = 10
  const lineH = 15.5
  const avgCharPx = 5.75

  const wrappedHeaders = headers.map((h, c) => {
    const maxChars = Math.max(10, Math.floor((colWidths[c] - cellPadX * 2) / 6.1))
    return wrapCellLines(h, maxChars)
  })
  const headerMaxLines = Math.max(...wrappedHeaders.map(l => l.length), 1)
  const headerH = headerMaxLines * lineH + cellPadY * 2 + 2

  const wrappedRows = rows.map(row =>
    headers.map((_h, c) => {
      const charPx = c === 0 ? 6.0 : avgCharPx
      const maxChars = Math.max(11, Math.floor((colWidths[c] - cellPadX * 2) / charPx))
      return wrapCellLines(row[c] || '', maxChars)
    }),
  )
  const rowHeights = wrappedRows.map(
    rCols => Math.max(...rCols.map(lines => lines.length), 1) * lineH + cellPadY * 2,
  )

  const topTitleH = titleCaption ? 34 : 14
  const footerH = 34
  const tableH = headerH + rowHeights.reduce((a, b) => a + b, 0)
  const cardH = outerPad + topTitleH + tableH + footerH

  const parts = []
  parts.push(`<?xml version="1.0" encoding="UTF-8"?>`)
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${cardW * 2}" height="${cardH * 2}" viewBox="0 0 ${cardW} ${cardH}">`,
  )
  parts.push(
    `  <style>text { font-family: "Liberation Sans", "Inter", "DejaVu Sans", Arial, sans-serif; letter-spacing: -0.1px; }</style>`,
  )
  parts.push(`  <rect x="0" y="0" width="${cardW}" height="${cardH}" fill="#FBFBF9" />`)
  parts.push(
    `  <rect x="8" y="8" width="${cardW - 16}" height="${cardH - 16}" rx="8" fill="#FFFFFF" stroke="#DCE0E6" stroke-width="1" />`,
  )
  parts.push(`  <line x1="8" y1="11" x2="${cardW - 8}" y2="11" stroke="#1E6B52" stroke-width="3" />`)

  if (titleCaption) {
    const cleanCap = titleCaption.length > 96 ? `${titleCaption.slice(0, 93)}...` : titleCaption
    parts.push(
      `  <text x="${outerPad + 2}" y="${outerPad + 16}" fill="#1E6B52" font-size="10.5" font-weight="700">${escapeXml(cleanCap)}</text>`,
    )
  }

  const tableTop = outerPad + topTitleH
  // Outer table frame
  parts.push(
    `  <rect x="${outerPad}" y="${tableTop}" width="${innerW}" height="${tableH}" rx="5" fill="#FFFFFF" stroke="#DCE0E6" stroke-width="1" />`,
  )
  // Header background
  parts.push(
    `  <rect x="${outerPad}" y="${tableTop}" width="${innerW}" height="${headerH}" rx="5" fill="#F3F5F8" />`,
  )
  parts.push(
    `  <line x1="${outerPad}" y1="${tableTop + headerH}" x2="${outerPad + innerW}" y2="${tableTop + headerH}" stroke="#CBD2DC" stroke-width="1" />`,
  )

  // Render header text + vertical dividers
  let xCursor = outerPad
  for (let c = 0; c < colCount; c++) {
    if (c > 0) {
      parts.push(
        `  <line x1="${xCursor}" y1="${tableTop}" x2="${xCursor}" y2="${tableTop + tableH}" stroke="#E6E9EF" stroke-width="1" />`,
      )
    }
    const hLines = wrappedHeaders[c]
    hLines.forEach((ln, li) => {
      const y = tableTop + cellPadY + 11.5 + li * lineH
      parts.push(
        `  <text x="${xCursor + cellPadX}" y="${y}" fill="#15181E" font-size="10.5" font-weight="700">${escapeXml(ln)}</text>`,
      )
    })
    xCursor += colWidths[c]
  }

  // Render body rows
  let yCursor = tableTop + headerH
  wrappedRows.forEach((rCols, rIdx) => {
    const rH = rowHeights[rIdx]
    if (rIdx % 2 === 1) {
      parts.push(
        `  <rect x="${outerPad + 0.5}" y="${yCursor}" width="${innerW - 1}" height="${rH}" fill="#FAFBFC" />`,
      )
    }
    if (rIdx > 0) {
      parts.push(
        `  <line x1="${outerPad}" y1="${yCursor}" x2="${outerPad + innerW}" y2="${yCursor}" stroke="#E6E9EF" stroke-width="1" />`,
      )
    }
    let rx = outerPad
    for (let c = 0; c < colCount; c++) {
      if (c > 0) {
        parts.push(
          `  <line x1="${rx}" y1="${yCursor}" x2="${rx}" y2="${yCursor + rH}" stroke="#E6E9EF" stroke-width="1" />`,
        )
      }
      const lines = rCols[c]
      const isLead = c === 0
      lines.forEach((ln, li) => {
        const ty = yCursor + cellPadY + 11 + li * lineH
        parts.push(
          `  <text x="${rx + cellPadX}" y="${ty}" fill="${isLead ? '#15181E' : '#3C424F'}" font-size="10" font-weight="${isLead ? '600' : '400'}">${escapeXml(ln)}</text>`,
        )
      })
      rx += colWidths[c]
    }
    yCursor += rH
  })

  parts.push(
    `  <rect x="${outerPad}" y="${tableTop}" width="${innerW}" height="${tableH}" rx="5" fill="none" stroke="#DCE0E6" stroke-width="1" />`,
  )
  parts.push(
    `  <text x="${outerPad + 4}" y="${cardH - 14}" fill="#5D6472" font-size="10" font-weight="600">Agentic Architect · Decision &amp; Architecture Matrix</text>`,
  )
  parts.push(
    `  <text x="${cardW - outerPad - 4}" y="${cardH - 14}" text-anchor="end" fill="#1E6B52" font-size="10" font-weight="600">agenticarchitect.ai</text>`,
  )
  parts.push(`</svg>`)
  return parts.join('\n')
}

function extractTablesFromMarkdown(rawMdx) {
  const body = rawMdx.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
  const tree = unified().use(remarkParse).use(remarkGfm).parse(body)
  const tables = []
  let lastHeading = ''
  for (const node of tree.children) {
    if (node.type === 'heading') {
      lastHeading = plainTextFromMdast(node).trim()
    } else if (node.type === 'table' && Array.isArray(node.children) && node.children.length >= 2) {
      const headers = (node.children[0].children || []).map(cell => plainTextFromMdast(cell).trim())
      const rows = node.children
        .slice(1)
        .map(row => (row.children || []).map(cell => plainTextFromMdast(cell).trim()))
      tables.push({ headers, rows, heading: lastHeading })
    }
  }
  return tables
}

export async function renderAllArticleTables() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const files = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.mdx')).sort()
  let totalPngs = 0

  for (const file of files) {
    const slug = file.replace(/\.mdx$/, '')
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8')
    const tables = extractTablesFromMarkdown(raw)
    for (let i = 0; i < tables.length; i++) {
      const t = tables[i]
      const svg = buildTableCardSvg(t.headers, t.rows, t.heading.toUpperCase())
      const outPath = path.join(OUT_DIR, `${slug}-table-${i + 1}.png`)
      await sharp(Buffer.from(svg))
        .png({ compressionLevel: 9, palette: true, quality: 94 })
        .toFile(outPath)
      totalPngs += 1
    }
  }

  // Also render cornerstone 4-layer table for /what-is-an-agentic-architect (Substack Post #2)
  const cornerstoneSvg = buildTableCardSvg(
    ['Layer', 'Core Asset Your Team Owns', 'Operational Failure Prevented'],
    [
      [
        '01. Owned Context',
        'Plain Markdown folder (operating-rules.md, qualification rubric, 5 gold examples, intake SKILL.md)',
        'Monday morning prompt amnesia and trapped vendor memory',
      ],
      [
        '02. Tiered Routing',
        '80% fast workhorse, 15% citation-locked search, 5% deep reasoning, ZDR or local open weights on Red data',
        'Paying flagship prices or leaking sensitive files on routine chores',
      ],
      [
        '03. Scoped Harness',
        'Read-only MCP defaults, per-run token ceilings, schema checks, and 25-case binary eval suites',
        'Silent prompt regressions and runaway retry loops',
      ],
      [
        '04. Human Gate',
        'Rung-2 Draft-First staging in Gmail, Docs, Linear, or Git PRs for a 10-second human review',
        'Autonomous external mistakes reaching clients or regulators',
      ],
    ],
    'THE 4-LAYER AGENTIC ARCHITECT OPERATING STACK',
  )
  await sharp(Buffer.from(cornerstoneSvg))
    .png({ compressionLevel: 9, palette: true, quality: 94 })
    .toFile(path.join(OUT_DIR, 'what-is-an-agentic-architect-table-1.png'))
  totalPngs += 1

  return totalPngs
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  renderAllArticleTables()
    .then(n =>
      console.log(`[render-article-tables] Rendered ${n} high-DPI 2x table PNGs to public/images/tables/`),
    )
    .catch(err => {
      console.error(err)
      process.exit(1)
    })
}
