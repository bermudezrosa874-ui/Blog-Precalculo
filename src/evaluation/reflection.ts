import type { Skill } from './questions'

export type Result = { skill: Skill; correct: boolean }

export const SKILLS: Record<Skill, { label: string; to: string; toLabel: string }> = {
  'elegir-ley': { label: 'elegir la ley adecuada según los datos', to: '/ejercicios-y-problemas/aplicaciones-combinadas', toLabel: 'Aplicaciones combinadas' },
  'ley-seno-calculo': { label: 'cálculos con la ley del seno', to: '/ejercicios-y-problemas/ley-del-seno', toLabel: 'Ley del Seno' },
  'ley-coseno-calculo': { label: 'cálculos con la ley del coseno', to: '/ejercicios-y-problemas/ley-del-coseno', toLabel: 'Ley del Coseno' },
  'combinadas-calculo': { label: 'problemas que combinan las dos leyes', to: '/ejercicios-y-problemas/aplicaciones-combinadas', toLabel: 'Aplicaciones combinadas' },
  ssa: { label: 'el caso ambiguo SSA y el ángulo suplementario', to: '/ejercicios-y-problemas/ley-del-seno', toLabel: 'Ley del Seno' },
  angulos: { label: 'interpretar ángulos agudos y obtusos', to: '/ejercicios-y-problemas/ley-del-coseno', toLabel: 'Ley del Coseno' },
  procedimientos: { label: 'analizar procedimientos y detectar errores', to: '/ejercicios-y-problemas/aplicaciones-combinadas', toLabel: 'Aplicaciones combinadas' },
  conceptos: { label: 'conceptos y notación básicos', to: '/recursos-educativos/material-complementario', toLabel: 'Material complementario (guía de fórmulas)' },
}

export type Reflection = {
  correct: number
  total: number
  strengths: string[]
  weaknesses: { label: string; errors: number; total: number }[]
  recommendation: { text: string; to: string; toLabel: string }
}

/** Reflexión basada ÚNICAMENTE en los aciertos y errores reales de la sesión. */
export function reflect(results: Result[]): Reflection {
  const bySkill = new Map<Skill, { ok: number; total: number }>()
  for (const r of results) {
    const s = bySkill.get(r.skill) ?? { ok: 0, total: 0 }
    s.total += 1
    if (r.correct) s.ok += 1
    bySkill.set(r.skill, s)
  }

  const strengths: string[] = []
  const weak: { skill: Skill; errors: number; total: number }[] = []
  for (const [skill, s] of bySkill) {
    if (s.ok === s.total) strengths.push(SKILLS[skill].label)
    else weak.push({ skill, errors: s.total - s.ok, total: s.total })
  }
  // Más errores primero; a igualdad, mayor proporción de error.
  weak.sort((a, b) => b.errors - a.errors || b.errors / b.total - a.errors / a.total)

  const top = weak[0]?.skill
  const recommendation = top
    ? {
        text: `Te recomendamos reforzar ${SKILLS[top].label}. Empieza por los ejemplos resueltos y luego practica con «Inténtalo tú» en`,
        to: SKILLS[top].to,
        toLabel: SKILLS[top].toLabel,
      }
    : {
        text: 'Respondiste bien todas las actividades. Para seguir avanzando, pon a prueba tu razonamiento con los problemas de nivel avanzado de',
        to: '/ejercicios-y-problemas/aplicaciones-combinadas',
        toLabel: 'Aplicaciones combinadas',
      }

  return {
    correct: results.filter((r) => r.correct).length,
    total: results.length,
    strengths,
    weaknesses: weak.map((w) => ({ label: SKILLS[w.skill].label, errors: w.errors, total: w.total })),
    recommendation,
  }
}
