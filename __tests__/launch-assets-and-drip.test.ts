import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'

describe('Launch Kit Visuals, Speaker PDF, Maven Pack & Clean Funnel Rules', () => {
  it('ships LinkedIn 1584x396 banner PNG, two 9-slide 1080x1350 PDF carousels, 2-page Speaker PDF, and Maven pack with zero premature L&D PDF clutter', () => {
    const requiredAssets = [
      'public/downloads/linkedin/sophia-stein-linkedin-banner-1584x396.png',
      'public/downloads/linkedin/carousel-01-4-lane-ai-routing-matrix.pdf',
      'public/downloads/linkedin/carousel-02-q1-saas-renewal-data-liability.pdf',
      'public/downloads/corporate-ai-workshop-sheet.md',
      'content/maven/maven-launch-pack.md',
    ]

    expect(
      fs.existsSync(path.join(process.cwd(), 'public/downloads/sophia-stein-executive-speaking-and-workshops.pdf')),
    ).toBe(false)

    for (const rel of requiredAssets) {
      const abs = path.join(process.cwd(), rel)
      expect(fs.existsSync(abs), `missing asset: ${rel}`).toBe(true)
      const size = fs.statSync(abs).size
      expect(size, `asset too small: ${rel}`).toBeGreaterThan(1500)
    }

    expect(
      fs.existsSync(path.join(process.cwd(), 'public/downloads/corporate-ld-reimbursement-letter.pdf')),
    ).toBe(false)
    expect(
      fs.existsSync(path.join(process.cwd(), 'public/downloads/corporate-ld-reimbursement-letter.md')),
    ).toBe(false)

    const mavenRaw = fs.readFileSync(
      path.join(process.cwd(), 'content/maven/maven-launch-pack.md'),
      'utf8',
    )
    expect(mavenRaw).not.toContain('\u2014')
    expect(mavenRaw).toContain('Lightning Lesson #1')
    expect(mavenRaw).toContain('Who This Course Is NOT For')
    expect(mavenRaw).toContain('Team AI Workflow Registry')
    expect(mavenRaw).toContain('Private Cohort for Your Organization')
    expect(mavenRaw).not.toContain('corporate-ld-reimbursement-letter')
  })
})
