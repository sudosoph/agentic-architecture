import type { NextConfig } from 'next'
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

if (process.env.NODE_ENV === 'development') {
  initOpenNextCloudflareForDev()
}

// Permanent 308 redirects for renamed and retired blog slugs (strictly 1-hop to surviving flagship essays so zero redirect chains occur).
const RENAMED_SLUGS: Array<[string, string]> = [
  // Previously renamed slugs remapped 1-hop to surviving flagship essays
  ['the-24-7-sdr', 'the-zero-inbox-agent'],
  ['the-agentic-audit', 'which-ai-to-use-right-now'],
  ['framework-for-builders', 'which-ai-to-use-right-now'],
  ['framework-laptop-thesis', 'which-ai-to-use-right-now'],
  ['96gb-ram-thesis', 'which-ai-to-use-right-now'],
  ['personal-ai-agents-on-amd', 'the-zero-inbox-agent'],
  ['personal-ai-agent-weekend', 'the-zero-inbox-agent'],
  ['ethical-autonomy', 'the-hitl-standard'],
  ['scaling-to-1m-arr-with-2-people', 'which-ai-to-use-right-now'],
  ['personal-agents-tab-instinct-openinstinct-review', 'the-zero-inbox-agent'],
  ['ai-org-chart-for-small-business-founders', 'which-ai-to-use-right-now'],
  ['ai-org-chart', 'which-ai-to-use-right-now'],
  ['how-to-build-an-ai-chief-of-staff-2026', 'the-zero-inbox-agent'],
  ['ai-implementation-program-vs-agency-vs-diy-guide', 'why-team-ai-trainings-fail-and-what-sticks'],
  ['512gb-unified-memory-mini-pcs-local-llm-2026', 'which-ai-to-use-right-now'],
  ['loop-engineering-production-guide-2026', 'two-bugs-that-break-private-ai-workflows'],
  ['google-latest-models-vs-deepseek-4-1-business-guide', 'which-ai-to-use-right-now'],
  ['productive-friction-interview-ai', 'which-ai-to-use-right-now'],
  ['self-hosting-ai-stack-hetzner', 'two-bugs-that-break-private-ai-workflows'],
  ['boulders-ai-frontier', 'ai-agent-conf-nyc-takeaways'],
  ['the-monorepo-advantage', 'ai-dev-sf-takeaways'],
  ['self-healing-cicd', 'two-bugs-that-break-private-ai-workflows'],
  ['the-40k-token-wall', 'ai-dev-sf-takeaways'],
  ['below-the-waterline', 'ai-agent-conf-nyc-takeaways'],
  ['shadow-testing', 'why-every-agent-needs-a-simulation-sandbox'],
  ['swarm-vs-monolith', 'ai-agent-conf-nyc-takeaways'],
  ['reasoning-loops', 'token-budgeting-for-startups'],
  ['agent-experience', 'how-ai-agents-actually-shop'],
  ['hackathon-demo-failure', 'why-every-agent-needs-a-simulation-sandbox'],
  ['marathon-month-recap', 'ai-dev-sf-takeaways'],
  ['pre-release-vs-prod-doc-agent', 'two-bugs-that-break-private-ai-workflows'],
  ['self-fixing-docs-agent', 'two-bugs-that-break-private-ai-workflows'],
  ['seven-conversations', 'why-team-ai-trainings-fail-and-what-sticks'],
  ['three-things-i-got-wrong', 'ai-dev-sf-takeaways'],
  ['mcp-security-audit', 'two-bugs-that-break-private-ai-workflows'],
  ['agent-oauth', 'the-4-legged-identity'],
  ['eval-harness', 'why-every-agent-needs-a-simulation-sandbox'],
  // 30 pruned thin/outdated/duplicate essays mapped cleanly 1-hop to surviving flagship essays
  ['agent-ready-tasks', 'which-ai-to-use-right-now'],
  ['ai-back-office', 'which-ai-to-use-right-now'],
  ['ai-chief-of-staff', 'the-zero-inbox-agent'],
  ['automated-competitive-intelligence', 'which-ai-to-use-right-now'],
  ['autonomous-ai-rig-tailscale-guide', 'two-bugs-that-break-private-ai-workflows'],
  ['coding-agent-infrastructure', 'ai-dev-sf-takeaways'],
  ['cold-email-agent', 'the-zero-inbox-agent'],
  ['cost-quality-pareto-coding-agents', 'token-budgeting-for-startups'],
  ['death-of-the-junior-dev', 'ai-agent-conf-nyc-takeaways'],
  ['document-ocr-for-agents', 'ai-dev-sf-takeaways'],
  ['easy-ai-brand-and-workflow-setup', 'which-ai-to-use-right-now'],
  ['eu-ai-act-deadline', 'ai-vendor-data-liability-and-seat-compression'],
  ['eval-harness-catches-regressions', 'why-every-agent-needs-a-simulation-sandbox'],
  ['forward-deployed-ai-engineering', 'why-team-ai-trainings-fail-and-what-sticks'],
  ['gemini-4-neon-vs-deepseek-v4', 'which-ai-to-use-right-now'],
  ['hire-ai-agency-vs-in-house', 'why-team-ai-trainings-fail-and-what-sticks'],
  ['instinct-ai-vs-tab-review', 'the-zero-inbox-agent'],
  ['local-vs-cloud-inference', 'which-ai-to-use-right-now'],
  ['long-term-memory-for-agents', 'ai-dev-sf-takeaways'],
  ['loop-engineering', 'two-bugs-that-break-private-ai-workflows'],
  ['mac-studio-512gb-vs-dgx-spark', 'which-ai-to-use-right-now'],
  ['mcp-101', 'why-sap-backed-n8n-and-when-zapier-wins'],
  ['mcp-server-audit-2026', 'two-bugs-that-break-private-ai-workflows'],
  ['mixing-and-matching-open-weight-models', 'which-ai-to-use-right-now'],
  ['multi-agent-orchestration-frontier', 'ai-agent-conf-nyc-takeaways'],
  ['seven-workflow-model-stress-test', 'which-ai-to-use-right-now'],
  ['solo-founder-1m-arr', 'which-ai-to-use-right-now'],
  ['three-ways-to-run-open-weight-models', 'which-ai-to-use-right-now'],
  ['vertical-ai-vs-bespoke-api-harnesses', 'ai-vendor-data-liability-and-seat-compression'],
  ['vibe-coding-for-founders', 'why-every-agent-needs-a-simulation-sandbox'],
]

