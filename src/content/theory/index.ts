import { theoryUnits, slugify } from '../navTree'
import type { Lesson } from './types'
import { unit1 } from './unit1'
import { unit2 } from './unit2'
import { unit3 } from './unit3'
import { unit4 } from './unit4'

const byUnit: Record<string, Lesson[]> = {
  'unidad-1': unit1,
  'unidad-2': unit2,
  'unidad-3': unit3,
  'unidad-4': unit4,
}

/** Lecciones indexadas por ruta, siguiendo el orden del árbol de navegación. */
export const lessons: Record<string, Lesson> = {}
for (const u of theoryUnits) {
  for (const l of byUnit[u.slug] ?? []) {
    lessons[`/contenido-teorico/${u.slug}/${slugify(l.title)}`] = l
  }
}

export const lessonForPath = (path: string): Lesson | undefined => lessons[path]

/** Identificadores de fuentes que alguna lección cita realmente. */
export const citedSourceIds = (): string[] => [...new Set(Object.values(lessons).flatMap((l) => l.cites))]
