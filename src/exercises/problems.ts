import {
  fmt,
  solveAngleAngleSide,
  solveSAS,
  solveSSA,
  solveSSS,
  toRad,
  type Triangle,
} from '../math/geometry'

export type Category = 'seno' | 'coseno' | 'combinadas'
export type Level = 'básico' | 'intermedio' | 'avanzado'

export type Step = { title: string; text?: string; tex?: string[] }

export type Problem = {
  id: string
  template: string
  category: Category
  level: Level
  statement: string
  /** Texto de la consigna sobre el redondeo, p. ej. «Redondea a dos cifras decimales.» */
  roundingNote: string
  unit: string
  decimals: number
  answer: number
  target: keyof Triangle
  tri: Triangle
  figure: { tris: Triangle[]; layout: 'fromB' | 'fromA' }
  hint: string
  /** Frase breve que confirma por qué la respuesta correcta funciona. */
  summary: string
  solution: Step[]
}

/* ───────────── Aleatoriedad reproducible ───────────── */
export type Rng = { next: () => number; int: (a: number, b: number) => number; pick: <T>(xs: T[]) => T }

export function makeRng(seed: number): Rng {
  let s = seed >>> 0
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    next,
    int: (a, b) => a + Math.floor(next() * (b - a + 1)),
    pick: (xs) => xs[Math.floor(next() * xs.length)],
  }
}

/* ───────────── Utilidades de formato ───────────── */
const n = (x: number, d = 2) => fmt(x, d)
const t = (x: number, d = 2) => fmt(x, d).replace(',', '{,}')
const sin = (d: number) => Math.sin(toRad(d))
const cos = (d: number) => Math.cos(toRad(d))
const DEG = String.raw`^{\circ}`

/** Comprobación común: suma de ángulos y coincidencia de los tres cocientes de la ley del seno. */
function checkText(tri: Triangle): string {
  const ka = tri.a / sin(tri.A)
  const kb = tri.b / sin(tri.B)
  const kc = tri.c / sin(tri.C)
  return `Los ángulos suman ${n(tri.A, 1)}° + ${n(tri.B, 1)}° + ${n(tri.C, 1)}° = 180° y los tres cocientes de la ley del seno coinciden: a/sen A = ${n(ka)}, b/sen B = ${n(kb)} y c/sen C = ${n(kc)}. Además, el lado mayor se opone al ángulo mayor.`
}

type Parts = {
  data: string
  law: string
  formula: string[]
  solve: string[]
  result: string
  check: string
  meaning: string
  pitfall: string
}

function buildSolution(p: Parts): Step[] {
  return [
    { title: 'Datos e incógnita', text: p.data },
    {
      title: 'Dibujo',
      text: 'Se traza el triángulo de la figura con los datos del enunciado, rotulando cada lado con la letra minúscula del vértice opuesto.',
    },
    { title: 'Elección de la ley', text: p.law },
    { title: 'Fórmula', tex: p.formula },
    { title: 'Despeje, sustitución y operaciones', tex: p.solve },
    { title: 'Resultado', text: p.result },
    { title: 'Comprobación', text: p.check },
    { title: 'Interpretación', text: p.meaning },
    { title: 'Error frecuente', text: p.pitfall },
  ]
}

/* ───────────── Plantillas ───────────── */
type Template = {
  id: string
  category: Category
  level: Level
  build: (r: Rng) => Problem | null
}

type Base = Pick<Problem, 'template' | 'category' | 'level'>

function finish(
  base: Base,
  r: Rng,
  x: {
    statement: string
    unit: string
    target: keyof Triangle
    tri: Triangle
    figure?: Problem['figure']
    hint: string
    summary: (ans: string) => string
    solution: (ans: string) => Step[]
  },
): Problem {
  const decimals = x.unit === '°' ? 1 : 2
  const answer = x.tri[x.target]
  const ans = `${n(answer, decimals)} ${x.unit}`
  return {
    ...base,
    id: `${base.template}-${Math.floor(r.next() * 1e9)}`,
    statement: x.statement,
    roundingNote: decimals === 1 ? 'Redondea a una cifra decimal.' : 'Redondea a dos cifras decimales.',
    unit: x.unit,
    decimals,
    answer,
    target: x.target,
    tri: x.tri,
    figure: x.figure ?? { tris: [x.tri], layout: 'fromB' },
    hint: x.hint,
    summary: x.summary(ans),
    solution: x.solution(ans),
  }
}

