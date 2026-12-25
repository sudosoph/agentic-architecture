import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'

const redirectMock = vi.fn()
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND')
  },
  redirect: (url: string) => {
    redirectMock(url)
    throw new Error(`NEXT_REDIRECT:${url}`)
  },
}))

import CourseModulePage, {
  generateMetadata as genModuleMeta,
  generateStaticParams,
} from '@/app/(site)/courses/[slug]/page'
import StudentVaultRedirectPage from '@/app/(site)/vault/[token]/page'

describe('Public /courses/[slug] Reader & Pruned Stub Redirects', () => {
  it('renders full lesson HTML on unlocked x.1 modules and redirects unfinished x.2..x.5 stubs to /courses#tracks', async () => {
    const openJsx = await CourseModulePage({
      params: Promise.resolve({ slug: '1-1-2026-ai-landscape-model-matrix' }),
    })
    const { container: openDom } = render(openJsx)
    expect(openDom.textContent).toMatch(/Unlocked|Free/i)
    expect(openDom.querySelector('.prose')).not.toBeNull()
    expect(openDom.textContent).toContain('Copy template')
    expect(openDom.textContent).not.toContain('400 vendor invoices')
    expect(openDom.querySelector('img[src="/images/art/which-ai-to-use-right-now.jpg"]')).not.toBeNull()
    const slideAnchor = openDom.querySelector(
      'a[href="/slides/curriculum-01-models-and-landscape"]',
    )
    expect(slideAnchor?.getAttribute('target')).toBe('_blank')

    redirectMock.mockClear()
    await expect(
      CourseModulePage({
        params: Promise.resolve({ slug: '1-2-privacy-shadow-ai-security' }),
      }),
    ).rejects.toThrow('NEXT_REDIRECT:/courses#tracks')
    expect(redirectMock).toHaveBeenCalledWith('/courses#tracks')
  })

  it('only pre-renders the 4 unlocked free lessons and redirects legacy /vault/[token] to /courses', async () => {
    const params = generateStaticParams()
    expect(params).toHaveLength(4)

    const openMeta = await genModuleMeta({
      params: Promise.resolve({ slug: '1-1-2026-ai-landscape-model-matrix' }),
    })
    expect(openMeta.robots).toEqual({ index: true, follow: true })
    expect(openMeta.alternates?.canonical).toBe('/courses/1-1-2026-ai-landscape-model-matrix')

    redirectMock.mockClear()
    expect(() => StudentVaultRedirectPage()).toThrow('NEXT_REDIRECT:/courses')
    expect(redirectMock).toHaveBeenCalledWith('/courses')
  })
})
