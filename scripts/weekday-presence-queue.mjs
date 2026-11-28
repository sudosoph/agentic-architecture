#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  draftNewsReaction,
  draftSituationalReplyOptions,
  sanitizeHumanText,
} from './comment-copilot.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DEFAULT_OUT = path.resolve(__dirname, '../content/queue/daily-presence.json')

export const PEER_SUBSTACK_FEEDS = [
  { name: 'Ethan Mollick (One Useful Thing)', feedUrl: 'https://www.oneusefulthing.org/feed' },
  { name: 'Claire Vo (ChatPRD)', feedUrl: 'https://www.chatprd.ai/resources/rss.xml' },
  { name: 'Simon Willison', feedUrl: 'https://simonwillison.net/atom/everything/' },
  { name: 'Latent Space', feedUrl: 'https://www.latent.space/feed' },
]

function extractFirstItemTitleAndLink(xmlText) {
  const itemMatch =
    xmlText.match(/<item[\s\S]*?<\/item>/i) || xmlText.match(/<entry[\s\S]*?<\/entry>/i)
  if (!itemMatch) return null
  const block = itemMatch[0]
  const titleMatch = block.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i)
  const linkMatch =
    block.match(/<link>([^<]+)<\/link>/i) || block.match(/<link[^>]+href=["']([^"']+)["']/i)
  if (!titleMatch) return null
  return {
    title: sanitizeHumanText(titleMatch[1].replace(/&amp;/g, '&').replace(/&#8217;/g, "'")),
    url: linkMatch ? linkMatch[1].trim() : '',
  }
}

export async function buildDailyPresencePack({ fetchImpl = globalThis.fetch } = {}) {
  const peerThreads = []

  for (const peer of PEER_SUBSTACK_FEEDS) {
    try {
      const res = await fetchImpl(peer.feedUrl, {
        headers: { 'User-Agent': 'agenticarchitect-presence-radar/1.0' },
      })
      if (!res.ok) continue
      const xml = await res.text()
      const parsed = extractFirstItemTitleAndLink(xml)
      if (!parsed) continue
      const authorFirst = peer.name.split(/\s+/)[0]
      const replyOptions = draftSituationalReplyOptions({
        commenterName: authorFirst,
        commentBody: parsed.title,
      })
      peerThreads.push({
        peer: peer.name,
        latestTitle: parsed.title,
        url: parsed.url,
        suggestedComments: replyOptions,
      })
    } catch {
      // Skip unreachable feed gracefully
    }
  }

  const topHeadline =
    peerThreads[0]?.latestTitle || 'Practical Workflow Automation vs AI Seat Sprawl'
  const todayDrafts = draftNewsReaction({
    headline: topHeadline,
    source: peerThreads[0]?.peer || 'Weekly field notes',
  })

  return {
    generatedAt: new Date().toISOString(),
    tenMinuteHabit: [
      '1. Reply to 1 reader comment on your own Substack (see pending-replies.json or /studio)',
      '2. Leave 2 thoughtful, non-robotic peer comments on Substack Notes/Issues below',
      '3. Post 1 short Substack Note + native LinkedIn observation from todayDrafts',
    ],
    todayDrafts,
    peerThreads: peerThreads.slice(0, 3),
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pack = await buildDailyPresencePack()
  fs.mkdirSync(path.dirname(DEFAULT_OUT), { recursive: true })
  fs.writeFileSync(DEFAULT_OUT, `${JSON.stringify(pack, null, 2)}\n`, 'utf8')
  console.log(
    `[weekday-presence] Wrote ${pack.peerThreads.length} peer thread(s) + today's Substack Note & LinkedIn draft -> content/queue/daily-presence.json`,
  )
}
