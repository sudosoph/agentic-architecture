'use client'

import { useEffect, useRef } from 'react'
import { trackFunnelEvent } from '@/lib/attribution'

interface ArticleProseEnhancerProps {
  slug: string
  title: string
  html: string
}

export function ArticleProseEnhancer({ slug, html }: ArticleProseEnhancerProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    // Enhance every <pre> code block with a quiet 1-click Copy button
    const pres = Array.from(root.querySelectorAll('pre'))
    pres.forEach(pre => {
      if (pre.dataset.enhanced === 'true') return
      pre.dataset.enhanced = 'true'

      const wrapper = document.createElement('div')
      wrapper.className = 'relative group my-6'
      pre.parentNode?.insertBefore(wrapper, pre)
      pre.style.margin = '0'
      wrapper.appendChild(pre)

      const btn = document.createElement('button')
      btn.type = 'button'
      btn.textContent = 'Copy'
      btn.className =
        'not-prose absolute top-2.5 right-2.5 rounded border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-white/90 hover:bg-black/75 hover:border-white/40 cursor-pointer'
      btn.addEventListener('click', async () => {
        const codeText = pre.querySelector('code')?.textContent || pre.textContent || ''
        try {
          await navigator.clipboard.writeText(codeText.trim())
          btn.textContent = 'Copied'
          trackFunnelEvent('demo_interacted', { slug, control: 'code_template_copied' })
          setTimeout(() => {
            btn.textContent = 'Copy'
          }, 1800)
        } catch {
          // Ignore clipboard restrictions
        }
      })
      wrapper.appendChild(btn)
    })
  }, [slug, html])

  return <div ref={rootRef} className="prose mt-10" dangerouslySetInnerHTML={{ __html: html }} />
}
