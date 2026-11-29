'use client'

import { useEffect, useRef } from 'react'
import { SITE_CONFIG } from '@/lib/site-config'
import { trackFunnelEvent } from '@/lib/attribution'

interface ArticleProseEnhancerProps {
  slug: string
  title: string
  html: string
}

function escapeMarkdownCell(text: string): string {
  return text.replace(/\s+/g, ' ').trim().replace(/\|/g, '\\|')
}

function escapeCsvCell(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (/[",\n]/.test(clean)) {
    return `"${clean.replace(/"/g, '""')}"`
  }
  return clean
}

function extractTableData(table: HTMLTableElement): { headers: string[]; rows: string[][] } {
  const headerCells = Array.from(table.querySelectorAll('thead th, tr:first-child th'))
  const headers = headerCells.map(th => (th.textContent || '').replace(/[↑↓↕]/g, '').trim())

  const bodyRowEls =
    table.tBodies.length > 0
      ? Array.from(table.tBodies[0].rows)
      : Array.from(table.querySelectorAll('tr')).slice(headers.length > 0 ? 1 : 0)

  const rows = bodyRowEls
    .filter(tr => !tr.hidden)
    .map(tr => Array.from(tr.cells).map(td => (td.textContent || '').trim()))

  return { headers, rows }
}

export function ArticleProseEnhancer({ slug, title, html }: ArticleProseEnhancerProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const canonicalUrl = `${SITE_CONFIG.siteUrl}/blog/${slug}`

    // 1. Enhance every comparison <table> with filter, column sort, Copy Markdown, Export CSV, and Table PNG
    const tables = Array.from(root.querySelectorAll('table'))
    tables.forEach((table, idx) => {
      if (table.dataset.enhanced === 'true') return
      table.dataset.enhanced = 'true'

      const tableNum = idx + 1
      const wrapper =
        table.parentElement && table.parentElement.classList.contains('table-scroll')
          ? table.parentElement
          : table

      const container = document.createElement('div')
      container.className = 'my-7 rounded-md border border-border bg-surface overflow-hidden'

      const toolbar = document.createElement('div')
      toolbar.className =
        'not-prose flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-border bg-bg text-xs'

      const leftGroup = document.createElement('div')
      leftGroup.className = 'flex items-center gap-2.5 min-w-0'

      const badge = document.createElement('span')
      badge.className = 'font-mono text-[11px] font-medium text-muted shrink-0'
      badge.textContent = `Matrix 0${tableNum}`
      leftGroup.appendChild(badge)

      const tbodyRows =
        table.tBodies.length > 0 ? Array.from(table.tBodies[0].rows) : []

      if (tbodyRows.length >= 3) {
        const filterInput = document.createElement('input')
        filterInput.type = 'search'
        filterInput.placeholder = 'Filter rows...'
        filterInput.setAttribute('aria-label', `Filter rows in matrix ${tableNum}`)
        filterInput.className =
          'rounded border border-border bg-surface px-2 py-1 text-xs text-fg placeholder:text-muted focus:outline-none focus:border-fg/50 w-36 sm:w-44'
        const applyFilter = () => {
          const q = filterInput.value.trim().toLowerCase()
          tbodyRows.forEach(tr => {
            const txt = (tr.textContent || '').toLowerCase()
            tr.hidden = q.length > 0 && !txt.includes(q)
          })
        }
        filterInput.addEventListener('input', applyFilter)
        filterInput.addEventListener('change', applyFilter)
        leftGroup.appendChild(filterInput)
      }

      const rightGroup = document.createElement('div')
      rightGroup.className = 'flex flex-wrap items-center gap-1.5'

      const copyMdBtn = document.createElement('button')
      copyMdBtn.type = 'button'
      copyMdBtn.textContent = 'Copy Markdown'
      copyMdBtn.className =
        'press-scale rounded border border-border bg-surface px-2 py-1 text-[11px] font-medium text-fg hover:border-fg/40 cursor-pointer'
      copyMdBtn.addEventListener('click', async () => {
        const { headers, rows } = extractTableData(table)
        const lines: string[] = []
        if (headers.length > 0) {
          lines.push(`| ${headers.map(escapeMarkdownCell).join(' | ')} |`)
          lines.push(`| ${headers.map(() => '---').join(' | ')} |`)
        }
        rows.forEach(r => {
          lines.push(`| ${r.map(escapeMarkdownCell).join(' | ')} |`)
        })
        lines.push(`\nSource: [${title}](${canonicalUrl})`)
        try {
          await navigator.clipboard.writeText(lines.join('\n'))
          copyMdBtn.textContent = 'Copied table'
          trackFunnelEvent('demo_interacted', { slug, control: 'table_copy_md' })
          setTimeout(() => {
            copyMdBtn.textContent = 'Copy Markdown'
          }, 1800)
        } catch {
          // Ignore clipboard restrictions
        }
      })
      rightGroup.appendChild(copyMdBtn)

      const csvBtn = document.createElement('button')
      csvBtn.type = 'button'
      csvBtn.textContent = 'Export CSV'
      csvBtn.className =
        'press-scale rounded border border-border bg-surface px-2 py-1 text-[11px] font-medium text-muted hover:text-fg hover:border-fg/40 cursor-pointer'
      csvBtn.addEventListener('click', () => {
        const { headers, rows } = extractTableData(table)
        const csvLines = [
          ...(headers.length > 0 ? [headers.map(escapeCsvCell).join(',')] : []),
          ...rows.map(r => r.map(escapeCsvCell).join(',')),
        ]
        const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${slug}-matrix-${tableNum}.csv`
        a.click()
        URL.revokeObjectURL(url)
        trackFunnelEvent('demo_interacted', { slug, control: 'table_export_csv' })
      })
      rightGroup.appendChild(csvBtn)

      const pngLink = document.createElement('a')
      pngLink.href = `/images/tables/${slug}-table-${tableNum}.png`
      pngLink.download = `${slug}-table-${tableNum}.png`
      pngLink.textContent = 'Table PNG'
      pngLink.className =
        'press-scale rounded border border-border bg-surface px-2 py-1 text-[11px] font-medium text-muted hover:text-fg hover:border-fg/40 no-underline'
      rightGroup.appendChild(pngLink)

      toolbar.appendChild(leftGroup)
      toolbar.appendChild(rightGroup)

      // Make column headers click-to-sort
      const ths = Array.from(table.querySelectorAll<HTMLTableCellElement>('thead th'))
      ths.forEach((th, colIdx) => {
        th.style.cursor = 'pointer'
        th.title = 'Click to sort column'
        let asc = true
        th.addEventListener('click', () => {
          const tbody = table.tBodies[0]
          if (!tbody) return
          const sorted = Array.from(tbody.rows).sort((a, b) => {
            const av = (a.cells[colIdx]?.textContent || '').trim()
            const bv = (b.cells[colIdx]?.textContent || '').trim()
            return asc
              ? av.localeCompare(bv, undefined, { numeric: true })
              : bv.localeCompare(av, undefined, { numeric: true })
          })
          asc = !asc
          sorted.forEach(r => tbody.appendChild(r))
        })
      })

      wrapper.parentNode?.insertBefore(container, wrapper)
      wrapper.classList.remove('my-6')
      ;(wrapper as HTMLElement).style.margin = '0'
      ;(wrapper as HTMLElement).style.border = '0'
      ;(wrapper as HTMLElement).style.borderRadius = '0'
      container.appendChild(toolbar)
      container.appendChild(wrapper)
    })

    // 2. Enhance every <pre> code/template block with a 1-click Copy template button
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
      btn.textContent = 'Copy template'
      btn.className =
        'not-prose absolute top-2.5 right-2.5 rounded border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-white/90 hover:bg-black/75 hover:border-white/40 cursor-pointer'
      btn.addEventListener('click', async () => {
        const codeText = pre.querySelector('code')?.textContent || pre.textContent || ''
        try {
          await navigator.clipboard.writeText(codeText.trim())
          btn.textContent = 'Copied'
          trackFunnelEvent('demo_interacted', { slug, control: 'code_template_copied' })
          setTimeout(() => {
            btn.textContent = 'Copy template'
          }, 1800)
        } catch {
          // Ignore clipboard restrictions
        }
      })
      wrapper.appendChild(btn)
    })
  }, [slug, title, html])

  return <div ref={rootRef} className="prose mt-10" dangerouslySetInnerHTML={{ __html: html }} />
}
