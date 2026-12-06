#!/usr/bin/env node
/**
 * Weekly Research, HN Builds, Benchmarks & Hot-Takes Radar
 *
 * Pulls live last-7-day high-signal stories from Hacker News Algolia API across
 * Sophia's 4 rotating editorial pillars:
 *   1. Show HN Builds vs. Production Reality
 *   2. Model Comparisons & Benchmark Reality Checks
 *   3. Sovereign AI & Workflow Automation Economics
 *   4. Research & Industry Teardowns
 *
 * Writes a clean, zero-semicolon, zero-em-dash weekly brief to:
 *   content/radar/YYYY-MM-DD-weekly-brief.md
 *
 * Strictly draft-only. Never auto-publishes or emails anything.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const RADAR_DIR = path.join(ROOT, 'content', 'radar')

const FOURTEEN_DAYS_AGO = Math.floor((Date.now() - 14 * 86400 * 1000) / 1000)

const FEEDS = [
  { tag: 'show_hn', q: 'agent', minPoints: 20 },
  { tag: 'show_hn', q: 'llm', minPoints: 20 },
  { tag: 'show_hn', q: 'mcp', minPoints: 15 },
  { tag: 'show_hn', q: 'workflow', minPoints: 15 },
  { tag: 'story', q: 'benchmark', minPoints: 50 },
  { tag: 'story', q: 'SWE-bench', minPoints: 20 },
  { tag: 'story', q: 'MCP', minPoints: 40 },
  { tag: 'story', q: 'n8n', minPoints: 20 },
  { tag: 'story', q: 'a16z', minPoints: 30 },
  { tag: 'story', q: 'Claude', minPoints: 80 },
  { tag: 'story', q: 'Gemini', minPoints: 80 },
  { tag: 'story', q: 'DeepSeek', minPoints: 60 },
  { tag: 'story', q: 'local LLM', minPoints: 40 },
  { tag: 'story', q: 'agent', minPoints: 80 },
]

function classifyPillar(item) {
  const t = item.title.toLowerCase()
  if (t.startsWith('show hn')) return 'Show HN Builds vs. Production Reality'
  if (/(benchmark|swe-bench|eval|deepseek|gemini|claude|gpt|qwen|llama|coding model|weights)/i.test(t)) {
    return 'Model Comparisons & Benchmark Reality Checks'
  }
  if (/(n8n|zapier|make\.com|workato|uipath|mcp|workflow|self-host|sovereign|local|ollama|pricing|vpc)/i.test(t)) {
    return 'Sovereign AI & Workflow Automation Economics'
  }
  return 'Research & Industry Teardowns'
}

async function fetchFeed({ tag, q, minPoints }) {
  const url = new URL('https://hn.algolia.com/api/v1/search')
  url.searchParams.set('query', q)
  url.searchParams.set('tags', tag)
  url.searchParams.set('numericFilters', `created_at_i>${FOURTEEN_DAYS_AGO},points>=${minPoints}`)
  url.searchParams.set('hitsPerPage', '10')

  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) })
  if (!res.ok) throw new Error(`HN Algolia HTTP ${res.status}`)
  const data = await res.json()
  return (data.hits || []).map(h => ({
    id: h.objectID,
    title: String(h.title || '').replace(/\u2014/g, ':').replace(/;/g, ',').trim(),
    url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
    hnUrl: `https://news.ycombinator.com/item?id=${h.objectID}`,
    points: h.points || 0,
    comments: h.num_comments || 0,
    createdAt: String(h.created_at || '').slice(0, 10),
  }))
}

async function main() {
  const today = new Date().toISOString().slice(0, 10)
  fs.mkdirSync(RADAR_DIR, { recursive: true })

  const allHits = []
  const settled = await Promise.allSettled(FEEDS.map(fetchFeed))
  for (const r of settled) {
    if (r.status === 'fulfilled') allHits.push(...r.value)
  }

  // Dedupe & rank by engagement score
  const byId = new Map()
  for (const item of allHits) {
    if (!item.title) continue
    if (!byId.has(item.id)) byId.set(item.id, item)
  }

  const pillars = [
    'Show HN Builds vs. Production Reality',
    'Model Comparisons & Benchmark Reality Checks',
    'Sovereign AI & Workflow Automation Economics',
    'Research & Industry Teardowns',
  ]

  const grouped = new Map(pillars.map(p => [p, []]))
  for (const item of byId.values()) {
    const pillar = classifyPillar(item)
    grouped.get(pillar).push(item)
  }

  const lines = [
    `# Weekly Editorial Radar (${today})`,
    '',
    'Live signal dossier pulled from Hacker News across all four editorial pillars. Pick one flagship Tuesday essay angle and polish two or three short hot takes for Substack Notes and LinkedIn.',
    '',
    '---',
    '',
  ]

  const topPicks = []
  for (const pillar of pillars) {
    const ranked = grouped
      .get(pillar)
      .sort((a, b) => b.points + b.comments * 1.5 - (a.points + a.comments * 1.5))
      .slice(0, 5)

    lines.push(`## ${pillar}`)
    lines.push('')
    if (ranked.length === 0) {
      lines.push('- No high-signal HN stories matched this cycle. Pair with a live Tavily web search for new lab or VC reports.')
    } else {
      for (const it of ranked) {
        lines.push(
          `- **[${it.title}](${it.url})** (${it.points} pts, ${it.comments} comments, [HN thread](${it.hnUrl}))`,
        )
      }
      topPicks.push({ ...ranked[0], pillar })
    }
    lines.push('')
  }

  lines.push('---')
  lines.push('')
  lines.push('## Creative Synthesis Collisions (Combine 2+ Signals: Never Recap Just One)')
  lines.push('')
  lines.push('Do not summarize any single headline below. Pair two stories from different pillars to expose a hidden incentive, architectural break, or market shift:')
  lines.push('')

  if (topPicks.length >= 2) {
    const pairs = [
      [topPicks[0], topPicks[2] || topPicks[1], 'Viral build meets enterprise incentive or security boundary'],
      [topPicks[1], topPicks[3] || topPicks[0], 'Model behavior reality check meets macro industry research'],
      [topPicks[2] || topPicks[0], topPicks[3] || topPicks[1], 'Sovereign protocol shift meets real-world buyer or user behavior'],
    ]
    pairs.forEach(([a, b, lens], idx) => {
      lines.push(`### Collision Pitch ${idx + 1}: ${lens}`)
      lines.push(`- **Signal A (${a.pillar}):** [${a.title}](${a.url}) (${a.points} pts, [HN](${a.hnUrl}))`)
      lines.push(`- **Signal B (${b.pillar}):** [${b.title}](${b.url}) (${b.points} pts, [HN](${b.hnUrl}))`)
      lines.push('- **Synthesis question:** What hidden pattern do these two stories reveal together that neither author noticed alone?')
      lines.push('- **Visual idea:** One custom ink-and-wash illustration capturing the tension between Signal A and Signal B.')
      lines.push('')
    })
  }

  lines.push('---')
  lines.push('')
  lines.push('## Flagship Essay Gate (Must Score >= 18/25 Before Scheduling)')
  lines.push('')
  lines.push('- Forwardability (1 to 5): Would a PM or engineering leader share this in Slack?')
  lines.push('- Real hook (1 to 5): Anchored to primary data, live pricing, or a real test?')
  lines.push('- Honest balance (1 to 5): Credits what free or existing tools still do well?')
  lines.push('- Visual clarity (1 to 5): 750 to 1,150 words, short headings, minimal code, ink illustrations?')
  lines.push('- House style pass (Pass/Fail): Zero semicolons in prose, zero em-dashes, unified conclusion.')
  lines.push('')

  const outPath = path.join(RADAR_DIR, `${today}-weekly-brief.md`)
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8')
  console.log(`[weekly-research-radar] wrote ${outPath} (${byId.size} unique stories scanned, ${topPicks.length} pillar leads)`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