const s1: Template = {
  id: 's1',
  category: 'seno',
  level: 'básico',
  build(r) {
    const A = r.int(30, 80)
    const B = r.int(30, 80)
    const a = r.int(8, 30)
    if (A + B > 150) return null
    const tri = solveAngleAngleSide(A, B, { name: 'a', value: a })!
    const base: Base = { template: 's1', category: 'seno', level: 'básico' }
    const bigger = tri.b > a ? 'mayor' : 'menor'
    return finish(base, r, {
      statement: `En el triángulo ABC se sabe que A = ${A}°, B = ${B}° y a = ${a} cm. Calcula la longitud del lado b.`,
      unit: 'cm',
      target: 'b',
      tri,
      hint: 'Empareja cada lado con su ángulo opuesto: a con A y b con B.',
      summary: (ans) => `Con la ley del seno, b = a·sen B / sen A = ${ans}. Los dos pares lado–ángulo opuesto que usaste son consistentes.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen dos ángulos (A = ${A}° y B = ${B}°) y el lado a = ${a} cm, opuesto a A. La incógnita es el lado b.`,
          law: `Se conoce un lado y su ángulo opuesto (a y A) y se pide otro lado cuyo ángulo opuesto también se conoce (B). Eso es exactamente un par completo para la ley del seno.`,
          formula: [String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}`],
          solve: [
            String.raw`b=\dfrac{a\cdot\operatorname{sen}B}{\operatorname{sen}A}`,
            String.raw`b=\dfrac{${a}\cdot\operatorname{sen}${B}${DEG}}{\operatorname{sen}${A}${DEG}}=\dfrac{${a}\cdot ${t(sin(B), 4)}}{${t(sin(A), 4)}}=\dfrac{${t(a * sin(B), 4)}}{${t(sin(A), 4)}}\approx ${t(tri.b)}`,
          ],
          result: `b ≈ ${ans}.`,
          check: checkText(tri),
          meaning: `El lado b resulta ${bigger} que a porque el ángulo B es ${B > A ? 'mayor' : 'menor'} que A: a mayor ángulo opuesto, mayor lado.`,
          pitfall: `Escribir b/sen A = a/sen B (cruzar los pares). Cada lado va siempre con el seno de su propio ángulo opuesto.`,
        }),
    })
  },
}

const s2: Template = {
  id: 's2',
  category: 'seno',
  level: 'intermedio',
  build(r) {
    const A = r.int(35, 80)
    const B = r.int(35, 80)
    const c = r.int(10, 35)
    if (A + B > 150) return null
    const tri = solveAngleAngleSide(A, B, { name: 'c', value: c })!
    const base: Base = { template: 's2', category: 'seno', level: 'intermedio' }
    return finish(base, r, {
      statement: `En el triángulo ABC, A = ${A}°, B = ${B}° y el lado entre ellos mide c = ${c} cm. Calcula el lado a.`,
      unit: 'cm',
      target: 'a',
      tri,
      hint: 'Primero halla el ángulo que falta; después empareja cada lado con su ángulo opuesto.',
      summary: (ans) => `Primero C = 180° − A − B = ${n(tri.C, 1)}°, y luego a = c·sen A / sen C = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen dos ángulos (A = ${A}° y B = ${B}°) y el lado c = ${c} cm, que está entre ellos (caso ASA). La incógnita es a.`,
          law: `El par completo disponible no es a–A, porque a es la incógnita. Pero como los ángulos suman 180°, se obtiene C y entonces c y C forman un par completo: se puede aplicar la ley del seno.`,
          formula: [String.raw`C=180^{\circ}-A-B`, String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{c}{\operatorname{sen}C}`],
          solve: [
            String.raw`C=180^{\circ}-${A}^{\circ}-${B}^{\circ}=${t(tri.C, 1)}^{\circ}`,
            String.raw`a=\dfrac{c\cdot\operatorname{sen}A}{\operatorname{sen}C}=\dfrac{${c}\cdot\operatorname{sen}${A}${DEG}}{\operatorname{sen}${t(tri.C, 1)}${DEG}}=\dfrac{${c}\cdot ${t(sin(A), 4)}}{${t(sin(tri.C), 4)}}=\dfrac{${t(c * sin(A), 4)}}{${t(sin(tri.C), 4)}}\approx ${t(tri.a)}`,
          ],
          result: `a ≈ ${ans}.`,
          check: checkText(tri),
          meaning: `El lado c es opuesto al ángulo C = ${n(tri.C, 1)}° y a es opuesto a A = ${A}°; como ${tri.C > A ? 'C > A' : 'C < A'}, resulta ${tri.c > tri.a ? 'c > a' : 'c < a'}, coherente con el resultado.`,
          pitfall: `Usar directamente a/sen A = c/sen B. El lado c es opuesto a C, no a B: hay que calcular antes el tercer ángulo.`,
        }),
    })
  },
}

