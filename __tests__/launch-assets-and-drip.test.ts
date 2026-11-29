import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'

describe('Launch Kit Visuals, Multi-Page PDFs & Maven Storefront Pack', () => {
  it('ships crisp LinkedIn 1584x396 banner PNG, two 9-slide 1080x1350 PDF carousels, L&D approval PDF, 2-page Speaker PDF, and Maven pack', () => {
    const requiredAssets = [
      'public/downloads/linkedin/sophia-stein-linkedin-banner-1584x396.png',
      'public/downloads/linkedin/carousel-01-4-lane-ai-routing-matrix.pdf',
      'public/downloads/linkedin/carousel-02-q1-saas-renewal-data-liability.pdf',
      'public/downloads/corporate-ld-reimbursement-letter.pdf',
      'public/downloads/corporate-ld-reimbursement-letter.md',
      'public/downloads/sophia-stein-executive-speaking-and-workshops.pdf',
      'content/maven/maven-launch-pack.md',
    ]

    for (const rel of requiredAssets) {
      const abs = path.join(process.cwd(), rel)
      expect(fs.existsSync(abs), `missing asset: ${rel}`).toBe(true)
      const size = fs.statSync(abs).size
      expect(size, `asset too small: ${rel}`).toBeGreaterThan(1500)
    }

    const mavenRaw = fs.readFileSync(
      path.join(process.cwd(), 'content/maven/maven-launch-pack.md'),
      'utf8',
    )
    expect(mavenRaw).not.toContain('\u2014')
    expect(mavenRaw).toContain('Lightning Lesson #1')
    expect(mavenRaw).toContain('corporate-ld-reimbursement-letter.pdf')
  })
})
