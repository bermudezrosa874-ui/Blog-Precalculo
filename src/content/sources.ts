/**
 * Fuentes realmente consultadas y verificadas (cada una se comprobó en su página oficial).
 * `apa` ya está en formato APA 7; *así* se marca la cursiva. La bibliografía del blog se genera
 * únicamente con las fuentes que alguna lección cita (ver `references.ts`).
 */
export type Source = { id: string; apa: string; use: string }

export const sources: Record<string, Source> = {
  openstax: {
    id: 'openstax',
    apa: 'Abramson, J. (2021). *Precalculus* (2.ª ed.). OpenStax. https://openstax.org/books/precalculus-2e',
    use: 'Capítulo 8, secciones 8.1 (ley del seno; casos ASA, AAS y SSA) y 8.2 (ley del coseno; casos SAS y SSS).',
  },
  openstaxAT: {
    id: 'openstaxAT',
    apa: 'OpenStax. (s. f.). *Algebra and trigonometry* (2.ª ed.). https://openstax.org/books/algebra-and-trigonometry-2e',
    use: 'Secciones 7.1 (ángulos: grados y radianes) y 7.2 (razones trigonométricas en el triángulo rectángulo).',
  },
  mathworld: {
    id: 'mathworld',
    apa: 'Wolfram MathWorld. (s. f.). *Law of sines*. Wolfram Research. https://mathworld.wolfram.com/LawofSines.html',
    use: 'Forma extendida de la ley del seno con el radio de la circunferencia circunscrita.',
  },
  mactutor: {
    id: 'mactutor',
    apa: 'MacTutor History of Mathematics Archive. (s. f.). *Trigonometric functions*. University of St Andrews. https://mathshistory.st-andrews.ac.uk/HistTopics/Trigonometric_functions/',
    use: 'Historia de la trigonometría: tablas de cuerdas de Hipparchus y Ptolomeo, tabla de senos de Aryabhata y el término jya.',
  },
}
