import { siteConfig } from '../config/siteConfig'
import { guideBlocks, guideIntro } from '../content/formulaGuide'

/** La fuente estándar del PDF solo cubre Latin-1: se sustituyen los símbolos que quedan fuera. */
const latin = (s: string) =>
  s.replace(/π/g, 'pi').replace(/≥/g, '>=').replace(/≤/g, '<=').replace(/→/g, '->').replace(/−/g, '-').replace(/•/g, '-')

/** Genera y descarga el PDF real de la guía de fórmulas (jsPDF se carga solo al pulsar el botón). */
export async function downloadGuidePdf() {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const W = 210
  const M = 20
  const maxW = W - 2 * M
  let y = 0

  const ensure = (h: number) => {
    if (y + h > 280) {
      doc.addPage()
      y = 22
    }
  }
  const text = (raw: string, size: number, style: 'normal' | 'bold' | 'italic' = 'normal', indent = 0, lh = 1.45) => {
    doc.setFont('times', style)
    doc.setFontSize(size)
    const lines = doc.splitTextToSize(latin(raw), maxW - indent) as string[]
    const step = size * 0.3528 * lh
    for (const l of lines) {
      ensure(step)
      doc.text(l, M + indent, y)
      y += step
    }
  }

  // Cabecera
  doc.setFillColor(20, 36, 61)
  doc.rect(0, 0, W, 34, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('times', 'bold')
  doc.setFontSize(20)
  doc.text(latin(siteConfig.title), M, 15)
  doc.setFont('times', 'italic')
  doc.setFontSize(13)
  doc.setTextColor(229, 201, 139)
  doc.text('Guía de fórmulas: ley del seno y ley del coseno', M, 25)
  y = 46
  doc.setTextColor(36, 50, 72)

  text(guideIntro, 11.5)
  y += 4

  for (const b of guideBlocks) {
    ensure(22)
    y += 4
    doc.setTextColor(20, 36, 61)
    text(b.title, 15, 'bold')
    doc.setDrawColor(198, 166, 106)
    doc.line(M, y - 1, M + 22, y - 1)
    y += 3
    doc.setTextColor(36, 50, 72)

    if (b.kind === 'list') {
      for (const it of b.items) text(`-  ${it}`, 11, 'normal', 3)
    } else if (b.kind === 'formula') {
      for (const l of b.lines) {
        y += 1.5
        text(l.plain, 13, 'italic', 8)
      }
      y += 1.5
      for (const n of b.notes) text(`-  ${n}`, 11, 'normal', 3)
    } else {
      const widths = [70, 20, 80]
      const xs = [M + 1.5, M + 73, M + 96]
      for (const r of [b.head, ...b.rows]) {
        const isHead = r === b.head
        const rowLines = r.map((c, i) => doc.splitTextToSize(latin(c), widths[i]) as string[])
        const n = Math.max(...rowLines.map((l) => l.length))
        const h = n * 5.2 + 2
        ensure(h)
        if (isHead) {
          doc.setFillColor(246, 244, 239)
          doc.rect(M, y - 4.4, maxW, h, 'F')
        }
        doc.setFont('times', isHead ? 'bold' : 'normal')
        doc.setFontSize(10.5)
        rowLines.forEach((ls, i) => ls.forEach((l, k) => doc.text(l, xs[i], y + k * 5.2)))
        y += h
        doc.setDrawColor(220, 205, 170)
        doc.line(M, y - 3, M + maxW, y - 3)
      }
    }
    y += 2
  }

  const pages = doc.getNumberOfPages()
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p)
    doc.setFont('times', 'italic')
    doc.setFontSize(9)
    doc.setTextColor(120, 130, 145)
    doc.text(`${latin(siteConfig.title)}  ·  Página ${p} de ${pages}`, W / 2, 290, { align: 'center' })
  }
  doc.save('guia-de-formulas.pdf')
}
