#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const QUEUE_PATH = path.join(process.cwd(), 'content/queue/pending-replies.json')

export const ROBOTIC_PHRASES = [
  'spot on',
  'great point',
  'couldn\'t agree more',
  'could not agree more',
  '100% agree',
  'totally agree',
  'love this',
  'thanks for sharing',
  'delve',
  'game-changer',
  'game changer',
  'synergy',
  'in today\'s fast-paced',
  'testament to',
  'unlock the full potential',
  'unleash',
]

export function sanitizeHumanText(text) {
  return String(text || '')
    .replace(/\u2014/g, ', ')
    .replace(/\s--\s/g, ': ')
    .trim()
}

export function checkHumanVoice(text) {
  const raw = String(text || '')
  const lower = raw.toLowerCase()
  const issues = []

  if (raw.includes('\u2014')) {
    issues.push('contains em-dash (\\u2014)')
  }
  if (/\s--\s/.test(raw)) {
    issues.push('contains spaced double-hyphen ( -- )')
  }
  for (const phrase of ROBOTIC_PHRASES) {
    if (lower.includes(phrase)) {
      issues.push(`contains robotic phrase ("${phrase}")`)
    }
  }
  return {
    ok: issues.length === 0,
    issues,
  }
}

export function draftSituationalReplyOptions({ commenterName, commentBody }) {
  const firstName = String(commenterName || 'there').trim().split(/\s+/)[0]
  const body = String(commentBody || '')
  const mentionsApprovalOrRung = /approve|rung|checkpoint|review|volume|read/i.test(body)
  const mentionsCostOrModel = /cost|price|seat|model|open-weight|local|token/i.test(body)

  if (mentionsApprovalOrRung) {
    return {
      optionA: sanitizeHumanText(
        `That distinction matters a lot, ${firstName}. For high-stakes calls like a strategy memo or a tricky client negotiation, jotting down your own read before looking at the draft is the only way not to get anchored by fluent prose.\n\nOn high-volume ops where writing first would eat the whole time savings, the best substitute I've seen is forcing the draft to put its two shakiest assumptions at the very top before the email text, so the reviewer has to make an actual judgment call instead of skimming.`,
      ),
      optionB: sanitizeHumanText(
        `The anchoring effect is the hardest part of Rung 2, ${firstName}. Once an AI draft looks clean, people edit grammar instead of questioning the premise. Have you seen teams actually stick with a write-first habit under deadline pressure, or only on major decisions?`,
      ),
      optionC: sanitizeHumanText(
        `High volume really does turn "human in the loop" into rubber-stamping fast, ${firstName}. Writing your own view first works well for big calls, and for everyday queue triage I like hiding the polished draft until the reviewer checks two raw source facts first.`,
      ),
    }
  }

  if (mentionsCostOrModel) {
    return {
      optionA: sanitizeHumanText(
        `That matches what I'm seeing in team audits right now, ${firstName}. Most of the waste sits in paying frontier seat prices for routine sorting and formatting that a fast workhorse model handles for pennies.\n\nKeeping frontier reasoning for the 20% of tasks with real ambiguity usually cuts the bill without anyone noticing a quality drop.`,
      ),
      optionB: sanitizeHumanText(
        `Curious how you're splitting tasks right now, ${firstName}: are you routing mostly through APIs or keeping a few frontier chat seats around for messy exploratory work?`,
      ),
      optionC: sanitizeHumanText(
        `The seat math gets upside down fast once whole departments get added by default, ${firstName}. Splitting everyday extraction from deep reasoning is usually the cleanest fix.`,
      ),
    }
  }

  return {
    optionA: sanitizeHumanText(
      `Appreciate the thoughtful note, ${firstName}. That tension between keeping workflows fast and keeping someone genuinely accountable is where most rollouts either click or stall.\n\nHow is this showing up in your own day-to-day work right now: are you keeping a manual check in the loop or letting routine runs go straight through?`,
    ),
    optionB: sanitizeHumanText(
      `Curious where you've seen this break first in practice, ${firstName}: on the handoff between tools, or when teammates have to review the output?`,
    ),
    optionC: sanitizeHumanText(
      `Good question to test against real volume, ${firstName}. Starting with one narrow workflow and a clear draft-first check usually surfaces the real edge cases within a week.`,
    ),
  }
}