const s3: Template = {
  id: 's3',
  category: 'seno',
  level: 'intermedio',
  build(r) {
    const A = r.int(30, 70)
    const b = r.int(8, 20)
    const a = b + r.int(1, 12)
    const res = solveSSA(a, b, A)
    if (res.kind !== 'one') return null
    const tri = res.solutions[0]
    const base: Base = { template: 's3', category: 'seno', level: 'intermedio' }
    const sinB = (b * sin(A)) / a
    return finish(base, r, {
      statement: `En el triángulo ABC se conocen a = ${a} cm, b = ${b} cm y A = ${A}°. Calcula el ángulo B.`,
      unit: '°',
      target: 'B',
      tri,
      figure: { tris: [tri], layout: 'fromA' },
      hint: 'Despeja sen B con la ley del seno y luego usa la función inversa (arcsen).',
      summary: (ans) => `De sen B = b·sen A / a = ${n(sinB, 4)} se obtiene B = ${ans}. Como a > b, solo existe esa solución.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen dos lados (a = ${a} cm y b = ${b} cm) y el ángulo A = ${A}°, opuesto a a (caso SSA). La incógnita es B.`,
          law: `Hay un par completo (a y A) y se pide el ángulo opuesto a b: es un problema para la ley del seno. En el caso SSA hay que revisar si existen una o dos soluciones; aquí a > b y A es agudo, así que hay una sola.`,
          formula: [String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}`],
          solve: [
            String.raw`\operatorname{sen}B=\dfrac{b\cdot\operatorname{sen}A}{a}=\dfrac{${b}\cdot ${t(sin(A), 4)}}{${a}}=${t(sinB, 4)}`,
            String.raw`B=\operatorname{sen}^{-1}(${t(sinB, 4)})\approx ${t(tri.B, 1)}${DEG}`,
          ],
          result: `B ≈ ${ans}.`,
          check: `El ángulo suplementario, ${n(180 - tri.B, 1)}°, sumado con A daría ${n(180 - tri.B + A, 1)}°, que ya supera 180° sin contar el tercer ángulo, por lo que no es solución. ${checkText(tri)}`,
          meaning: `Como a es mayor que b, el ángulo A es mayor que B y el triángulo queda determinado de forma única.`,
          pitfall: `Olvidar revisar el ángulo suplementario en el caso SSA. Aquí no cabe, pero siempre hay que comprobarlo.`,
        }),
    })
  },
}

const s4: Template = {
  id: 's4',
  category: 'seno',
  level: 'avanzado',
  build(r) {
    const d = r.int(40, 120)
    const alpha = r.int(40, 80)
    const beta = r.int(40, 80)
    if (alpha + beta > 150) return null
    const tri = solveAngleAngleSide(alpha, beta, { name: 'c', value: d })!
    const base: Base = { template: 's4', category: 'seno', level: 'avanzado' }
    return finish(base, r, {
      statement: `Para medir la distancia a un árbol C situado al otro lado de un río, un topógrafo marca dos puntos A y B en su orilla, separados ${d} m. Con un teodolito mide ∠A = ${alpha}° y ∠B = ${beta}° (ángulos entre el segmento AB y las visuales al árbol). ¿A qué distancia está el árbol del punto A (distancia AC)?`,
      unit: 'm',
      target: 'b',
      tri,
      hint: 'Con los dos ángulos conoces el tercero. Identifica qué lado del triángulo es AC y cuál es su ángulo opuesto.',
      summary: (ans) => `AC es el lado b (opuesto a B). Con la ley del seno, b = c·sen B / sen C = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conoce la base AB = c = ${d} m y los ángulos en sus extremos, A = ${alpha}° y B = ${beta}° (caso ASA). La distancia AC es el lado b, opuesto al ángulo B.`,
          law: `La distancia al árbol no se puede medir directamente, pero con la base y los dos ángulos el triángulo queda determinado. Se obtiene C con la suma de ángulos y se aplica la ley del seno al par c–C.`,
          formula: [String.raw`C=180^{\circ}-A-B`, String.raw`\dfrac{b}{\operatorname{sen}B}=\dfrac{c}{\operatorname{sen}C}`],
          solve: [
            String.raw`C=180^{\circ}-${alpha}^{\circ}-${beta}^{\circ}=${t(tri.C, 1)}^{\circ}`,
            String.raw`b=\dfrac{c\cdot\operatorname{sen}B}{\operatorname{sen}C}=\dfrac{${d}\cdot\operatorname{sen}${beta}${DEG}}{\operatorname{sen}${t(tri.C, 1)}${DEG}}=\dfrac{${d}\cdot ${t(sin(beta), 4)}}{${t(sin(tri.C), 4)}}\approx ${t(tri.b)}`,
          ],
          result: `El árbol está a ≈ ${ans} del punto A.`,
          check: checkText(tri),
          meaning: `El resultado es coherente: AC es ${tri.b > d ? 'mayor' : 'menor'} que AB porque ${tri.B > tri.C ? 'B es mayor que C' : 'B es menor que C'}, es decir, según el ángulo opuesto.`,
          pitfall: `Confundir cuál es el lado opuesto a cada ángulo. AC está frente al vértice B, por lo que se empareja con sen B.`,
        }),
    })
  },
}

const s5: Template = {
  id: 's5',
  category: 'seno',
  level: 'avanzado',
  build(r) {
    const A = r.int(25, 50)
    const b = r.int(12, 28)
    const h = b * sin(A)
    const lo = Math.floor(h) + 1
    const hi = b - 1
    if (hi < lo) return null
    const a = r.int(lo, hi)
    const res = solveSSA(a, b, A)
    if (res.kind !== 'two') return null
    const [t1, t2] = res.solutions
    const sinB = (b * sin(A)) / a
    const base: Base = { template: 's5', category: 'seno', level: 'avanzado' }
    return finish(base, r, {
      statement: `Con los datos a = ${a} cm, b = ${b} cm y A = ${A}° existen dos triángulos ABC distintos. Calcula el ángulo B del triángulo en el que B es obtuso.`,
      unit: '°',
      target: 'B',
      tri: t2,
      figure: { tris: [t1, t2], layout: 'fromA' },
      hint: 'El seno de un ángulo y el de su suplementario valen lo mismo. Busca el ángulo obtuso.',
      summary: (ans) => `De sen B = ${n(sinB, 4)} salen B = ${n(t1.B, 1)}° y su suplementario 180° − ${n(t1.B, 1)}° = ${ans}, que es el obtuso.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen a = ${a} cm, b = ${b} cm y A = ${A}° (caso SSA). La incógnita es el ángulo B, y debe tomarse el obtuso.`,
          law: `Es un caso SSA, por lo que la ley del seno puede dar dos triángulos. La altura desde C es h = b·sen A = ${n(h)} cm y se cumple h < a < b (${n(h)} < ${a} < ${b}), la condición de dos soluciones.`,
          formula: [String.raw`\operatorname{sen}B=\dfrac{b\cdot\operatorname{sen}A}{a}`, String.raw`B_{1}=\operatorname{sen}^{-1}(\operatorname{sen}B),\qquad B_{2}=180^{\circ}-B_{1}`],
          solve: [
            String.raw`\operatorname{sen}B=\dfrac{${b}\cdot ${t(sin(A), 4)}}{${a}}=${t(sinB, 4)}`,
            String.raw`B_{1}\approx ${t(t1.B, 1)}${DEG}\qquad B_{2}=180^{\circ}-${t(t1.B, 1)}^{\circ}=${t(t2.B, 1)}${DEG}`,
          ],
          result: `El ángulo obtuso es B ≈ ${ans}.`,
          check: `Para B₂ el tercer ángulo es C = 180° − ${A}° − ${n(t2.B, 1)}° = ${n(t2.C, 1)}° > 0, así que ese triángulo existe. Para B₁ se obtiene C = ${n(t1.C, 1)}°. ${checkText(t2)}`,
          meaning: `Los dos triángulos comparten A, b y a. Uno tiene B agudo (${n(t1.B, 1)}°) y el otro B obtuso (${n(t2.B, 1)}°); por eso el dato SSA no determina de forma única el triángulo.`,
          pitfall: `Quedarse solo con el valor que entrega la calculadora (siempre agudo). Hay que añadir el ángulo suplementario y comprobar que A + B < 180°.`,
        }),
    })
  },
}

const c1: Template = {
  id: 'c1',
  category: 'coseno',
  level: 'básico',
  build(r) {
    const b = r.int(6, 25)
    const c = r.int(6, 25)
    const A = r.int(30, 85)
    const tri = solveSAS(b, c, A)
    if (!tri) return null
    const base: Base = { template: 'c1', category: 'coseno', level: 'básico' }
    const sum = b * b + c * c
    const prod = 2 * b * c * cos(A)
    return finish(base, r, {
      statement: `En el triángulo ABC se conocen b = ${b} cm, c = ${c} cm y el ángulo A = ${A}° comprendido entre ellos. Calcula el lado a.`,
      unit: 'cm',
      target: 'a',
      tri,
      hint: 'Los dos lados que conoces forman el ángulo dado: la ley del coseno calcula el tercero.',
      summary: (ans) => `Con a² = b² + c² − 2bc·cos A = ${n(sum - prod, 4)} se obtiene a = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen dos lados, b = ${b} cm y c = ${c} cm, y el ángulo A = ${A}° que forman entre sí (caso SAS). La incógnita es a, el lado opuesto a A.`,
          law: `No hay ningún par lado–ángulo opuesto completo (a es la incógnita), así que la ley del seno no se puede usar. Con dos lados y el ángulo comprendido corresponde la ley del coseno.`,
          formula: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`],
          solve: [
            String.raw`a^{2}=${b}^{2}+${c}^{2}-2\cdot ${b}\cdot ${c}\cdot\cos ${A}${DEG}`,
            String.raw`a^{2}=${sum}-${t(prod, 4)}=${t(sum - prod, 4)}`,
            String.raw`a=\sqrt{${t(sum - prod, 4)}}\approx ${t(tri.a)}`,
          ],
          result: `a ≈ ${ans}.`,
          check: checkText(tri),
          meaning: `Como A es agudo (${A}° < 90°), a² resulta menor que b² + c²: el lado a es menor que el que se obtendría con un ángulo recto (${n(Math.sqrt(sum))} cm).`,
          pitfall: `Olvidar la raíz cuadrada al final: la fórmula entrega a², no a.`,
        }),
    })
  },
}

