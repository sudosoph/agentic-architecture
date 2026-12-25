#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseFrontmatter } from './generate-blog-manifest.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DEFAULT_ROOT = path.resolve(__dirname, '..')

const EMPLOYER_GOOGLE_RE =
  /Google\s*\((?:Boulder|personal|views)|Google\*|\b(?:enablement\s+at|systems\s+&\s+enablement\s+at)\s+Google\b/i

const STALE_WORKSHOP_SLOGAN_RE =
  /\b(?:train(?:ed|ing)\s+(?:more\s+than\s+)?300\+?\s+(?:founders|operators)|300\+\s+trained\s+(?:live|at))\b/i

const FORBIDDEN_SUBSTRINGS = [
  { token: 'sudosoph', reason: 'Retired personal handle (sudosoph)' },
  { token: 'section.io', reason: 'CV/employer leak (Section.io)' },
  { token: 'webscale', reason: 'CV/employer leak (Webscale)' },
  { token: 'angel investor', reason: 'Personal bio leak (angel investor)' },
  { token: '79 nps', reason: 'Resume metric leak (79 NPS)' },
  { token: '$70m', reason: 'Resume metric leak ($70M)' },
  { token: 'patent-pending', reason: 'Employer/patent leak' },
  { token: 'ai patent', reason: 'Employer/patent leak' },
  { token: 'personal capacity', reason: 'Employer disclaimer leak' },
  { token: 'personal-capacity', reason: 'Employer disclaimer leak' },
  { token: 'views my own', reason: 'Employer disclaimer leak' },
  { token: 'views her own', reason: 'Employer disclaimer leak' },
  { token: 'fellow at meta', reason: 'CV/employer leak (Meta)' },
  { token: 'software at meta', reason: 'CV/employer leak (Meta)' },
  { token: '$250,000', reason: 'Salary table leak ($250,000)' },
  { token: '$450,000', reason: 'Salary table leak ($450,000)' },
  { token: '$300k', reason: 'Salary anchor leak ($300K)' },
  { token: '$350k', reason: 'Salary anchor leak ($350K)' },
  { token: '$65,000', reason: 'Coordinator salary anchor leak ($65,000)' },
  { token: '$65k', reason: 'Coordinator salary anchor leak ($65K)' },
  { token: '$297', reason: 'Legacy price tag ($297)' },
  { token: '$397', reason: 'Legacy price tag ($397)' },
  { token: '$497', reason: 'Legacy price tag ($497)' },
  { token: '$997', reason: 'Legacy price tag ($997)' },
  { token: '$1,497', reason: 'Legacy price tag ($1,497)' },
  { token: '$7,500', reason: 'Rate-card price tag ($7,500)' },
  { token: '$15,000', reason: 'Rate-card price tag ($15,000)' },
  { token: '$750', reason: 'Rate-card price tag ($750)' },
  { token: '$2,500', reason: 'Rate-card price tag ($2,500)' },
  { token: '$1,800', reason: 'Rate-card price tag ($1,800)' },
  { token: 'save $691', reason: 'Slop discount badge (Save $691)' },
  { token: 'zero dropped leads', reason: 'AI bravado pill (Zero Dropped Leads)' },
  { token: 'reclaims ', reason: 'Stale status pill (Reclaims ...)' },
  { token: 'productive friction', reason: 'Retired jargon (Productive Friction)' },
  { token: 'productive-friction', reason: 'Retired jargon slug (productive-friction)' },
  { token: 'voice.md', reason: 'Retired template artifact (voice.md)' },
  { token: 'icp.md', reason: 'Retired template artifact (icp.md)' },
  { token: 'brand brain', reason: 'Retired phrase (Brand Brain)' },
  { token: 'company context vault', reason: 'Retired phrase (Company Context Vault; use Shared Context Folder)' },
  { token: 'ai org chart', reason: 'Retired phrase (AI Org Chart)' },
  { token: '80/15/5', reason: 'Retired synthetic ratio framework (80/15/5)' },
  { token: '80 / 15 / 5', reason: 'Retired synthetic ratio framework (80 / 15 / 5)' },
  { token: '80/10/5', reason: 'Retired synthetic ratio framework (80/10/5)' },
  { token: '80/20', reason: 'Retired synthetic ratio framework (80/20)' },
  { token: '95/5', reason: 'Retired synthetic ratio framework (95/5)' },
  { token: '20/80', reason: 'Retired synthetic ratio framework (20/80)' },
  { token: '15/50/25/10', reason: 'Retired synthetic ratio framework (15/50/25/10)' },
  { token: '15 / 50 / 25 / 10', reason: 'Retired synthetic ratio framework (15 / 50 / 25 / 10)' },
  { token: '4-bucket', reason: 'Retired bucket jargon (4-bucket)' },
  { token: 'four-bucket', reason: 'Retired bucket jargon (four-bucket)' },
  { token: '4-lane', reason: 'Retired lane jargon (4-lane)' },
  { token: 'four-lane', reason: 'Retired lane jargon (four-lane)' },
  { token: '3-tier', reason: 'Retired tier jargon (3-tier)' },
  { token: 'three-tier', reason: 'Retired tier jargon (three-tier)' },
  { token: '4-layer', reason: 'Retired layer jargon (4-layer)' },
  { token: 'four-layer', reason: 'Retired layer jargon (four-layer)' },
  { token: '5 levels', reason: 'Retired listicle framework (5 Levels)' },
  { token: '6-workflow', reason: 'Retired listicle framework (6-Workflow)' },
  { token: '6 back-office', reason: 'Retired listicle framework (6 Back-Office)' },
  { token: 'rung-2', reason: 'Retired jargon (Rung-2)' },
  { token: 'green/amber/red', reason: 'Retired color-tier jargon (Green/Amber/Red)' },
  { token: 'green / amber / red', reason: 'Retired color-tier jargon (Green / Amber / Red)' },
  { token: 'red-tier', reason: 'Retired color-tier jargon (Red-tier)' },
  { token: 'amber-tier', reason: 'Retired color-tier jargon (Amber-tier)' },
  { token: 'green-tier', reason: 'Retired color-tier jargon (Green-tier)' },
  { token: '8-week accelerator', reason: 'Retired unbuilt offer (8-Week Accelerator)' },
  { token: 'vip audit', reason: 'Retired offer label (VIP Audit)' },
  { token: 'agentic architect lab', reason: 'Retired unbuilt offer (Agentic Architect Lab)' },
  { token: 'founding lab', reason: 'Retired unbuilt offer (Founding Lab)' },
  { token: '60-min masterclass', reason: 'Retired offer label (60-Min Masterclass)' },
  { token: 'free 20-minute starter kit', reason: 'Retired offer label (Free 20-Minute Starter Kit)' },
  { token: 'before going independent', reason: 'Inaccurate bio (Sophia is currently employed)' },
  { token: 'previously at google', reason: 'Inaccurate bio (Sophia currently leads AI workshops at Google)' },
  { token: 'formerly at google', reason: 'Inaccurate bio (Sophia currently leads AI workshops at Google)' },
  { token: 'founder, agentic architect', reason: 'Retired bio title (Founder, Agentic Architect)' },
  { token: 'steal this starter spec', reason: 'Robotic prompt-bro template header (Steal this starter spec)' },
  { token: 'reference franchises', reason: 'Awkward marketing jargon (Reference Franchises)' },
  { token: 'self-fixing documentation agent', reason: 'Fabricated demo reference (self-fixing documentation agent)' },
  { token: 'self-fixing-docs-agent', reason: 'Fabricated demo slug (self-fixing-docs-agent)' },
  { token: '95 minutes a day', reason: 'Unverified blanket inbox claim (95 minutes a day)' },
  { token: '80 inbound emails', reason: 'Unverified blanket inbox claim (80 inbound emails)' },
  { token: 'cuts spend 75%', reason: 'Unverified blanket savings claim (cuts spend 75%)' },
  { token: "in today's fast-paced", reason: 'AI slop cliché' },
  { token: 'unlock the power', reason: 'AI slop cliché' },
  { token: 'game-changer', reason: 'AI slop cliché' },
  { token: 'delve', reason: 'AI slop cliché' },
  { token: 'monday morning', reason: 'Banned AI cliché (Monday morning)' },
  { token: 'below the waterline', reason: 'Banned cliché (below the waterline)' },
  { token: 'tool adoption is an operating habit', reason: 'Banned LinkedIn-bro aphorism' },
  { token: 'lesbians who tech', reason: 'Unverified credential claim' },
  { token: 'cu boulder', reason: 'Private personal plan (do not call out CU Boulder on public site)' },
  { token: 'university of colorado', reason: 'Private personal plan (do not call out University of Colorado)' },
  { token: 'leeds school', reason: 'Private personal plan (do not call out Leeds School)' },
  { token: 'atlas institute', reason: 'Private personal plan (do not call out ATLAS Institute)' },
  { token: 'operators trained', reason: 'Coach-speak vanity slogan (use specific workshop/team/talk counts instead)' },
  { token: 'founders and operators trained live', reason: 'Inflated single-event phrasing (use 3 live workshops with 300+ participants)' },
  { token: 'listmonk', reason: 'Off-brand sysadmin tool (Listmonk)' },
  { token: 'cal.com/sophia-stein/audit', reason: 'Dead HTTP 404 Cal.com slug (audit)' },
  { token: 'cal.com/sophia-stein/office-hours', reason: 'Dead HTTP 404 Cal.com slug (office-hours)' },
  {
    token: 'cal.com/sophia-stein/accelerator-founding',
    reason: 'Dead HTTP 404 Cal.com slug (accelerator-founding)',
  },
  {
    token: 'architect-audit-bsw',
    reason: 'Dead BSW Cal.com slug (architect-audit-bsw)',
  },
  { token: '/contact?subject=', reason: 'Fake /contact?subject= checkout or inquiry hack' },
]

const VALID_STATIC_ROUTES = new Set([
  '/',
  '/about',
  '/blog',
  '/courses',
  '/academy',
  '/accelerator',
  '/teaching',
  '/work-with-me',
  '/fractional-ai-cto',
  '/research',
  '/sovereign-stack',
  '/what-is-an-agentic-architect',
  '/masterclass',
  '/starter-kit',
  '/guides',
  '/guides/booking-agent',
  '/stack',
  '/boulder',
  '/bsw',
  '/bsw/tutorial',
  '/bsw/setup',
  '/bsw/templates',
  '/bsw/handouts',
  '/now',
  '/sponsor',
  '/contact',
  '/tools',
  '/rss.xml',
])

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.next', '.open-next', '.git'].includes(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walkFiles(full, out)
    } else {
      out.push(full)
    }
  }
  return out
}