export function draftHumanReply({ commenterName, commentBody }) {
  return draftSituationalReplyOptions({ commenterName, commentBody }).optionA
}

export function draftNewsReaction({ headline, source = "this week's release", take = '' }) {
  const cleanHeadline = sanitizeHumanText(headline || 'New model pricing and workflow shift')
  const cleanSource = sanitizeHumanText(source)
  const coreAngle = sanitizeHumanText(
    take ||
      'The real story is not benchmark points. It is which recurring workflow steps just got cheap enough to run every morning, and where you still want a human reading the assumptions before anything goes out.',
  )

  return {
    situation: 'news',
    headline: cleanHeadline,
    substackNote: sanitizeHumanText(
      `Been testing what changes after "${cleanHeadline}" (${cleanSource}).\n\n${coreAngle}\n\nIf you run a lean team, the practical move this week is simple: keep one frontier model for messy judgment calls, route routine sorting to a fast low-cost model, and keep a human check on anything client-facing.`,
    ),
    newsletterColdOpen: sanitizeHumanText(
      `Everyone is arguing about benchmarks around ${cleanHeadline}. When I tested how it actually changes Monday-morning work, a much simpler lesson stood out: ${coreAngle}`,
    ),
    linkedinPost: sanitizeHumanText(
      `Quick field note on ${cleanHeadline}.\n\nMost teams react to AI news in one of two ways: ignore it completely, or buy another overlapping monthly tool.\n\n${coreAngle}\n\nWhat I'd check in your stack this week:\n1. Which manual prep step takes 30 minutes of copy-pasting?\n2. Can a fast, cheap model draft 80% of it from a shared folder?\n3. Where does a human still need to sign off before it ships?`,
    ),
  }
}

export function draftWarmScopingFollowup({
  name = 'there',
  company = 'your team',
  bottleneck = 'turning manual prep into a reliable workflow',
}) {
  const firstName = sanitizeHumanText(name).split(/\s+/)[0]
  const cleanCompany = sanitizeHumanText(company)
  const cleanBottleneck = sanitizeHumanText(bottleneck)

  return {
    situation: 'inquiry',
    subject: sanitizeHumanText(`Quick note ahead of our 20-min workflow chat (${cleanCompany})`),
    body: sanitizeHumanText(
      `Hi ${firstName},\n\nLooking forward to speaking soon about ${cleanBottleneck} at ${cleanCompany}. Before we jump on, I reviewed your note so we can spend the whole 20 minutes on practical options rather than background.\n\nOn the call, I'll share an honest read on what you can solve with tools you already pay for, what to skip, and what a small custom workflow sprint would look like if needed.\n\nIf there is one example doc or messy handoff step worth glancing at beforehand, feel free to reply with it here.\n\nWarmly,\nSophia`,
    ),
  }
}

export function loadReplyQueue(filePath = QUEUE_PATH) {
  if (!fs.existsSync(filePath)) return []
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

export function updateReplyStatus(id, updates = {}, filePath = QUEUE_PATH) {
  const { status, editedReply, selectedOption } = updates
  const items = loadReplyQueue(filePath)
  const updated = items.map(item => {
    if (String(item.id) !== String(id)) return item
    return {
      ...item,
      status: status || item.status,
      ...(selectedOption !== undefined ? { selectedOption } : {}),
      draftReply:
        editedReply !== undefined ? sanitizeHumanText(editedReply) : item.draftReply,
      updatedAt: new Date().toISOString(),
    }
  })
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, JSON.stringify(updated, null, 2), 'utf8')
  return updated
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const items = loadReplyQueue()
  const active = items.filter(i => i.status === 'pending_approval' || i.status === 'approved')
  console.log(`Tracked comment replies ready or pending: ${active.length} (total: ${items.length})`)
  for (const p of active) {
    console.log(`\n[${p.id}] (${p.status}) ${p.authorName} on "${p.postTitle}"`)
    console.log(`  URL:           ${p.postUrl}`)
    console.log(`  Their comment: "${p.commentBody}"`)
    console.log(`  Chosen reply:  "${p.draftReply}"`)
  }
}