/** Terna de lados válida (SSS), ordenada a ≤ b ≤ c, con ángulos no degenerados. */
function validSSS(r: Rng, lo: number, hi: number, obtuse = false): Triangle | null {
  const [s0, s1_, s2_] = [r.int(lo, hi), r.int(lo, hi), r.int(lo, hi)].sort((p, q) => p - q)
  const tri = solveSSS(s0, s1_, s2_)
  if (!tri) return null
  if (Math.min(tri.A, tri.B, tri.C) < 20) return null
  if (obtuse && tri.C < 100) return null
  if (!obtuse && tri.C > 100) return null
  return tri
}

const c2: Template = {
  id: 'c2',
  category: 'coseno',
  level: 'intermedio',
  build(r) {
    const tri = validSSS(r, 5, 20)
    if (!tri) return null
    // Se reparten los lados al azar entre a, b y c para variar la figura.
    const sides = [tri.a, tri.b, tri.c].sort(() => r.next() - 0.5)
    const sss = solveSSS(sides[0], sides[1], sides[2])!
    const { a, b, c } = sss
    const base: Base = { template: 'c2', category: 'coseno', level: 'intermedio' }
    const cosA = (b * b + c * c - a * a) / (2 * b * c)
    return finish(base, r, {
      statement: `Un triángulo ABC tiene lados a = ${a} cm, b = ${b} cm y c = ${c} cm. Calcula el ángulo A.`,
      unit: '°',
      target: 'A',
      tri: sss,
      hint: 'Despeja cos A de la ley del coseno y usa la función inversa (arccos).',
      summary: (ans) => `De cos A = (b² + c² − a²)/(2bc) = ${n(cosA, 4)} resulta A = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen los tres lados (caso SSS): a = ${a} cm, b = ${b} cm y c = ${c} cm. La incógnita es el ángulo A, opuesto a a.`,
          law: `No se conoce ningún ángulo, así que no hay un par lado–ángulo para la ley del seno. Con tres lados se usa la ley del coseno despejando el ángulo.`,
          formula: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`, String.raw`\cos A=\dfrac{b^{2}+c^{2}-a^{2}}{2bc}`],
          solve: [
            String.raw`\cos A=\dfrac{${b}^{2}+${c}^{2}-${a}^{2}}{2\cdot ${b}\cdot ${c}}=\dfrac{${b * b + c * c - a * a}}{${2 * b * c}}=${t(cosA, 4)}`,
            String.raw`A=\cos^{-1}(${t(cosA, 4)})\approx ${t(sss.A, 1)}${DEG}`,
          ],
          result: `A ≈ ${ans}.`,
          check: checkText(sss),
          meaning: `El signo de cos A indica el tipo de ángulo: ${cosA >= 0 ? 'positivo, A es agudo' : 'negativo, A es obtuso'}. El ángulo es mayor cuanto mayor es el lado opuesto.`,
          pitfall: `Cambiar el orden de la resta en el numerador: es b² + c² − a² (el lado opuesto al ángulo va restando).`,
        }),
    })
  },
}

const c3: Template = {
  id: 'c3',
  category: 'coseno',
  level: 'intermedio',
  build(r) {
    const v1 = r.int(12, 40)
    const v2 = r.int(12, 40)
    const th = r.int(30, 140)
    const hrs = r.int(1, 3)
    const c = v1 * hrs
    const b = v2 * hrs
    const tri = solveSAS(b, c, th)
    if (!tri) return null
    const base: Base = { template: 'c3', category: 'coseno', level: 'intermedio' }
    const sum = b * b + c * c
    const prod = 2 * b * c * cos(th)
    return finish(base, r, {
      statement: `Dos barcos salen a la vez del puerto A. El barco B navega a ${v1} km/h y el barco C a ${v2} km/h; sus rumbos forman un ángulo de ${th}°. Después de ${hrs} ${hrs === 1 ? 'hora' : 'horas'}, ¿a qué distancia se encuentran entre sí?`,
      unit: 'km',
      target: 'a',
      tri,
      hint: 'Los recorridos de cada barco son dos lados del triángulo y el ángulo entre los rumbos es el ángulo comprendido.',
      summary: (ans) => `Con los recorridos c = ${c} km y b = ${b} km y el ángulo ${th}°, a² = ${n(sum - prod, 2)} y a = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Distancia recorrida por B: c = ${v1}·${hrs} = ${c} km. Distancia recorrida por C: b = ${v2}·${hrs} = ${b} km. El ángulo entre los rumbos es A = ${th}°. Se busca la distancia BC = a.`,
          law: `Se conocen dos lados y el ángulo comprendido entre ellos (caso SAS); no hay un par lado–ángulo opuesto, de modo que corresponde la ley del coseno.`,
          formula: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`],
          solve: [
            String.raw`a^{2}=${b}^{2}+${c}^{2}-2\cdot ${b}\cdot ${c}\cdot\cos ${th}${DEG}`,
            String.raw`a^{2}=${sum}-(${t(prod, 4)})=${t(sum - prod, 4)}`,
            String.raw`a=\sqrt{${t(sum - prod, 4)}}\approx ${t(tri.a)}`,
          ],
          result: `Los barcos están a ≈ ${ans} uno del otro.`,
          check: checkText(tri),
          meaning: `La distancia entre los barcos es siempre menor que la suma de sus recorridos (${b + c} km) y mayor que su diferencia (${Math.abs(b - c)} km), como exige la desigualdad triangular.`,
          pitfall: `Usar velocidades en lugar de distancias: primero se multiplica cada velocidad por el tiempo.`,
        }),
    })
  },
}

