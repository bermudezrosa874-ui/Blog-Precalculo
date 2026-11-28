import { describe, expect, it } from 'vitest'
import { isValidTriangle, solveSSS } from '../math/geometry'
import { TEMPLATES, generateProblem, isCorrect, makeProblem, makeRng, parseAnswer, type Category } from './problems'

const categories: Category[] = ['seno', 'coseno', 'combinadas']

describe('plantillas de problemas', () => {
  for (const tpl of TEMPLATES) {
    it(`${tpl.id}: 300 variantes válidas, resolubles y coherentes`, () => {
      const r = makeRng(1234)
      let built = 0
      for (let i = 0; i < 2000 && built < 300; i++) {
        const p = tpl.build(r)
        if (!p) continue
        built++
        // El triángulo de la figura existe y cumple las dos leyes.
        expect(isValidTriangle(p.tri, 1e-6)).toBe(true)
        for (const f of p.figure.tris) expect(isValidTriangle(f, 1e-6)).toBe(true)
        // La respuesta es exactamente el elemento pedido del triángulo.
        expect(p.answer).toBeCloseTo(p.tri[p.target], 9)
        expect(Number.isFinite(p.answer) && p.answer > 0).toBe(true)
        // La figura contiene al triángulo de la respuesta.
        expect(p.figure.tris.some((f) => Math.abs(f[p.target] - p.answer) < 1e-9)).toBe(true)
        // Texto sin restos de errores de plantilla.
        const all = JSON.stringify([p.statement, p.solution, p.summary, p.hint])
        expect(all).not.toMatch(/NaN|undefined|Infinity/)
        // La respuesta redondeada aparece en el resultado de la solución.
        const shown = p.answer.toFixed(p.decimals).replace('.', ',')
        expect(JSON.stringify(p.solution)).toContain(shown)
        // La respuesta redondeada es aceptada y una respuesta claramente distinta, rechazada.
        expect(isCorrect(p, shown)).toBe(true)
        expect(isCorrect(p, String(p.answer + 1))).toBe(false)
        // La solución tiene los pasos pedagógicos completos.
        expect(p.solution.length).toBeGreaterThanOrEqual(9)
      }
      expect(built).toBe(300)
    })
  }

  it('cada categoría tiene los tres niveles', () => {
    for (const c of categories) {
      const levels = new Set(TEMPLATES.filter((t) => t.category === c).map((t) => t.level))
      expect(levels.size).toBe(3)
    }
  })
})

describe('casos con ley obligatoria', () => {
  it('SSS: los lados de las plantillas de coseno forman triángulo', () => {
    const r = makeRng(7)
    for (let i = 0; i < 200; i++) {
      const p = generateProblem('coseno', r)
      expect(solveSSS(p.tri.a, p.tri.b, p.tri.c)).not.toBeNull()
    }
  })
  it('combinadas: el ángulo pedido por arcsen nunca es obtuso', () => {
    const r = makeRng(99)
    for (let i = 0; i < 300; i++) {
      const p = generateProblem('combinadas', r)
      expect(p.tri[p.target]).toBeLessThan(90)
    }
  })
})

describe('generador', () => {
  it('es reproducible con la misma semilla', () => {
    expect(makeProblem('s1', 42).statement).toBe(makeProblem('s1', 42).statement)
  })
  it('no repite enunciados consecutivos', () => {
    const r = makeRng(5)
    let prev = ''
    for (let i = 0; i < 100; i++) {
      const p = generateProblem('seno', r)
      expect(p.statement).not.toBe(prev)
      prev = p.statement
    }
  })
  it('produce gran variedad (≥ 150 enunciados distintos por categoría)', () => {
    for (const c of categories) {
      const r = makeRng(11)
      const set = new Set<string>()
      for (let i = 0; i < 300; i++) set.add(generateProblem(c, r).statement)
      expect(set.size).toBeGreaterThanOrEqual(150)
    }
  })
})

describe('lectura de respuestas', () => {
  it('acepta coma, punto, espacios y unidades', () => {
    expect(parseAnswer('12,5')).toBe(12.5)
    expect(parseAnswer(' 12.5 ')).toBe(12.5)
    expect(parseAnswer('12,5 cm')).toBe(12.5)
    expect(parseAnswer('40.3°')).toBe(40.3)
    expect(parseAnswer('40,3 grados')).toBe(40.3)
    expect(parseAnswer('7 km')).toBe(7)
  })
  it('rechaza texto que no es un número', () => {
    expect(parseAnswer('')).toBeNull()
    expect(parseAnswer('abc')).toBeNull()
    expect(parseAnswer('12,5,3')).toBeNull()
    expect(parseAnswer('12 kg')).toBeNull()
  })
  it('la tolerancia no acepta valores claramente erróneos', () => {
    const p = makeProblem('c1', 3)
    const ok = p.answer.toFixed(2)
    expect(isCorrect(p, ok)).toBe(true)
    expect(isCorrect(p, String(p.answer + 0.5))).toBe(false)
    expect(isCorrect(p, String(p.answer * 1.05))).toBe(false)
  })
})
