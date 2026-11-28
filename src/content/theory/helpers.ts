import { fmt, toRad, type Triangle } from '../../math/geometry'
import type { Block, Figure } from './types'
import type { Step } from '../../exercises/problems'

/** Formato en texto (coma decimal) y dentro de TeX (coma protegida). */
export const n = (x: number, d = 2) => fmt(x, d)
export const t = (x: number, d = 2) => fmt(x, d).replace(',', '{,}')
export const sin = (d: number) => Math.sin(toRad(d))
export const cos = (d: number) => Math.cos(toRad(d))
export const DEG = String.raw`^{\circ}`

/** Constructores de bloques (para escribir las lecciones de forma compacta). */
export const p = (text: string): Block => ({ k: 'p', text })
export const h = (text: string): Block => ({ k: 'h', text })
export const formula = (tex: string[], caption?: string): Block => ({ k: 'formula', tex, caption })
export const def = (title: string, text: string, tex?: string[]): Block => ({ k: 'def', title, text, tex })
export const list = (items: string[]): Block => ({ k: 'list', items })
export const diagram = (figure: Figure, caption: string): Block => ({ k: 'diagram', figure, caption })
export const proof = (title: string, steps: { text: string; tex?: string[] }[]): Block => ({ k: 'proof', title, steps })
export const example = (title: string, statement: string, steps: Step[], figure?: Figure): Block => ({
  k: 'example',
  title,
  statement,
  steps,
  figure,
})
export const error = (title: string, wrong: string, why: string, right: string): Block => ({ k: 'error', title, wrong, why, right })
export const table = (head: string[], rows: string[][]): Block => ({ k: 'table', head, rows })
export const closing = (text: string): Block => ({ k: 'closing', text })

export const fig = (tri: Triangle | Triangle[], label: string, extra: Partial<Figure> = {}): Figure => ({
  tris: Array.isArray(tri) ? tri : [tri],
  label,
  ...extra,
})

/** Comprobación estándar de un triángulo resuelto. */
export const checkLine = (tr: Triangle) =>
  `Los ángulos suman ${n(tr.A, 1)}° + ${n(tr.B, 1)}° + ${n(tr.C, 1)}° = 180° y a/sen A = ${n(tr.a / sin(tr.A))}, b/sen B = ${n(tr.b / sin(tr.B))}, c/sen C = ${n(tr.c / sin(tr.C))}.`