const c4: Template = {
  id: 'c4',
  category: 'coseno',
  level: 'avanzado',
  build(r) {
    const tri = validSSS(r, 5, 22, true)
    if (!tri) return null
    // El lado mayor (tri.c) pasa a ser «a»: el ángulo A que se pregunta es el obtuso.
    const sss = solveSSS(tri.c, tri.a, tri.b)!
    const { a, b, c } = sss
    const base: Base = { template: 'c4', category: 'coseno', level: 'avanzado' }
    const cosA = (b * b + c * c - a * a) / (2 * b * c)
    return finish(base, r, {
      statement: `Un terreno triangular ABC tiene lados a = ${a} m, b = ${b} m y c = ${c} m. Calcula el ángulo A, opuesto al lado a.`,
      unit: '°',
      target: 'A',
      tri: sss,
      hint: 'Un coseno negativo corresponde a un ángulo obtuso: la calculadora lo da directamente con arccos.',
      summary: (ans) => `cos A = ${n(cosA, 4)} es negativo, así que A es obtuso: A = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen los tres lados (caso SSS): a = ${a} m, b = ${b} m y c = ${c} m. La incógnita es el ángulo A, opuesto al lado mayor.`,
          law: `Con tres lados se usa la ley del coseno despejando el ángulo. Aquí conviene no usar el seno: el seno no distingue entre un ángulo y su suplementario, mientras que el coseno sí.`,
          formula: [String.raw`\cos A=\dfrac{b^{2}+c^{2}-a^{2}}{2bc}`],
          solve: [
            String.raw`\cos A=\dfrac{${b}^{2}+${c}^{2}-${a}^{2}}{2\cdot ${b}\cdot ${c}}=\dfrac{${b * b + c * c - a * a}}{${2 * b * c}}=${t(cosA, 4)}`,
            String.raw`A=\cos^{-1}(${t(cosA, 4)})\approx ${t(sss.A, 1)}${DEG}`,
          ],
          result: `A ≈ ${ans}.`,
          check: checkText(sss),
          meaning: `Como a² = ${a * a} es mayor que b² + c² = ${b * b + c * c}, el ángulo opuesto al lado a es obtuso (generaliza el teorema de Pitágoras: a² > b² + c² implica A > 90°).`,
          pitfall: `Ignorar el signo negativo del numerador y reportar un ángulo agudo. Si cos A < 0, el ángulo es obtuso.`,
        }),
    })
  },
}

