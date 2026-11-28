import { describe, expect, it } from 'vitest'
import { makeRng, isCorrect } from '../exercises/problems'
import { CONCEPTS, buildSession, type Question } from './questions'
import { QUOTES, pickQuote } from './quotes'
import { reflect, type Result } from './reflection'
import { siteConfig } from '../config/siteConfig'

const sessions = (count: number, seed = 1) => {
  const r = makeRng(seed)
  return Array.from({ length: count }, () => buildSession(r))
}

describe('sesión de evaluación', () => {
  const all = sessions(150)

  it('siempre tiene exactamente 10 actividades distintas', () => {
    for (const s of all) {
      expect(s).toHaveLength(10)
      expect(new Set(s.map((q) => q.key)).size).toBe(10)
    }
  })

  it('mezcla tipos y habilidades de forma equilibrada', () => {
    for (const s of all) {
      expect(s.filter((q) => q.type === 'num')).toHaveLength(3)
      expect(s.filter((q) => q.type === 'mc')).toHaveLength(7)
      expect(new Set(s.map((q) => q.skill)).size).toBeGreaterThanOrEqual(5)
      expect(new Set(s.map((q) => q.topic)).size).toBeGreaterThanOrEqual(3)
    }
  })

  it('el orden cambia entre sesiones', () => {
    const orders = new Set(all.map((s) => s.map((q) => q.type).join('')))
    expect(orders.size).toBeGreaterThan(10)
  })

  it('las preguntas de opción múltiple tienen una sola correcta y explicación para cada opción', () => {
    for (const q of all.flat()) {
      if (q.type !== 'mc') continue
      expect(q.options.length).toBeGreaterThanOrEqual(3)
      expect(q.options.length).toBeLessThanOrEqual(4)
      expect(q.correct).toBeGreaterThanOrEqual(0)
      expect(q.correct).toBeLessThan(q.options.length)
      expect(new Set(q.options.map((o) => o.text)).size).toBe(q.options.length)
      for (const o of q.options) {
        expect(o.text.length).toBeGreaterThan(0)
        expect(o.why.length).toBeGreaterThan(10)
      }
      expect(JSON.stringify(q)).not.toMatch(/NaN|undefined|Infinity/)
    }
  })

  it('las actividades numéricas son resolubles y se corrigen bien', () => {
    for (const q of all.flat()) {
      if (q.type !== 'num') continue
      const shown = q.problem.answer.toFixed(q.problem.decimals).replace('.', ',')
      expect(isCorrect(q.problem, shown)).toBe(true)
      expect(q.problem.solution.length).toBeGreaterThanOrEqual(9)
    }
  })

  it('sesiones consecutivas casi no comparten actividades', () => {
    const r = makeRng(77)
    let prev = new Set(buildSession(r).map((q) => q.key))
    for (let i = 0; i < 60; i++) {
      const cur = buildSession(r)
      const shared = cur.filter((q) => prev.has(q.key)).length
      expect(shared).toBeLessThanOrEqual(3)
      prev = new Set(cur.map((q) => q.key))
    }
  })
})

/** Texto de la opción correcta de una pregunta de opción múltiple. */
const rightText = (q: Question) => (q.type === 'mc' ? q.options[q.correct].text : '')

describe('verificación matemática independiente de las respuestas', () => {
  const qs = sessions(200, 9)
    .flat()
    .filter((q): q is Extract<Question, { type: 'mc' }> => q.type === 'mc')

  it('SSA: el número de soluciones coincide con el cálculo directo con la ley del seno', () => {
    let n = 0
    for (const q of qs.filter((x) => x.key.startsWith('ssa-'))) {
      const [, a, b, A] = q.key.split('-').map(Number)
      const sinB = (b * Math.sin((A * Math.PI) / 180)) / a
      let count = 0
      if (sinB <= 1) {
        const B1 = (Math.asin(sinB) * 180) / Math.PI
        for (const B of [B1, 180 - B1]) if (A + B < 180 - 1e-9) count++
        if (Math.abs(sinB - 1) < 1e-9) count = 1
      }
      const expected = count === 0 ? 'Ninguno' : count === 1 ? 'Exactamente uno' : 'Dos'
      expect(rightText(q)).toBe(expected)
      n++
    }
    expect(n).toBeGreaterThan(20)
  })

  it('tipo de ángulo: coincide con el signo de cos según la ley del coseno', () => {
    let n = 0
    for (const q of qs.filter((x) => x.key.startsWith('tipo-'))) {
      const [, x, y, z] = q.key.split('-').map(Number)
      const cosZ = (x * x + y * y - z * z) / (2 * x * y)
      const expected = Math.abs(cosZ) < 1e-12 ? 'Recto (90°)' : cosZ < 0 ? 'Obtuso (mayor que 90°)' : 'Agudo (menor que 90°)'
      expect(rightText(q)).toBe(expected)
      n++
    }
    expect(n).toBeGreaterThan(10)
  })

  it('existencia: coincide con la desigualdad triangular', () => {
    let n = 0
    for (const q of qs.filter((x) => x.key.startsWith('exist-'))) {
      const [, x, y, z] = q.key.split('-').map(Number)
      expect(rightText(q).startsWith('Sí')).toBe(x + y > z)
      n++
    }
    expect(n).toBeGreaterThan(10)
  })

  it('elección de ley: coincide con el caso de datos', () => {
    const map: Record<string, string> = {
      SAS: 'Ley del Coseno',
      SSS: 'Ley del Coseno',
      ASA: 'Ley del Seno',
      AAS: 'Ley del Seno',
      SSA: 'Ley del Seno',
      imposible: 'No es posible resolverlo con esos datos',
      AAA: 'No es posible resolverlo con esos datos',
    }
    let n = 0
    for (const q of qs.filter((x) => x.key.startsWith('ley-'))) {
      expect(rightText(q)).toBe(map[q.key.split('-')[1]])
      n++
    }
    expect(n).toBeGreaterThan(10)
  })

  it('análisis de procedimientos: la opción correcta corresponde al error inyectado', () => {
    const map: Record<string, string> = {
      sign: 'El signo del término 2bc·cos A es incorrecto: debe restarse, no sumarse',
      root: 'Falta extraer la raíz cuadrada: la fórmula da a², no a',
      law: 'La ley elegida no sirve: no hay un par lado–ángulo opuesto completo',
      none: 'El procedimiento es correcto',
    }
    let n = 0
    for (const q of qs.filter((x) => x.key.startsWith('err-'))) {
      expect(rightText(q)).toBe(map[q.key.split('-')[1]])
      n++
    }
    expect(n).toBeGreaterThan(10)
  })

  it('la opción correcta no está siempre en la misma posición', () => {
    const positions = new Set(qs.map((q) => q.correct))
    expect(positions.size).toBeGreaterThanOrEqual(3)
  })
})

