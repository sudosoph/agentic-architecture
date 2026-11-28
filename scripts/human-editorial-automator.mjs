#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  checkHumanVoice,
  draftNewsReaction,
  draftSituationalReplyOptions,
  draftWarmScopingFollowup,
} from './comment-copilot.mjs'

export { draftNewsReaction, draftWarmScopingFollowup }

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DEFAULT_ROOT = path.resolve(__dirname, '..')

const CORE_HUMAN_COPY_FILES = [
  'app/(site)/page.tsx',
  'app/(site)/about/page.tsx',
  'app/(site)/courses/page.tsx',
  'app/(site)/work-with-me/page.tsx',
  'app/(site)/teaching/page.tsx',
  'app/(site)/what-is-an-agentic-architect/page.tsx',
  'app/(site)/masterclass/page.tsx',
  'app/(site)/research/page.tsx',
  'app/(site)/boulder/page.tsx',
  'app/(site)/fractional-ai-cto/page.tsx',
  'lib/curriculum.ts',
]

// Catches solo-founder -> stiff agency drift ("We run tailored...", "We evaluate...", "We avoid...")
// while allowing natural reader/joint phrasing ("Do we need...", "Whether we work together...").
const AGENCY_WE_DRIFT_RE =
  /\b(?:We\s+(?:run|evaluate|avoid|architect|deploy|deliver|offer|provide|specialize|build)|through\s+our\s+hands-on|Start\s+with\s+our\s+\d+|Read\s+our\s+compiled|Browse\s+our\s+systems)\b/

export function auditSiteHumanCopy(rootDir = DEFAULT_ROOT) {
  const issues = []

  for (const rel of CORE_HUMAN_COPY_FILES) {
    const abs = path.join(/*turbopackIgnore: true*/ rootDir, rel)
    if (!fs.existsSync(abs)) continue
    const raw = fs.readFileSync(abs, 'utf8')

    const voiceCheck = checkHumanVoice(raw)
    for (const v of voiceCheck.issues) {
      issues.push(`${rel}: ${v}`)
    }

    const match = raw.match(AGENCY_WE_DRIFT_RE)
    if (match) {
      issues.push(`${rel}: stiff corporate "we/our" agency drift ("${match[0]}")`)
    }
  }

  return {
    ok: issues.length === 0,
    checkedFiles: CORE_HUMAN_COPY_FILES,
    issues,
  }
}

export function runSituationalAutomator(args = {}) {
  const situation = args.situation || 'audit-copy'

  if (situation === 'reply') {
    const options = draftSituationalReplyOptions({
      commenterName: args.name || 'Reader',
      commentBody: args.comment || '',
    })
    return { situation: 'reply', options }
  }

  if (situation === 'news') {
    return draftNewsReaction({
      headline: args.headline,
      source: args.source,
      take: args.take,
    })
  }

  if (situation === 'inquiry') {
    return draftWarmScopingFollowup({
      name: args.name,
      company: args.company,
      bottleneck: args.bottleneck,
    })
  }

  return auditSiteHumanCopy(args.rootDir || DEFAULT_ROOT)
}

function parseCliArgs(argv) {
  const out = {}
  for (const token of argv) {
    if (!token.startsWith('--')) continue
    const eq = token.indexOf('=')
    if (eq === -1) {
      out[token.slice(2)] = 'true'
    } else {
      out[token.slice(2, eq)] = token.slice(eq + 1)
    }
  }
  return out
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const cli = parseCliArgs(process.argv.slice(2))
  const result = runSituationalAutomator(cli)

  if (cli.situation === 'audit-copy' || !cli.situation) {
    if (!result.ok) {
      console.error('[human-editorial-automator] Copy audit found issues:')
      for (const issue of result.issues) console.error(`  - ${issue}`)
      process.exit(1)
    }
    console.log(
      `[human-editorial-automator] PASSED human copy check across ${result.checkedFiles.length} core buyer files (first-person voice, zero robotic cliches, zero em-dashes).`,
    )
  } else {
    console.log(JSON.stringify(result, null, 2))
  }
}