const c5: Template = {
  id: 'c5',
  category: 'coseno',
  level: 'avanzado',
  build(r) {
    const b = r.int(15, 60)
    const c = r.int(15, 60)
    const A = r.int(100, 140)
    const tri = solveSAS(b, c, A)
    if (!tri) return null
    const base: Base = { template: 'c5', category: 'coseno', level: 'avanzado' }
    const sum = b * b + c * c
    const prod = 2 * b * c * cos(A)
    return finish(base, r, {
      statement: `Un terreno triangular ABC tiene los lados AB = c = ${c} m y AC = b = ${b} m, que forman en A un ángulo de ${A}°. ¿Cuánto mide el lado BC?`,
      unit: 'm',
      target: 'a',
      tri,
      hint: 'Cuidado con el signo: el coseno de un ángulo obtuso es negativo y cambia el efecto del término −2bc·cos A.',
      summary: (ans) => `Como cos ${A}° = ${n(cos(A), 4)} es negativo, −2bc·cos A suma: a² = ${n(sum - prod, 2)} y a = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen AB = c = ${c} m, AC = b = ${b} m y el ángulo comprendido A = ${A}° (obtuso). La incógnita es BC = a.`,
          law: `Dos lados y el ángulo comprendido (caso SAS): ley del coseno. Con un ángulo obtuso hay que cuidar el signo del coseno.`,
          formula: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`],
          solve: [
            String.raw`a^{2}=${b}^{2}+${c}^{2}-2\cdot ${b}\cdot ${c}\cdot\cos ${A}${DEG}`,
            String.raw`\cos ${A}${DEG}=${t(cos(A), 4)}\;\Rightarrow\; -2\cdot ${b}\cdot ${c}\cdot(${t(cos(A), 4)})=+${t(-prod, 4)}`,
            String.raw`a^{2}=${sum}+${t(-prod, 4)}=${t(sum - prod, 4)}\;\Rightarrow\; a=\sqrt{${t(sum - prod, 4)}}\approx ${t(tri.a)}`,
          ],
          result: `BC ≈ ${ans}.`,
          check: checkText(tri),
          meaning: `Con un ángulo obtuso, a² es mayor que b² + c² (${sum}): el lado opuesto al ángulo obtuso es el más largo del triángulo.`,
          pitfall: `Tratar el término del coseno como si se restara siempre: con cos negativo el resultado se suma y a² crece.`,
        }),
    })
  },
}

const m0: Template = {
  id: 'm0',
  category: 'combinadas',
  level: 'básico',
  build(r) {
    const A = r.int(30, 80)
    const B = r.int(30, 80)
    const a = r.int(8, 30)
    if (A + B > 150) return null
    const tri = solveAngleAngleSide(A, B, { name: 'a', value: a })!
    const base: Base = { template: 'm0', category: 'combinadas', level: 'básico' }
    const bR = Math.round(tri.b * 1e4) / 1e4
    const sumSq = a * a + bR * bR
    const prod = 2 * a * bR * cos(tri.C)
    return finish(base, r, {
      statement: `En el triángulo ABC, A = ${A}°, B = ${B}° y a = ${a} cm. Calcula el lado c: halla primero b con la ley del seno y después c con la ley del coseno.`,
      unit: 'cm',
      target: 'c',
      tri,
      hint: 'Con b y el ángulo C = 180° − A − B ya tienes dos lados y el ángulo comprendido entre ellos.',
      summary: (ans) => `Con la ley del seno b = ${n(tri.b, 4)} cm y, con la ley del coseno, c² = a² + b² − 2ab·cos C da c = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen dos ángulos (A = ${A}° y B = ${B}°) y el lado a = ${a} cm. Se pide c, resolviendo en dos pasos con las dos leyes.`,
          law: `Paso 1: el par a–A está completo y B es conocido, así que la ley del seno da b. Paso 2: con a, b y el ángulo C comprendido entre ellos (C = 180° − A − B), la ley del coseno da c. Ambas leyes describen el mismo triángulo, por lo que deben dar el mismo valor que la ley del seno aplicada directamente.`,
          formula: [String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}`, String.raw`c^{2}=a^{2}+b^{2}-2ab\cos C`],
          solve: [
            String.raw`b=\dfrac{${a}\cdot ${t(sin(B), 4)}}{${t(sin(A), 4)}}\approx ${t(bR, 4)}`,
            String.raw`C=180^{\circ}-${A}^{\circ}-${B}^{\circ}=${t(tri.C, 1)}${DEG}`,
            String.raw`c^{2}=${a}^{2}+${t(bR, 4)}^{2}-2\cdot ${a}\cdot ${t(bR, 4)}\cdot\cos ${t(tri.C, 1)}${DEG}=${t(sumSq, 4)}-${t(prod, 4)}=${t(sumSq - prod, 4)}`,
            String.raw`c=\sqrt{${t(sumSq - prod, 4)}}\approx ${t(tri.c)}`,
          ],
          result: `c ≈ ${ans}.`,
          check: `Aplicando la ley del seno directamente: c = a·sen C / sen A = ${n((a * sin(tri.C)) / sin(A))} cm, el mismo valor. ${checkText(tri)}`,
          meaning: `Que las dos leyes coincidan es una comprobación poderosa: ambas expresan relaciones del mismo triángulo.`,
          pitfall: `Redondear b demasiado pronto: conviene conservar al menos cuatro decimales en los pasos intermedios.`,
        }),
    })
  },
}

