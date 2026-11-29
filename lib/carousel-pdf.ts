export type PdfJpegPage = {
  jpegBytes: Uint8Array
  widthPx: number
  heightPx: number
  pageWidthPt?: number
  pageHeightPt?: number
}

export function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const commaIdx = dataUrl.indexOf(',')
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(base64, 'base64'))
  }
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

export function packJpegPagesToPdf(pages: PdfJpegPage[]): Uint8Array {
  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error('packJpegPagesToPdf requires at least one page.')
  }

  const encoder = new TextEncoder()
  const chunks: Uint8Array[] = []
  let byteLength = 0

  const pushBytes = (arr: Uint8Array) => {
    chunks.push(arr)
    byteLength += arr.byteLength
  }

  const pushAscii = (text: string) => {
    pushBytes(encoder.encode(text))
  }

  // Object numbering:
  // 1 = Catalog
  // 2 = Pages
  // For page index i (0..N-1):
  //   pageObj = 3 + i * 3
  //   contentObj = 4 + i * 3
  //   imageObj = 5 + i * 3
  const totalObjects = 2 + pages.length * 3
  const offsets: number[] = new Array(totalObjects + 1).fill(0)

  pushAscii('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n')

  // 1 0 obj: Catalog
  offsets[1] = byteLength
  pushAscii('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')

  // 2 0 obj: Pages
  const kidsRefs = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')
  offsets[2] = byteLength
  pushAscii(`2 0 obj\n<< /Type /Pages /Count ${pages.length} /Kids [ ${kidsRefs} ] >>\nendobj\n`)

  pages.forEach((page, i) => {
    const pageObj = 3 + i * 3
    const contentObj = 4 + i * 3
    const imageObj = 5 + i * 3
    const imName = `Im${i + 1}`

    const pageW = page.pageWidthPt ?? 540
    const pageH = page.pageHeightPt ?? Math.round((540 * page.heightPx) / Math.max(1, page.widthPx))

    // Page object
    offsets[pageObj] = byteLength
    pushAscii(
      `${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [ 0 0 ${pageW} ${pageH} ] /Resources << /XObject << /${imName} ${imageObj} 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`,
    )

    // Content stream drawing the full-bleed JPEG XObject
    const streamAscii = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/${imName} Do\nQ\n`
    const streamBytes = encoder.encode(streamAscii)
    offsets[contentObj] = byteLength
    pushAscii(`${contentObj} 0 obj\n<< /Length ${streamBytes.byteLength} >>\nstream\n`)
    pushBytes(streamBytes)
    pushAscii('\nendstream\nendobj\n')

    // Image XObject (/DCTDecode raw JPEG bytes)
    offsets[imageObj] = byteLength
    pushAscii(
      `${imageObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${page.widthPx} /Height ${page.heightPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.jpegBytes.byteLength} >>\nstream\n`,
    )
    pushBytes(page.jpegBytes)
    pushAscii('\nendstream\nendobj\n')
  })

  const xrefOffset = byteLength
  pushAscii(`xref\n0 ${totalObjects + 1}\n0000000000 65535 f \n`)
  for (let objNum = 1; objNum <= totalObjects; objNum++) {
    const padded = String(offsets[objNum]).padStart(10, '0')
    pushAscii(`${padded} 00000 n \n`)
  }

  pushAscii(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`,
  )

  const output = new Uint8Array(byteLength)
  let cursor = 0
  for (const chunk of chunks) {
    output.set(chunk, cursor)
    cursor += chunk.byteLength
  }
  return output
}