const nextConfig: NextConfig = {
  output: 'standalone',
  skipTrailingSlashRedirect: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/downloads/:file*.md',
        headers: [
          { key: 'Content-Type', value: 'text/markdown; charset=utf-8' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      {
        source: '/downloads/:file*.csv',
        headers: [
          { key: 'Content-Type', value: 'text/csv; charset=utf-8' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      {
        source: '/downloads/:file*.json',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      {
        source: '/downloads/:file*.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/bsw/templates/:file',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/slides/:file*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/:og(opengraph-image.*)',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/:section/:og(opengraph-image.*)',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/blog/:slug/:og(opengraph-image.*)',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/',
        has: [
          {
            type: 'host',
            value: 'www.agenticarchitect.ai',
          },
        ],
        destination: 'https://agenticarchitect.ai',
        permanent: true,
      },
      {
        source: '/:path+',
        has: [
          {
            type: 'host',
            value: 'www.agenticarchitect.ai',
          },
        ],
        destination: 'https://agenticarchitect.ai/:path+',
        permanent: true,
      },
      {
        source: '/agentic-architect',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/what-is-an-agentic-architect',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/now',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/boulder',
        destination: '/teaching',
        permanent: true,
      },
      {
        source: '/bsw',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/bsw/:path*',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/guides',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/guides/:path*',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/starter-kit',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/stack',
        destination: '/blog/which-ai-to-use-right-now',
        permanent: true,
      },
      {
        source: '/research',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/sponsor',
        destination: '/work-with-me',
        permanent: true,
      },
      {
        source: '/fractional-ai-cto',
        destination: '/work-with-me',
        permanent: true,
      },
      {
        source: '/accelerator',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/vault/:token*',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/book',
        destination: '/work-with-me',
        permanent: true,
      },
      {
        source: '/library',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/home/me/agent-workspace',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/downloads/icp-and-offer-positioning.md',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/downloads/voice-md-brand-brain-template.md',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/downloads/corporate-ld-reimbursement-letter.pdf',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/downloads/corporate-ld-reimbursement-letter.md',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/downloads/ld-stipend-approval-letter.md',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/courses/1-3-productive-friction-interview-skills',
        destination: '/courses/1-3-co-intelligent-intake-skills',
        permanent: true,
      },
      ...RENAMED_SLUGS.map(([from, to]) => ({
        source: `/blog/${from}`,
        destination: `/blog/${to}`,
        permanent: true,
      })),
    ]
  },
}

export default nextConfig