const m1: Template = {
  id: 'm1',
  category: 'combinadas',
  level: 'intermedio',
  build(r) {
    const b = r.int(8, 30)
    const c = r.int(8, 30)
    if (b === c) return null
    const A = r.int(35, 120)
    const tri = solveSAS(b, c, A)
    if (!tri) return null
    // Se pregunta el ángulo opuesto al lado menor: nunca es obtuso, así que arcsen es válido.
    const ask: 'B' | 'C' = b < c ? 'B' : 'C'
    const small = ask === 'B' ? b : c
    const base: Base = { template: 'm1', category: 'combinadas', level: 'intermedio' }
    const sinX = (small * sin(A)) / tri.a
    const sum = b * b + c * c
    const prod = 2 * b * c * cos(A)
    return finish(base, r, {
      statement: `En el triángulo ABC se conocen b = ${b} cm, c = ${c} cm y A = ${A}°. Calcula el ángulo ${ask}.`,
      unit: '°',
      target: ask,
      tri,
      hint: 'Primero necesitas el lado a (¿qué ley sirve con dos lados y el ángulo entre ellos?). Después, una razón del seno.',
      summary: (ans) => `Primero a = ${n(tri.a)} cm con la ley del coseno; luego sen ${ask} = ${small}·sen ${A}° / a = ${n(sinX, 4)}, y ${ask} = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen b = ${b} cm, c = ${c} cm y el ángulo comprendido A = ${A}° (caso SAS). Se pide el ángulo ${ask}. Ninguna ley resuelve la pregunta en un solo paso, por eso se combinan.`,
          law: `Paso 1: con dos lados y el ángulo entre ellos se halla a con la ley del coseno. Paso 2: ya con el par completo a–A, se usa la ley del seno para el ángulo ${ask}. Se pregunta por el ángulo opuesto al lado menor (${small} cm), que no puede ser obtuso, así que arcsen entrega el valor correcto.`,
          formula: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`, String.raw`\dfrac{\operatorname{sen}${ask}}{${small === b ? 'b' : 'c'}}=\dfrac{\operatorname{sen}A}{a}`],
          solve: [
            String.raw`a^{2}=${b}^{2}+${c}^{2}-2\cdot ${b}\cdot ${c}\cdot\cos ${A}${DEG}=${sum}-(${t(prod, 4)})=${t(sum - prod, 4)}\;\Rightarrow\; a\approx ${t(tri.a, 4)}`,
            String.raw`\operatorname{sen}${ask}=\dfrac{${small}\cdot\operatorname{sen}${A}${DEG}}{${t(tri.a, 4)}}=\dfrac{${t(small * sin(A), 4)}}{${t(tri.a, 4)}}=${t(sinX, 4)}`,
            String.raw`${ask}=\operatorname{sen}^{-1}(${t(sinX, 4)})\approx ${t(tri[ask], 1)}${DEG}`,
          ],
          result: `${ask} ≈ ${ans}.`,
          check: checkText(tri),
          meaning: `Se combinaron las dos leyes: el coseno para cerrar el triángulo y el seno para el ángulo. El tercer ángulo es ${n(tri[ask === 'B' ? 'C' : 'B'], 1)}°.`,
          pitfall: `Aplicar la ley del seno desde el inicio sin conocer a. Antes de usarla hay que tener un par lado–ángulo opuesto completo.`,
        }),
    })
  },
}

const m2: Template = {
  id: 'm2',
  category: 'combinadas',
  level: 'intermedio',
  build(r) {
    const tri0 = validSSS(r, 6, 24)
    if (!tri0) return null
    // a = lado intermedio, b = lado menor, c = lado mayor: B < C, así que B es siempre agudo.
    const sss = solveSSS(tri0.b, tri0.a, tri0.c)
    if (!sss) return null
    const { a, b, c } = sss
    if (!(b < c)) return null
    const base: Base = { template: 'm2', category: 'combinadas', level: 'intermedio' }
    const cosA = (b * b + c * c - a * a) / (2 * b * c)
    const sinB = (b * sin(sss.A)) / a
    return finish(base, r, {
      statement: `Un triángulo ABC tiene lados a = ${a} cm, b = ${b} cm y c = ${c} cm. Calcula el ángulo B. (Sugerencia: encuentra primero el ángulo A).`,
      unit: '°',
      target: 'B',
      tri: sss,
      hint: 'Obtén primero un ángulo con la ley del coseno; después usa la ley del seno con el par a–A.',
      summary: (ans) => `Con la ley del coseno A = ${n(sss.A, 1)}°; con la del seno, sen B = b·sen A / a = ${n(sinB, 4)} y B = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Se conocen los tres lados (caso SSS): a = ${a} cm, b = ${b} cm y c = ${c} cm. Se pide el ángulo B.`,
          law: `Con tres lados no hay ningún par lado–ángulo, así que se empieza con la ley del coseno para hallar A. Una vez conocido A, el par a–A permite usar la ley del seno para B. Como b es menor que c, B es menor que C y por tanto agudo: arcsen es seguro.`,
          formula: [String.raw`\cos A=\dfrac{b^{2}+c^{2}-a^{2}}{2bc}`, String.raw`\dfrac{\operatorname{sen}B}{b}=\dfrac{\operatorname{sen}A}{a}`],
          solve: [
            String.raw`\cos A=\dfrac{${b}^{2}+${c}^{2}-${a}^{2}}{2\cdot ${b}\cdot ${c}}=\dfrac{${b * b + c * c - a * a}}{${2 * b * c}}=${t(cosA, 4)}\;\Rightarrow\; A\approx ${t(sss.A, 1)}${DEG}`,
            String.raw`\operatorname{sen}B=\dfrac{b\cdot\operatorname{sen}A}{a}=\dfrac{${b}\cdot ${t(sin(sss.A), 4)}}{${a}}=${t(sinB, 4)}`,
            String.raw`B=\operatorname{sen}^{-1}(${t(sinB, 4)})\approx ${t(sss.B, 1)}${DEG}`,
          ],
          result: `B ≈ ${ans}.`,
          check: checkText(sss),
          meaning: `Usar el coseno primero y el seno después evita el problema del ángulo suplementario: como B está frente a un lado que no es el mayor, es agudo.`,
          pitfall: `Calcular B con arcsen cuando B podría ser obtuso. Aquí es seguro porque B no se opone al lado mayor.`,
        }),
    })
  },
}

const m3: Template = {
  id: 'm3',
  category: 'combinadas',
  level: 'avanzado',
  build(r) {
    const d1 = r.int(20, 60)
    const d2 = r.int(15, 50)
    const tau = r.int(30, 100)
    const B = 180 - tau
    // Vértices: A (puerto), B (giro), C (llegada). c = AB = d1, a = BC = d2, ángulo interior en B.
    const b = Math.sqrt(d1 * d1 + d2 * d2 - 2 * d1 * d2 * cos(B))
    const tri = solveSSS(d2, b, d1)
    if (!tri) return null
    if (!(tri.a < tri.b)) return null // garantiza que el ángulo A sea agudo
    const base: Base = { template: 'm3', category: 'combinadas', level: 'avanzado' }
    const sinA = (d2 * sin(B)) / b
    const sum = d1 * d1 + d2 * d2
    const prod = 2 * d1 * d2 * cos(B)
    return finish(base, r, {
      statement: `Un barco sale del puerto A y navega ${d1} km hasta B. Allí gira ${tau}° y navega ${d2} km hasta C. Si regresa de C a A en línea recta, ¿qué ángulo forma ese camino de regreso con el primer tramo AB? (Calcula el ángulo A del triángulo ABC).`,
      unit: '°',
      target: 'A',
      tri,
      hint: 'El ángulo interior del triángulo en B no es el ángulo girado, sino su suplementario. Necesitas primero la distancia AC.',
      summary: (ans) => `El ángulo interior en B es 180° − ${tau}° = ${B}°; con él AC = ${n(b)} km (ley del coseno) y sen A = ${d2}·sen ${B}° / AC = ${n(sinA, 4)}, de donde A = ${ans}.`,
      solution: (ans) =>
        buildSolution({
          data: `Tramo AB = c = ${d1} km, tramo BC = a = ${d2} km. Al girar ${tau}° el barco cambia de rumbo, pero el ángulo interior del triángulo en B es el suplementario: B = 180° − ${tau}° = ${B}°. Se pide el ángulo A.`,
          law: `Paso 1: con dos lados y el ángulo comprendido (caso SAS) se calcula el lado de regreso b = AC con la ley del coseno. Paso 2: con el par b–B ya completo, se usa la ley del seno para A. Como a < b, el ángulo A es menor que B y, por tanto, agudo.`,
          formula: [String.raw`b^{2}=a^{2}+c^{2}-2ac\cos B`, String.raw`\dfrac{\operatorname{sen}A}{a}=\dfrac{\operatorname{sen}B}{b}`],
          solve: [
            String.raw`b^{2}=${d2}^{2}+${d1}^{2}-2\cdot ${d2}\cdot ${d1}\cdot\cos ${B}${DEG}=${sum}-(${t(prod, 4)})=${t(sum - prod, 4)}\;\Rightarrow\; b\approx ${t(b, 4)}`,
            String.raw`\operatorname{sen}A=\dfrac{a\cdot\operatorname{sen}B}{b}=\dfrac{${d2}\cdot ${t(sin(B), 4)}}{${t(b, 4)}}=${t(sinA, 4)}`,
            String.raw`A=\operatorname{sen}^{-1}(${t(sinA, 4)})\approx ${t(tri.A, 1)}${DEG}`,
          ],
          result: `El camino de regreso forma con AB un ángulo de A ≈ ${ans}. La distancia de regreso es AC ≈ ${n(b)} km.`,
          check: checkText(tri),
          meaning: `La distancia de regreso (${n(b)} km) es menor que el recorrido total de ida (${d1 + d2} km), como corresponde a un atajo en línea recta.`,
          pitfall: `Usar ${tau}° como ángulo del triángulo en B. El ángulo girado y el ángulo interior son suplementarios (suman 180°).`,
        }),
    })
  },
}

export const TEMPLATES: Template[] = [s1, s2, s3, s4, s5, c1, c2, c3, c4, c5, m0, m1, m2, m3]

/* ───────────── Generación ───────────── */
const recent: string[] = []

/** Genera un problema; evita repetir los últimos enunciados de la sesión. */
export function generateProblem(category: Category, r: Rng = makeRng(Math.floor(Math.random() * 2 ** 31))): Problem {
  const lv = r.next()
  const level: Level = lv < 0.3 ? 'básico' : lv < 0.7 ? 'intermedio' : 'avanzado'
  const pool = TEMPLATES.filter((x) => x.category === category)
  const byLevel = pool.filter((x) => x.level === level)
  for (let i = 0; i < 200; i++) {
    const tpl = r.pick(byLevel.length ? byLevel : pool)
    const p = tpl.build(r)
    if (!p || recent.includes(p.statement)) continue
    recent.push(p.statement)
    if (recent.length > 25) recent.shift()
    return p
  }
  // Muy improbable: se acepta una repetición antes que fallar.
  for (;;) {
    const p = r.pick(pool).build(r)
    if (p) return p
  }
}

/** Problema determinista de una plantilla concreta (ejemplos resueltos). */
export function makeProblem(templateId: string, seed: number): Problem {
  const tpl = TEMPLATES.find((x) => x.id === templateId)!
  const r = makeRng(seed)
  for (let i = 0; i < 500; i++) {
    const p = tpl.build(r)
    if (p) return p
  }
  throw new Error(`No se pudo construir la plantilla ${templateId}`)
}

/* ───────────── Corrección de respuestas ───────────── */
/** Extrae un número de «12,5», «12.5 cm», « 40,3° »… Devuelve null si el texto no es una respuesta numérica. */
export function parseAnswer(raw: string): number | null {
  const s = raw.trim().toLowerCase().replace(/\s+/g, ' ')
  const m = s.match(/^(-?\d+(?:[.,]\d+)?)\s*(cm|m|km|°|º|grados|metros|kilómetros|kilometros|centímetros|centimetros)?\.?$/)
  if (!m) return null
  const x = Number(m[1].replace(',', '.'))
  return Number.isFinite(x) ? x : null
}

/** Tolerancia: dos unidades de la última cifra pedida (p. ej. 0,02 con dos decimales). */
export const toleranceFor = (p: Pick<Problem, 'decimals'>) => 2 * Math.pow(10, -p.decimals)

export function isCorrect(p: Problem, raw: string): boolean {
  const x = parseAnswer(raw)
  return x !== null && Math.abs(x - p.answer) <= toleranceFor(p)
}