export function runBrandQualityGate(rootDir = DEFAULT_ROOT) {
  const violations = []

  const scanTargets = [
    'app',
    'components',
    'lib',
    'content/blog',
    'content/curriculum',
    'content/courses',
    'content/guides',
    'content/bsw',
    'content/book',
    'content/linkedin',
    'content/social',
    'content/queue',
    'public',
  ]

  const rootSingleFiles = ['keystatic.config.ts', 'README.md', 'CLAUDE.md', 'ROADMAP.md']

  const allFiles = []
  for (const relDir of scanTargets) {
    walkFiles(path.join(rootDir, relDir), allFiles)
  }
  for (const single of rootSingleFiles) {
    const p = path.join(rootDir, single)
    if (fs.existsSync(p)) allFiles.push(p)
  }

  for (const absPath of allFiles) {
    const rel = path.relative(rootDir, absPath).replace(/\\/g, '/')
    if (
      rel === 'scripts/brand-quality-gate.mjs' ||
      rel === 'lib/studio-repurposer.ts' ||
      rel.endsWith('.generated.ts') ||
      rel.endsWith('.png') ||
      rel.endsWith('.jpg') ||
      rel.endsWith('.jpeg') ||
      rel.endsWith('.webp') ||
      rel.endsWith('.pdf') ||
      rel.endsWith('.ico') ||
      rel.endsWith('.woff2') ||
      rel.endsWith('.mp4') ||
      rel.endsWith('.webm')
    ) {
      continue
    }

    // Check filenames themselves against retired slugs
    if (rel.toLowerCase().includes('productive-friction') || rel.toLowerCase().includes('sudosoph')) {
      violations.push(`${rel}: filename contains retired slug/handle`)
    }

    const raw = fs.readFileSync(absPath, 'utf8')
    const lower = raw.toLowerCase()

    // 1. Em-dash check (skip pure SVG files)
    if (!rel.endsWith('.svg')) {
      if (raw.includes('\u2014')) {
        violations.push(`${rel}: contains forbidden em-dash (\\u2014)`)
      }
      if (
        /\s--\s/.test(raw) &&
        !rel.endsWith('.tsx') &&
        !rel.endsWith('.ts') &&
        !rel.endsWith('.css')
      ) {
        violations.push(`${rel}: contains forbidden spaced double-hyphen ( -- )`)
      }
    }

    // 2. Forbidden substring check
    for (const { token, reason } of FORBIDDEN_SUBSTRINGS) {
      if (lower.includes(token)) {
        violations.push(`${rel}: ${reason} ("${token}")`)
      }
    }

    // 3. Employer "Google" leak check & stale workshop slogan regex check
    if (EMPLOYER_GOOGLE_RE.test(raw)) {
      violations.push(`${rel}: contains employer/bio "Google" reference`)
    }
    if (STALE_WORKSHOP_SLOGAN_RE.test(raw)) {
      violations.push(`${rel}: contains stale single-event 300+ operators/founders slogan`)
    }
  }

  // 3a. Also check scripts/*.mjs (excluding this gate file) against stale workshop slogans
  const scriptsFiles = []
  walkFiles(path.join(rootDir, 'scripts'), scriptsFiles)
  for (const absPath of scriptsFiles) {
    const rel = path.relative(rootDir, absPath).replace(/\\/g, '/')
    if (rel === 'scripts/brand-quality-gate.mjs') continue
    const raw = fs.readFileSync(absPath, 'utf8')
    if (STALE_WORKSHOP_SLOGAN_RE.test(raw) || raw.toLowerCase().includes('operators trained')) {
      violations.push(`${rel}: contains stale 300+ operators/founders workshop slogan`)
    }
  }

  // 3b. Verify editorial-and-site-qc/SKILL.md has zero literal em-dashes
  const qcSkillPath = path.join(rootDir, '.agents/skills/editorial-and-site-qc/SKILL.md')
  if (fs.existsSync(qcSkillPath)) {
    const skillRaw = fs.readFileSync(qcSkillPath, 'utf8')
    if (skillRaw.includes('\u2014')) {
      violations.push('.agents/skills/editorial-and-site-qc/SKILL.md: contains forbidden em-dash')
    }
  }

  // 3c. Generated Manifest Integrity Checks (no broken <svg>...<pre>, no raw &#x entities in TOC, no em-dashes)
  for (const genRel of [
    'lib/blog-manifest.generated.ts',
    'lib/curriculum-manifest.generated.ts',
    'lib/guides-manifest.generated.ts',
    'lib/bsw-manifest.generated.ts',
  ]) {
    const genPath = path.join(rootDir, genRel)
    if (!fs.existsSync(genPath)) continue
    const genRaw = fs.readFileSync(genPath, 'utf8')
    if (
      /<figure\b(?:(?!<\/figure>)[\s\S])*?<pre>/i.test(genRaw) ||
      /<svg\b(?:(?!<\/svg>)[\s\S])*?<pre>/i.test(genRaw) ||
      /<pre><code>[^<]*&#x3C;(?:rect|line|polygon|figcaption)\b/i.test(genRaw)
    ) {
      violations.push(`${genRel}: contains broken <pre><code> block inside inline <svg> diagram`)
    }
    const tocMatches = [...genRaw.matchAll(/"toc":\s*\[([\s\S]*?)\]/g)]
    for (const [, tocBlock] of tocMatches) {
      if (/&#x[0-9a-f]+;|&#\d+;|&amp;/i.test(tocBlock)) {
        violations.push(`${genRel}: contains undecoded HTML entity inside TOC text`)
        break
      }
    }
    if (genRaw.includes('\u2014')) {
      violations.push(`${genRel}: contains forbidden em-dash`)
    }
  }

  // 4. Coherent Navigation Order Check
  const navPath = path.join(rootDir, 'components/nav.tsx')
  if (fs.existsSync(navPath)) {
    const navSrc = fs.readFileSync(navPath, 'utf8')
    const labels = [...navSrc.matchAll(/label:\s*['"]([^'"]+)['"]/g)].map(m => m[1])
    const expectedNav = ['About', 'Writing', 'Courses', 'Speaking & Teaching']
    if (JSON.stringify(labels) !== JSON.stringify(expectedNav)) {
      violations.push(
        `components/nav.tsx: expected NAV_LINKS ${JSON.stringify(expectedNav)}, got ${JSON.stringify(labels)}`,
      )
    }
    if (!navSrc.includes('Advisory &amp; Labs')) {
      violations.push('components/nav.tsx: missing primary "Advisory & Labs" CTA')
    }
  }

  // 5. Blog Archive Quality, 3-Bullet Briefings, Date Staggering, Diagrams & Internal Link Graph
  const blogDir = path.join(rootDir, 'content/blog')
  const curriculumDir = path.join(rootDir, 'content/curriculum')
  const validCourseRoutes = new Set(
    fs.existsSync(curriculumDir)
      ? fs
          .readdirSync(curriculumDir)
          .filter(f => f.endsWith('.mdx'))
          .map(f => `/courses/${f.replace(/\.mdx$/, '')}`)
      : [],
  )

  if (fs.existsSync(blogDir)) {
    const mdxFiles = fs.readdirSync(blogDir).filter(f => f.endsWith('.mdx')).sort()
    const activeSlugs = new Set(mdxFiles.map(f => f.replace(/\.mdx$/, '')))

    if (mdxFiles.length < 10 || mdxFiles.length > 60) {
      violations.push(
        `content/blog: expected 10..60 focused active essays, found ${mdxFiles.length}`,
      )
    }

    const dateCounts = new Map()
    let svgPostCount = 0

    for (const file of mdxFiles) {
      const raw = fs.readFileSync(path.join(blogDir, file), 'utf8')
      const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
      if (!match) {
        violations.push(`content/blog/${file}: invalid frontmatter`)
        continue
      }
      const [, , body] = match
      const { data } = parseFrontmatter(raw)
      const pubDate = typeof data.publishedDate === 'string' ? data.publishedDate : ''
      if (!/^\d{4}-\d{2}-\d{2}$/.test(pubDate)) {
        violations.push(`content/blog/${file}: missing YYYY-MM-DD publishedDate`)
      } else {
        dateCounts.set(pubDate, (dateCounts.get(pubDate) || 0) + 1)
      }

      if (!Array.isArray(data.briefing) || data.briefing.length < 3) {
        violations.push(
          `content/blog/${file}: requires briefing array with >= 3 scannable bullets (got ${JSON.stringify(data.briefing)})`,
        )
      }

      const proseWithoutCodeOrSvg = raw
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
        .replace(/`[^`]*`/g, ' ')
        .replace(/&[a-zA-Z0-9#]+;/g, ' ')
      if (proseWithoutCodeOrSvg.includes(';')) {
        violations.push(
          `content/blog/${file}: prose semicolon detected (use crisp periods, commas, or colons instead)`,
        )
      }
      if (/^##\s+(?:What Changes Depending on Your Seat|What to Do Monday Morning)\b/im.test(body)) {
        violations.push(
          `content/blog/${file}: AI persona-rubric ending detected (write one unified conclusion for all readers)`,
        )
      }

      if (/<svg[\s>]/i.test(body)) {
        svgPostCount += 1
      }

      const plainWords = body
        .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/```[\s\S]*?```/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length

      const isShortDispatch =
        data.kind === 'dispatch' || data.kind === 'video-dispatch' || /<video[\s>]/i.test(body)
      const minWords = isShortDispatch ? 180 : 520
      const maxWords = 5000
      if (plainWords < minWords || plainWords > maxWords) {
        violations.push(
          `content/blog/${file}: word count ${plainWords} outside crisp ${minWords}..${maxWords} editorial window`,
        )
      }

      // 5b. Anti-Pangram Human-Voice Gate (strictly enforced on all essays published >= 2026-12-20)
      if (pubDate >= '2026-12-20') {
        const bodyNoCode = body
          .replace(/```[\s\S]*?```/g, ' ')
          .replace(/<[^>]+>/g, ' ')
          .trim()
        const firstLine = bodyNoCode.split(/\r?\n/).find(l => l.trim().length > 0)?.trim() || ''
        if (
          /^(?:Every week|Almost every|Every manager|Open a typical|In today['’]s|Imagine\s)/i.test(
            firstLine,
          )
        ) {
          violations.push(
            `content/blog/${file}: AI template opener detected ("${firstLine.slice(0, 48)}...")`,
          )
        }
        if (/\b(?:to be fair|to be clear|crucially|totally reasonable)\b/i.test(bodyNoCode)) {
          violations.push(
            `content/blog/${file}: polite AI hedge cliché detected (cut "To be fair / To be clear / Crucially / totally reasonable")`,
          )
        }
        if (plainWords > 350) {
          const contractions =
            bodyNoCode.match(
              /\b(?:don['’]t|isn['’]t|won['’]t|can['’]t|it['’]s|you['’]re|you['’]ll|you['’]ve|we['’]re|we['’]ve|we['’]ll|doesn['’]t|didn['’]t|haven['’]t|hasn['’]t|that['’]s|they['’]re|they['’]ll|they['’]ve|aren['’]t|wasn['’]t|weren['’]t|wouldn['’]t|shouldn['’]t|couldn['’]t|there['’]s|here['’]s|what['’]s|i['’]m|i['’]ve|i['’]d)\b/gi,
            ) || []
          if (contractions.length < 2) {
            violations.push(
              `content/blog/${file}: Anti-Pangram gate failed (found ${contractions.length} natural contractions in ${plainWords}-word essay; need >= 2)`,
            )
          }
        }
        const boldColonBullets =
          body.match(/^\s*(?:[-*]|\d+\.)\s+\*\*[^*]{2,80}:\*\*/gm) || []
        if (boldColonBullets.length > 2) {
          violations.push(
            `content/blog/${file}: Anti-Pangram gate failed (${boldColonBullets.length} bold-lead-in colon bullets; max 2 per peer forensics)`,
          )
        }
      }

      const mdLinks = [...body.matchAll(/\]\((\/[^)#?\s]*)/g)].map(m => m[1])
      const htmlLinks = [...body.matchAll(/href=["'](\/[^"#?\s]*)/g)].map(m => m[1])
      const allInternalLinks = [...mdLinks, ...htmlLinks]

      if (allInternalLinks.length < 3) {
        violations.push(
          `content/blog/${file}: has only ${allInternalLinks.length} internal links (minimum 3 required for SEO/GEO hub-and-spoke)`,
        )
      }

      for (const href of allInternalLinks) {
        const clean = href.endsWith('/') && href !== '/' ? href.slice(0, -1) : href
        if (clean.startsWith('/blog/')) {
          const targetSlug = clean.slice('/blog/'.length)
          if (!activeSlugs.has(targetSlug)) {
            violations.push(`content/blog/${file}: broken internal blog link ${clean}`)
          }
        } else if (
          clean.startsWith('/downloads/') ||
          clean.startsWith('/slides/') ||
          clean.startsWith('/images/') ||
          clean.startsWith('/videos/')
        ) {
          const diskTarget = path.join(rootDir, 'public', clean)
          if (!fs.existsSync(diskTarget)) {
            violations.push(`content/blog/${file}: missing public asset ${clean}`)
          }
        } else if (!VALID_STATIC_ROUTES.has(clean) && !validCourseRoutes.has(clean)) {
          violations.push(`content/blog/${file}: unknown internal route ${clean}`)
        }
      }
    }

    for (const [date, count] of dateCounts.entries()) {
      if (count > 1) {
        violations.push(
          `content/blog: publishedDate ${date} is shared by ${count} posts (dates must be uniquely staggered)`,
        )
      }
    }

    if (svgPostCount < 2) {
      violations.push(
        `content/blog: expected >= 2 flagship essays with inline <svg> architectural figures, found ${svgPostCount}`,
      )
    }
  }

  // 6. Strict Page-Level Rules (No BSW on Teaching/About/Now; No Waitlists or Skool on Courses)
  for (const relPage of [
    'app/(site)/teaching/page.tsx',
    'app/(site)/about/page.tsx',
    'app/(site)/now/page.tsx',
  ]) {
    const absPage = path.join(rootDir, relPage)
    if (fs.existsSync(absPage)) {
      const pageLower = fs.readFileSync(absPage, 'utf8').toLowerCase()
      if (pageLower.includes('boulder startup week') || pageLower.includes('/bsw')) {
        violations.push(`${relPage}: must not reference Boulder Startup Week or /bsw`)
      }
    }
  }
  const coursesPagePath = path.join(rootDir, 'app/(site)/courses/page.tsx')
  if (fs.existsSync(coursesPagePath)) {
    const coursesLower = fs.readFileSync(coursesPagePath, 'utf8').toLowerCase()
    if (coursesLower.includes('waitlist') || coursesLower.includes('skool')) {
      violations.push('app/(site)/courses/page.tsx: must not reference waitlist or Skool')
    }
  }

  // 7. Visual & Demo Anti-Pattern Gates (No Cartoon AI Art, No Robotic Substack Captions, No Fake HTML Mocks)
  const publicImagesDir = path.join(rootDir, 'public', 'images')
  if (fs.existsSync(publicImagesDir)) {
    for (const img of fs.readdirSync(publicImagesDir)) {
      if (/^(?:editorial|inline)-.*\.(jpg|jpeg|png)$/i.test(img)) {
        violations.push(
          `public/images/${img}: banned AI illustration or inline stock photo (replace with clean 2-font programmatic Swiss Exhibit in public/images/charts/)`,
        )
      }
    }
  }

  const socialDir = path.join(rootDir, 'content', 'social')
  if (fs.existsSync(socialDir)) {
    for (const entry of fs.readdirSync(socialDir)) {
      const payloadPath = path.join(socialDir, entry, 'substack-api-payload.json')
      if (!fs.existsSync(payloadPath)) continue
      const rawPayload = fs.readFileSync(payloadPath, 'utf8')
      if (/\/images\/editorial-/i.test(rawPayload)) {
        violations.push(`content/social/${entry}/substack-api-payload.json: references banned cartoon image`)
      }
      if (/Architectural Diagram:\s*Figure|Illustration comparing/i.test(rawPayload)) {
        violations.push(
          `content/social/${entry}/substack-api-payload.json: contains robotic alt-text caption leak`,
        )
      }
    }
  }

  const mockDemoDir = path.join(rootDir, 'video-studio', 'demo-apps')
  if (fs.existsSync(mockDemoDir) && fs.readdirSync(mockDemoDir).some(f => f.endsWith('.html'))) {
    violations.push(
      'video-studio/demo-apps/: banned mocked HTML demo app (record real local software such as Docker n8n, Ollama, agy, or official MCP Inspector)',
    )
  }

  return {
    ok: violations.length === 0,
    violationCount: violations.length,
    violations,
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = runBrandQualityGate()
  if (!report.ok) {
    console.error(`[brand-quality-gate] FAILED with ${report.violationCount} violation(s):`)
    for (const v of report.violations.slice(0, 60)) {
      console.error(`  - ${v}`)
    }
    if (report.violationCount > 60) {
      console.error(`  ... and ${report.violationCount - 60} more.`)
    }
    process.exit(1)
  }
  console.log(
    '[brand-quality-gate] PASSED: zero CV/salary/slop leaks, coherent nav, 3-bullet briefings, intact SVG figures, decoded TOCs, staggered dates, and >=3 internal links per essay.',
  )
}
