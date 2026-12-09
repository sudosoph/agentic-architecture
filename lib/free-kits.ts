import type { BlogTrack } from '@/lib/mdx'

export interface FreeKitSpec {
  id: 'ai-manager-kit' | 'security-checklist' | 'rig-blueprint-01'
  badge: string
  title: string
  headline: string
  sub: string
  buttonLabel: string
  downloadUrl: string
  highlights: string[]
}

export const FREE_KITS: Record<FreeKitSpec['id'], FreeKitSpec> = {
  'ai-manager-kit': {
    id: 'ai-manager-kit',
    badge: 'Free download · AI Manager Kit',
    title: 'The AI Manager Operating Kit',
    headline: 'Get the free AI Manager Operating Kit',
    sub: 'Join Agentic Architect and unlock our 1-page delegation matrix, 10-minute AI review checklist, 5 zero-code workflows, and copy-paste team data policy.',
    buttonLabel: 'Send me the kit',
    downloadUrl: '/downloads/ai-manager-operating-kit.md',
    highlights: [
      '3-lane AI delegation matrix (Automate vs. Draft-First vs. Human-Only)',
      '10-minute AI output review checklist to stop rubber-stamping',
      'Copy-paste 1-page team AI data policy + 5 zero-code workflows',
    ],
  },
  'security-checklist': {
    id: 'security-checklist',
    badge: 'Free download · Security Checklist',
    title: 'The 1-Page Agent Security Pre-Flight Checklist',
    headline: 'Get the free Agent Security Pre-Flight Checklist',
    sub: 'Join Agentic Architect and download the 5-part audit built from real 2025-2026 breaches (EchoLeak, GitHub MCP, Replit DB wipe, Slack AI) before connecting live accounts.',
    buttonLabel: 'Send me the checklist',
    downloadUrl: '/downloads/agent-security-preflight-checklist.md',
    highlights: [
      'How to break the lethal trifecta in code, not prompts',
      'Scoped OAuth token rules + MCP connector vetting checks',
      '15-case worst-day shadow rehearsal before enabling writes',
    ],
  },
  'rig-blueprint-01': {
    id: 'rig-blueprint-01',
    badge: 'Free download · Architecture Blueprint',
    title: 'Inside the Rig Blueprint #01',
    headline: 'Get the free Production Agent Rig Blueprint',
    sub: 'Join Agentic Architect and download the 1-page teardown comparing Stripe Minions, Ramp Inspect, and OpenClaw, plus a lean $150-$500/mo starter stack.',
    buttonLabel: 'Send me the blueprint',
    downloadUrl: '/downloads/inside-the-rig-blueprint-01.md',
    highlights: [
      'Side-by-side table of Stripe, Ramp, and OpenClaw production rigs',
      'The 4 shared rules: isolation, curated tools, code plumbing, and CI gates',
      'Lean $150-$500/mo starter rig architecture for small teams',
    ],
  },
}

const SECURITY_SLUGS = new Set([
  'four-real-ai-agent-breaches',
  'two-bugs-that-break-private-ai-workflows',
  'the-4-legged-identity',
  'the-hitl-standard',
  'what-happens-when-your-agent-has-a-credit-card',
  'vibe-coding-for-founders',
  'why-every-agent-needs-a-simulation-sandbox',
  'mcp-101',
  'eu-ai-act-deadline',
])

const RIG_SLUGS = new Set([
  'inside-the-rig-production-agent-setups',
  'ai-dev-sf-takeaways',
  'ai-agent-conf-nyc-takeaways',
  'why-sap-backed-n8n-and-when-zapier-wins',
  'token-budgeting-for-startups',
  'local-vs-cloud-inference',
  'seven-workflow-model-stress-test',
])

export function getFreeKitForPost(
  slug: string,
  track: BlogTrack,
  tags: string[] = [],
): FreeKitSpec {
  if (SECURITY_SLUGS.has(slug)) return FREE_KITS['security-checklist']
  if (RIG_SLUGS.has(slug)) return FREE_KITS['rig-blueprint-01']

  const lowerTags = tags.map(t => t.toLowerCase())
  if (
    lowerTags.some(t =>
      ['security', 'prompt-injection', 'identity', 'oauth', 'privacy', 'governance'].includes(t),
    )
  ) {
    return FREE_KITS['security-checklist']
  }

  if (track === 'engineering' || track === 'models-rigs') {
    return FREE_KITS['rig-blueprint-01']
  }

  return FREE_KITS['ai-manager-kit']
}