describe('banco de conceptos', () => {
  it('cada pregunta tiene respuesta correcta distinta de las incorrectas', () => {
    for (const c of CONCEPTS) {
      const texts = [c.right.text, ...c.wrong.map((w) => w.text)]
      expect(new Set(texts).size).toBe(texts.length)
      expect(c.wrong.length).toBeGreaterThanOrEqual(2)
    }
  })
})

describe('frases motivadoras', () => {
  it('hay al menos 30, todas distintas, y ninguna es el eslogan', () => {
    expect(QUOTES.length).toBeGreaterThanOrEqual(30)
    expect(new Set(QUOTES).size).toBe(QUOTES.length)
    for (const q of QUOTES) {
      expect(q.trim().length).toBeGreaterThan(20)
      expect(q).not.toBe(siteConfig.slogan)
    }
    expect(QUOTES).toContain('Cada desafío superado y cada error comprendido nos acercan a nuevas formas de aprender.')
  })
  it('nunca repite la última frase consecutivamente', () => {
    const r = makeRng(3)
    let last: number | null = null
    for (let i = 0; i < 2000; i++) {
      const { index } = pickQuote(() => r.next(), last)
      expect(index).not.toBe(last)
      last = index
    }
  })
  it('todas las frases salen con el tiempo', () => {
    const r = makeRng(4)
    const seen = new Set<number>()
    let last: number | null = null
    for (let i = 0; i < 3000; i++) {
      const { index } = pickQuote(() => r.next(), last)
      seen.add(index)
      last = index
    }
    expect(seen.size).toBe(QUOTES.length)
  })
})

describe('reflexión personalizada', () => {
  const R = (skill: Result['skill'], correct: boolean): Result => ({ skill, correct })

  it('con todo correcto no inventa debilidades', () => {
    const out = reflect([R('ssa', true), R('conceptos', true), R('angulos', true)])
    expect(out.correct).toBe(3)
    expect(out.weaknesses).toHaveLength(0)
    expect(out.strengths).toHaveLength(3)
    expect(out.recommendation.to).toBe('/ejercicios-y-problemas/aplicaciones-combinadas')
  })

  it('refleja fortalezas y errores reales y recomienda lo más débil', () => {
    const out = reflect([
      R('ssa', false),
      R('ssa', false),
      R('conceptos', true),
      R('ley-coseno-calculo', false),
      R('ley-seno-calculo', true),
    ])
    expect(out.correct).toBe(2)
    expect(out.strengths).toEqual(expect.arrayContaining(['conceptos y notación básicos', 'cálculos con la ley del seno']))
    expect(out.weaknesses[0]).toMatchObject({ errors: 2, total: 2 })
    expect(out.weaknesses.map((w) => w.label)).toContain('cálculos con la ley del coseno')
    expect(out.recommendation.text).toContain('caso ambiguo SSA')
    expect(out.recommendation.to).toBe('/ejercicios-y-problemas/ley-del-seno')
  })

  it('con todo incorrecto no lista fortalezas', () => {
    const out = reflect([R('conceptos', false), R('angulos', false)])
    expect(out.correct).toBe(0)
    expect(out.strengths).toHaveLength(0)
    expect(out.weaknesses).toHaveLength(2)
  })
})
