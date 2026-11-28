import { describe, expect, it } from 'vitest'
import katex from 'katex'
import { slugify, theoryUnits } from '../navTree'
import { sources } from '../sources'
import { references } from '../references'
import { citedSourceIds, lessons } from './index'
import type { Block, Lesson } from './types'

const all = Object.entries(lessons)

/** Todas las cadenas de texto de una lección. */
function texts(l: Lesson): { text: string; where: string }[] {
  const out: { text: string; where: string }[] = []
  const add = (text: string | undefined, where: string) => text && out.push({ text, where })
  const block = (b: Block, i: number) => {
    const w = `${l.title} · bloque ${i + 1} (${b.k})`
    switch (b.k) {
      case 'p': case 'h': case 'closing': add(b.text, w); break
      case 'def': add(b.text, w); break
      case 'list': b.items.forEach((x) => add(x, w)); break
      case 'diagram': add(b.caption, w); break
      case 'proof': add(b.title, w); b.steps.forEach((s) => add(s.text, w)); break
      case 'example': add(b.title, w); add(b.statement, w); b.steps.forEach((s) => { add(s.title, w); add(s.text, w) }); break
      case 'error': add(b.title, w); add(b.wrong, w); add(b.why, w); add(b.right, w); break
      case 'table': b.head.forEach((x) => add(x, w)); b.rows.flat().forEach((x) => add(x, w)); break
      case 'formula': add(b.caption, w); break
    }
  }
  l.blocks.forEach(block)
  return out
}

/** Todas las fórmulas TeX en bloque de una lección. */
function displayTex(l: Lesson): string[] {
  const out: string[] = []
  for (const b of l.blocks) {
    if (b.k === 'formula') out.push(...b.tex)
    if (b.k === 'def' && b.tex) out.push(...b.tex)
    if (b.k === 'proof') b.steps.forEach((s) => s.tex && out.push(...s.tex))
    if (b.k === 'example') b.steps.forEach((s) => s.tex && out.push(...s.tex))
  }
  return out
}

