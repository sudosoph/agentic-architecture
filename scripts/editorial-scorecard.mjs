#!/usr/bin/env node
/**
 * Automated Must-Read Editorial Scorecard
 *
 * Usage:
 *   node scripts/editorial-scorecard.mjs content/blog/how-ai-agents-actually-shop.mdx
 *   node scripts/editorial-scorecard.mjs --mode=signal content/radar/draft.md
 *
 * Checks objective craft invariants before any essay or live Signal draft is
 * handed to Sophia for review or scheduled on Substack.
 */

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const modeArg = args.find(a => a.startsWith('--mode='))
const mode = modeArg ? modeArg.split('=')[1] : 'deep-dive'
const targetFile = args.find(a => !a.startsWith('--'))

if (!targetFile) {
  console.error('Usage: node scripts/editorial-scorecard.mjs [--mode=deep-dive|signal] <path>')
  process.exit(1)
}

const raw = fs.readFileSync(path.resolve(targetFile), 'utf8')
const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
const fm = fmMatch ? fmMatch[1] : ''
const body = fmMatch ? fmMatch[2] : raw

const titleMatch = fm.match(/^title:\s*"?(.+?)"?\s*$/m) || body.match(/^#\s+(.+)$/m)
const title = titleMatch ? titleMatch[1].trim() : ''

// Strip fenced code blocks and SVG figures for prose checks
const codeBlocks = [...body.matchAll(/```[\w-]*\n([\s\S]*?)```/g)]
const totalCodeLines = codeBlocks.reduce((acc, m) => acc + m[1].trim().split('\n').filter(Boolean).length, 0)

const prose = body
  .replace(/```[\s\S]*?```/g, ' ')
  .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
  .replace(/`[^`]*`/g, ' ')
  .replace(/&[a-zA-Z0-9#]+;/g, ' ')

const words = prose.trim().split(/\s+/).filter(Boolean).length
const h2s = [...prose.matchAll(/^##\s+(.+)$/gm)].map(m => m[1].trim())
const extLinks = [...body.matchAll(/\]\((https?:\/\/(?!agenticarchitect\.ai)[^\s)]+)\)/g)]
const extDomains = new Set(
  extLinks
    .map(m => {
      try {
        return new URL(m[1]).hostname.replace(/^www\./, '')
      } catch {
        return ''
      }
    })
    .filter(Boolean),
)
const hasVisual = /<svg[\s>]|!\[[^\]]*\]\([^)]+\.(?:jpg|png|webp)\)/i.test(body)

const minWords = mode === 'signal' ? 450 : 700
const maxWords = mode === 'signal' ? 900 : 1300

const checks = [
  {
    name: `Word count (${minWords}..${maxWords}w for ${mode})`,
    pass: words >= minWords && words <= maxWords,
    detail: `${words} prose words`,
  },
  {
    name: 'Short, crisp title (<= 68 chars, no dense parenthetical)',
    pass: title.length > 0 && title.length <= 68 && !/\([^)]{18,}\)/.test(title),
    detail: `"${title}" (${title.length} chars)`,
  },
  {
    name: 'Short H2 section headings (<= 62 chars each)',
    pass: h2s.every(h => h.length <= 62 && !/^\d+\.\s+/.test(h)),
    detail: `${h2s.length} headings checked`,
  },
  {
    name: 'Zero semicolons in prose',
    pass: !prose.includes(';'),
    detail: prose.includes(';') ? 'Found semicolon in prose' : '0 found',
  },
  {
    name: 'Zero em-dashes in prose',
    pass: !prose.includes('\u2014') && !prose.includes(' -- '),
    detail: prose.includes('\u2014') || prose.includes(' -- ') ? 'Found em-dash' : '0 found',
  },
  {
    name: 'Zero awkward scare quotes in prose',
    pass: !/"[^"]{2,45}"/.test(prose.replace(/^>.*$/gm, '')),
    detail: 'Checked prose outside blockquotes and code',
  },
  {
    name: 'Minimal code budget (<= 20 fenced code lines)',
    pass: totalCodeLines <= 20,
    detail: `${totalCodeLines} code lines across ${codeBlocks.length} block(s)`,
  },
  {
    name: 'Multi-source synthesis (>= 2 distinct external domains for collisions, >= 1 minimum)',
    pass: extDomains.size >= 1,
    detail: `${extLinks.length} link(s) across ${extDomains.size} external domain(s)${extDomains.size < 2 ? ' (aim for 2+ domains to collide signals)' : ''}`,
  },
  {
    name: 'Explanatory visual present (ink illustration or SVG)',
    pass: hasVisual,
    detail: hasVisual ? 'Visual present' : 'Missing visual',
  },
  {
    name: 'Zero persona-rubric endings or legacy terms',
    pass: !/(What Changes Depending on Your Seat|What to Do Monday Morning|voice\.md|icp\.md|Brand Brain|Skool|80\/15\/5|20\/80)/i.test(
      raw,
    ),
    detail: 'Checked banned patterns',
  },
]

let failed = 0
console.log(`\n=== Editorial Scorecard (${mode}): ${path.basename(targetFile)} ===`)
for (const c of checks) {
  const icon = c.pass ? 'PASS' : 'FAIL'
  if (!c.pass) failed += 1
  console.log(`  [${icon}] ${c.name} -> ${c.detail}`)
}

console.log('\nNext Mandatory Step: Blind Adversarial Reader Audit (must score >= 21/25 before Sophia reviews):')
console.log('  1. Original Collision (1-5) Does it connect 2+ distinct signals into a thesis nobody else wrote?')
console.log('  2. So What? (1-5)           Does paragraph 1 hook a busy PM or CTO in 10 seconds?')
console.log('  3. Fairness (1-5)           Does it give free, cheap, or competing tools fair credit?')
console.log('  4. Forwardability (1-5)     Can a reader drop one chart or 2 lines into Slack and look smart?')
console.log('  5. Fun & Human (1-5)        Does it read like a sharp friend at a whiteboard, not an AI digest?\n')

if (failed > 0) {
  console.error(`FAILED ${failed} objective check(s). Fix before submitting for approval.`)
  process.exit(1)
}
console.log('ALL OBJECTIVE CHECKS PASSED.')
