import { citedSourceIds } from './theory'
import { sources } from './sources'

/**
 * Bibliografía APA 7. Se genera ÚNICAMENTE con las fuentes que alguna lección cita
 * (cada una verificada en su página oficial); no se añade nada que no se haya usado.
 */
export type Reference = { apa: string }

export const references: Reference[] = citedSourceIds().map((id) => ({ apa: sources[id].apa }))
