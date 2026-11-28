import type { Triangle } from '../../math/geometry'
import type { Step } from '../../exercises/problems'

/** Figura de una lección: siempre un triángulo calculado, nunca un dibujo decorativo. */
export type Figure = {
  tris: Triangle[]
  layout?: 'fromB' | 'fromA'
  altitude?: boolean
  circle?: boolean
  label: string
}

/**
 * Bloques de contenido de una lección. En los textos, `$…$` es matemática en línea (KaTeX)
 * y `*…*` es cursiva.
 */
export type Block =
  | { k: 'p'; text: string }
  | { k: 'h'; text: string }
  | { k: 'formula'; tex: string[]; caption?: string }
  | { k: 'def'; title: string; text: string; tex?: string[] }
  | { k: 'list'; items: string[] }
  | { k: 'diagram'; figure: Figure; caption: string }
  | { k: 'proof'; title: string; steps: { text: string; tex?: string[] }[] }
  | { k: 'example'; title: string; statement: string; figure?: Figure; steps: Step[] }
  | { k: 'error'; title: string; wrong: string; why: string; right: string }
  | { k: 'table'; head: string[]; rows: string[][] }
  | { k: 'closing'; text: string }

export type Lesson = {
  /** Debe coincidir exactamente con el título del árbol de navegación. */
  title: string
  /** Identificadores de `sources.ts` que respaldan realmente esta lección. */
  cites: string[]
  blocks: Block[]
}