describe('estructura del contenido teórico', () => {
  it('la Unidad 1 tiene el nombre aprobado y exactamente cuatro subtemas, en orden', () => {
    const u1 = theoryUnits[0]
    expect(u1.slug).toBe('unidad-1')
    expect(u1.title).toBe('Unidad 1. Fundamentos esenciales de trigonometría')
    expect(u1.lessons).toEqual([
      'Introducción a la trigonometría',
      'Los triángulos y sus elementos',
      'Razones trigonométricas básicas',
      'Relación entre lados y ángulos',
    ])
  })

  it('las unidades 2, 3 y 4 conservan todos sus subtemas (11, 9 y 9)', () => {
    expect(theoryUnits.slice(1).map((u) => [u.title, u.lessons.length])).toEqual([
      ['Unidad 2. Ley del Seno', 11],
      ['Unidad 3. Ley del Coseno', 9],
      ['Unidad 4. Diferencias y aplicaciones', 9],
    ])
  })

  it('la Unidad 1 integra los conceptos de los doce subtemas anteriores', () => {
    const joined = Object.entries(lessons)
      .filter(([path]) => path.startsWith('/contenido-teorico/unidad-1/'))
      .map(([, l]) => JSON.stringify(l.blocks))
      .join(' ')
    const expected = [
      'trigonometría', 'Hiparco', 'Ptolomeo', 'Aryabhata', 'altura de un árbol', 'rampa', 'escalera',
      'Equilátero', 'Isósceles', 'Escaleno', 'Acutángulo', 'Obtusángulo', 'oblicuángulo',
      'Mediana', 'Bisectriz', 'Mediatriz', 'ángulo exterior', 'A+B+C=180',
      'radián', 'SOH-CAH-TOA', 'Lado mayor, ángulo mayor', 'desigualdad triangular',
      'Notación matemática correcta', 'sen}^{-1}',
    ]
    for (const frag of expected) expect(joined.toLowerCase(), `Falta: ${frag}`).toContain(frag.toLowerCase())
  })

  it('hay exactamente las 33 lecciones del árbol, cada una con el título del menú', () => {
    const total = theoryUnits.reduce((s, u) => s + u.lessons.length, 0)
    expect(total).toBe(33)
    expect(all).toHaveLength(33)
    for (const u of theoryUnits) {
      for (const title of u.lessons) {
        const path = `/contenido-teorico/${u.slug}/${slugify(title)}`
        expect(lessons[path], `Falta la lección: ${path}`).toBeDefined()
        expect(lessons[path].title).toBe(title)
      }
    }
  })

  it.each(all)('%s tiene introducción, contenido sustancial y cierre', (_path, l) => {
    expect(l.blocks[0].k).toBe('p')
    expect(l.blocks.at(-1)!.k).toBe('closing')
    expect(l.blocks.length).toBeGreaterThanOrEqual(6)
    const words = texts(l).reduce((s, x) => s + x.text.split(/\s+/).length, 0)
    expect(words).toBeGreaterThan(220)
    // Al menos un ejemplo, una demostración o un error comentado: nunca solo definiciones.
    expect(l.blocks.some((b) => b.k === 'example' || b.k === 'proof' || b.k === 'error')).toBe(true)
  })

  it.each(all)('%s: sin valores rotos ni marcas sin resolver', (_path, l) => {
    for (const { text, where } of texts(l)) {
      expect(text, where).not.toMatch(/NaN|undefined|Infinity|\[object/)
      expect(text.split('$').length % 2, `$ sin cerrar en ${where}`).toBe(1)
    }
    for (const tex of displayTex(l)) expect(tex).not.toMatch(/NaN|undefined|Infinity/)
  })

  it.each(all)('%s: todo el TeX es válido (KaTeX estricto)', (_path, l) => {
    const render = (tex: string, display: boolean, where: string) => {
      try {
        katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: 'ignore' })
      } catch (e) {
        throw new Error(`TeX inválido en ${where}: «${tex}» → ${(e as Error).message}`)
      }
    }
    for (const tex of displayTex(l)) render(tex, true, l.title)
    for (const { text, where } of texts(l)) {
      text.split('$').forEach((seg, i) => i % 2 === 1 && render(seg, false, where))
    }
  })

  it('las figuras son triángulos válidos', () => {
    for (const [, l] of all) {
      for (const b of l.blocks) {
        const f = b.k === 'diagram' ? b.figure : b.k === 'example' ? b.figure : undefined
        if (!f) continue
        for (const t of f.tris) {
          for (const v of [t.a, t.b, t.c, t.A, t.B, t.C]) expect(Number.isFinite(v) && v > 0).toBe(true)
          expect(Math.abs(t.A + t.B + t.C - 180)).toBeLessThan(1e-6)
          expect(t.a + t.b).toBeGreaterThan(t.c)
          expect(t.a + t.c).toBeGreaterThan(t.b)
          expect(t.b + t.c).toBeGreaterThan(t.a)
        }
        expect(f.label.length).toBeGreaterThan(5)
      }
    }
  })
})

describe('fuentes y bibliografía', () => {
  it('toda cita corresponde a una fuente registrada', () => {
    for (const [, l] of all) for (const id of l.cites) expect(sources[id], `Fuente inexistente: ${id}`).toBeDefined()
  })

  it('la bibliografía contiene solo fuentes que alguna lección cita', () => {
    const cited = new Set(citedSourceIds())
    expect(references.length).toBe(cited.size)
    for (const id of cited) expect(references.map((r) => r.apa)).toContain(sources[id].apa)
    // Ninguna fuente registrada queda sin usar.
    for (const id of Object.keys(sources)) expect(cited.has(id), `Fuente sin usar: ${id}`).toBe(true)
  })

  it('cada fuente tiene formato APA con URL y sin datos inventados', () => {
    for (const s of Object.values(sources)) {
      expect(s.apa).toMatch(/https:\/\//)
      expect(s.apa).toMatch(/\(\d{4}\)|\(s\. f\.\)/)
      expect(s.use.length).toBeGreaterThan(20)
    }
  })
})
