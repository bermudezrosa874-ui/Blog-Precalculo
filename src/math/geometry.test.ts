import { describe, expect, it } from 'vitest'
import {
  circumradius,
  isValidTriangle,
  solveAngleAngleSide,
  solveSAS,
  solveSSA,
  solveSSS,
  toRad,
} from './geometry'

const close = (x: number, y: number, tol = 1e-6) => expect(Math.abs(x - y)).toBeLessThan(tol)

describe('ley del coseno (SAS / SSS)', () => {
  it('8 cm, 12 cm y 60° → tercer lado √112', () => {
    const t = solveSAS(8, 12, 60)!
    close(t.a, Math.sqrt(112))
    expect(isValidTriangle(t)).toBe(true)
  })
  it('un ángulo recto reduce a Pitágoras', () => {
    const t = solveSAS(3, 4, 90)!
    close(t.a, 5)
  })
  it('3-4-5 como SSS da ángulos 36,87°, 53,13° y 90°', () => {
    const t = solveSSS(3, 4, 5)!
    close(t.A, 36.8698976, 1e-5)
    close(t.B, 53.1301024, 1e-5)
    close(t.C, 90, 1e-9)
  })
  it('rechaza lados que no forman triángulo', () => {
    expect(solveSSS(1, 2, 3)).toBeNull()
    expect(solveSSS(1, 2, 10)).toBeNull()
    expect(solveSSS(0, 2, 2)).toBeNull()
  })
})

describe('ley del seno (ASA / AAS)', () => {
  it('ASA: A=40°, B=60°, c=10', () => {
    const t = solveAngleAngleSide(40, 60, { name: 'c', value: 10 })!
    close(t.C, 80)
    close(t.a, (10 * Math.sin(toRad(40))) / Math.sin(toRad(80)))
    expect(isValidTriangle(t)).toBe(true)
  })
  it('AAS: A=30°, B=45°, a=7', () => {
    const t = solveAngleAngleSide(30, 45, { name: 'a', value: 7 })!
    close(t.b, (7 * Math.sin(toRad(45))) / Math.sin(toRad(30)))
    expect(isValidTriangle(t)).toBe(true)
  })
  it('rechaza ángulos que suman 180° o más', () => {
    expect(solveAngleAngleSide(90, 90, { name: 'a', value: 1 })).toBeNull()
  })
  it('radio circunscrito: a / sen A = 2R', () => {
    const t = solveSSS(3, 4, 5)!
    close(circumradius(t), 2.5)
  })
})

describe('caso ambiguo SSA', () => {
  it('a < h → ninguna solución', () => {
    expect(solveSSA(3, 10, 30).kind).toBe('none') // h = 5
  })
  it('a = h → una solución (triángulo rectángulo)', () => {
    const r = solveSSA(5, 10, 30)
    expect(r.kind).toBe('one')
    if (r.kind === 'one') close(r.solutions[0].B, 90, 1e-6)
  })
  it('h < a < b → dos soluciones válidas con B suplementarios', () => {
    const r = solveSSA(7, 10, 30)
    expect(r.kind).toBe('two')
    if (r.kind === 'two') {
      const [s1, s2] = r.solutions
      close(s1.B + s2.B, 180)
      expect(isValidTriangle(s1)).toBe(true)
      expect(isValidTriangle(s2)).toBe(true)
    }
  })
  it('a ≥ b con A agudo → una solución', () => {
    const r = solveSSA(12, 10, 30)
    expect(r.kind).toBe('one')
  })
  it('A obtuso: a > b → una; a ≤ b → ninguna', () => {
    expect(solveSSA(12, 10, 120).kind).toBe('one')
    expect(solveSSA(8, 10, 120).kind).toBe('none')
  })
})
