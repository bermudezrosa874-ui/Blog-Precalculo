import { fmt, solveSSA, solveSSS, toRad } from '../math/geometry'
import { generateProblem, type Problem, type Rng } from '../exercises/problems'

export type Topic = 'seno' | 'coseno' | 'combinadas' | 'conceptos'
export type Skill =
  | 'elegir-ley'
  | 'ley-seno-calculo'
  | 'ley-coseno-calculo'
  | 'combinadas-calculo'
  | 'ssa'
  | 'angulos'
  | 'procedimientos'
  | 'conceptos'

export type McOption = { text: string; why: string }

export type Question =
  | { type: 'mc'; key: string; topic: Topic; skill: Skill; prompt: string; options: McOption[]; correct: number }
  | { type: 'num'; key: string; topic: Topic; skill: Skill; problem: Problem }

const n = (x: number, d = 2) => fmt(x, d)
const cos = (d: number) => Math.cos(toRad(d))

function shuffle<T>(r: Rng, xs: T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r.next() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function mcq(
  r: Rng,
  base: { key: string; topic: Topic; skill: Skill; prompt: string },
  right: McOption,
  wrong: McOption[],
): Question {
  const options = shuffle(r, [right, ...wrong])
  return { type: 'mc', ...base, options, correct: options.indexOf(right) }
}

/* ───────────── Elegir la ley (o reconocer que no se puede) ───────────── */
const LAW_S = 'Ley del Seno'
const LAW_C = 'Ley del Coseno'
const NOPE = 'No es posible resolverlo con esos datos'

function chooseLaw(r: Rng): Question {
  const kind = r.pick(['SAS', 'SSS', 'ASA', 'AAS', 'SSA', 'imposible', 'AAA'] as const)
  const base = (key: string, prompt: string) => ({
    key: `ley-${kind}-${key}`,
    topic: 'combinadas' as Topic,
    skill: 'elegir-ley' as Skill,
    prompt,
  })
  if (kind === 'SAS') {
    const b = r.int(5, 20)
    const c = r.int(5, 20)
    const A = r.int(30, 120)
    return mcq(
      r,
      base(`${b}-${c}-${A}`, `En un triángulo se conocen dos lados de ${b} cm y ${c} cm y el ángulo de ${A}° que forman entre ellos. Queremos conocer el tercer lado. ¿Cuál de estas leyes permite resolver directamente el problema?`),
      { text: LAW_C, why: 'Hay dos lados y el ángulo comprendido entre ellos (caso SAS): la ley del coseno entrega el tercer lado en un solo paso.' },
      [
        { text: LAW_S, why: 'La ley del seno necesita un par completo lado–ángulo opuesto, y aquí el ángulo conocido no es opuesto a ninguno de los dos lados dados.' },
        { text: NOPE, why: 'Sí es posible: dos lados y el ángulo comprendido determinan completamente el triángulo.' },
      ],
    )
  }
  if (kind === 'SSS') {
    for (;;) {
      const s = [r.int(5, 20), r.int(5, 20), r.int(5, 20)].sort((x, y) => x - y)
      if (!solveSSS(s[0], s[1], s[2])) continue
      return mcq(
        r,
        base(s.join('-'), `Un triángulo tiene lados de ${s[0]} cm, ${s[1]} cm y ${s[2]} cm. Queremos conocer sus ángulos. ¿Cuál de estas leyes permite resolver directamente el problema?`),
        { text: LAW_C, why: 'Se conocen los tres lados (caso SSS): despejando el ángulo en la ley del coseno se obtiene cada uno directamente.' },
        [
          { text: LAW_S, why: 'La ley del seno necesita conocer al menos un ángulo para formar un par lado–ángulo opuesto; aquí no se conoce ninguno.' },
          { text: NOPE, why: 'Sí es posible: tres lados que cumplen la desigualdad triangular determinan el triángulo.' },
        ],
      )
    }
  }
  if (kind === 'ASA' || kind === 'AAS') {
    const A = r.int(30, 80)
    const B = r.int(30, 80)
    const L = r.int(6, 30)
    const text =
      kind === 'ASA'
        ? `En un triángulo se conocen dos ángulos de ${A}° y ${B}° y el lado de ${L} cm comprendido entre ellos. Queremos conocer los otros lados. ¿Cuál de estas leyes permite resolver directamente el problema?`
        : `En un triángulo se conocen dos ángulos de ${A}° y ${B}° y el lado de ${L} cm opuesto al primero. Queremos conocer los otros lados. ¿Cuál de estas leyes permite resolver directamente el problema?`
    return mcq(
      r,
      base(`${A}-${B}-${L}`, text),
      { text: LAW_S, why: `Con dos ángulos se obtiene el tercero (180° − ${A}° − ${B}° = ${180 - A - B}°) y el lado conocido forma un par completo con su ángulo opuesto: corresponde la ley del seno.` },
      [
        { text: LAW_C, why: 'La ley del coseno pide dos lados y el ángulo comprendido, o bien tres lados; aquí solo se conoce un lado.' },
        { text: NOPE, why: 'Sí es posible: dos ángulos y un lado determinan el triángulo (casos ASA y AAS).' },
      ],
    )
  }
  if (kind === 'SSA') {
    const A = r.int(30, 70)
    const b = r.int(8, 20)
    const a = r.int(8, 24)
    return mcq(
      r,
      base(`${a}-${b}-${A}`, `En un triángulo se conocen a = ${a} cm, b = ${b} cm y el ángulo A = ${A}°, opuesto a a. Queremos conocer el ángulo B. ¿Cuál de estas leyes permite resolver directamente el problema?`),
      { text: LAW_S, why: 'a y A forman un par completo lado–ángulo opuesto, así que sen B = b·sen A / a. Es el caso SSA, en el que además hay que revisar si hay una o dos soluciones.' },
      [
        { text: LAW_C, why: 'La ley del coseno exigiría que A estuviera comprendido entre los dos lados; aquí A es opuesto a a, no está entre a y b.' },
        { text: NOPE, why: 'Sí se puede: el caso SSA tiene solución (cero, una o dos), solo hay que analizarlo.' },
      ],
    )
  }
  if (kind === 'imposible') {
    const x = r.int(95, 130)
    const y = r.int(180 - x + 1, 170)
    return mcq(
      r,
      base(`${x}-${y}`, `Un triángulo tendría dos ángulos interiores de ${x}° y ${y}°, y un lado de ${r.int(5, 20)} cm. Queremos calcular los demás lados. ¿Cuál de estas leyes permite resolver directamente el problema?`),
      { text: NOPE, why: `Los ángulos interiores suman 180°, y ${x}° + ${y}° = ${x + y}° ya supera ese total: el triángulo no existe, así que no hay nada que resolver.` },
      [
        { text: LAW_S, why: 'La ley del seno solo describe triángulos que existen; antes hay que comprobar que los datos sean compatibles.' },
        { text: LAW_C, why: 'Tampoco: ninguna ley permite calcular lados de un triángulo que no puede existir.' },
      ],
    )
  }
  // AAA: tres ángulos y ningún lado.
  const A = r.int(30, 80)
  const B = r.int(30, 80)
  const C = 180 - A - B
  if (C < 20) return chooseLaw(r)
  return mcq(
    r,
    base(`${A}-${B}-${C}`, `De un triángulo se conocen únicamente sus tres ángulos: ${A}°, ${B}° y ${C}°. ¿Cuál de estas leyes permite calcular las longitudes de sus lados?`),
    { text: NOPE, why: 'Los tres ángulos fijan solo la forma del triángulo, no su tamaño: hay infinitos triángulos semejantes. Hace falta conocer al menos un lado.' },
    [
      { text: LAW_S, why: 'La ley del seno relaciona lados con ángulos opuestos, pero necesita al menos un lado conocido para fijar la escala.' },
      { text: LAW_C, why: 'La ley del coseno parte de lados conocidos; sin ningún lado no hay por dónde empezar.' },
    ],
  )
}

/* ───────────── ¿Cuántos triángulos? (SSA) ───────────── */
function ssaCount(r: Rng): Question {
  for (let i = 0; i < 300; i++) {
    const obtuse = r.next() < 0.25
    const A = obtuse ? r.int(95, 140) : r.int(25, 65)
    const b = r.int(8, 24)
    const a = r.int(4, 30)
    const res = solveSSA(a, b, A)
    // Se evita el caso límite a ≈ h, que dependería de decimales.
    if (!obtuse && Math.abs(a - res.h) < 0.4) continue
    const kind = res.kind
    const h = n(res.h)
    const base = {
      key: `ssa-${a}-${b}-${A}`,
      topic: 'seno' as Topic,
      skill: 'ssa' as Skill,
      prompt: `Se quiere construir un triángulo ABC con a = ${a} cm, b = ${b} cm y A = ${A}° (ángulo opuesto a a). ¿Cuántos triángulos distintos cumplen estos datos?`,
    }
    const reason = obtuse
      ? kind === 'one'
        ? `Como A es obtuso, el lado opuesto debe ser el mayor del triángulo: a = ${a} > b = ${b}, así que hay exactamente una solución.`
        : `Como A es obtuso, el lado opuesto debe ser el mayor del triángulo, pero a = ${a} no supera a b = ${b}: no existe ningún triángulo.`
      : kind === 'none'
        ? `La altura es h = b·sen A = ${b}·sen ${A}° ≈ ${h} cm y a = ${a} < h: el lado a no alcanza a cerrar el triángulo, no existe ninguno.`
        : kind === 'two'
          ? `La altura es h = b·sen A ≈ ${h} cm y se cumple h < a < b (${h} < ${a} < ${b}): el lado a puede cerrar el triángulo de dos maneras, hay dos soluciones (B y su suplementario).`
          : `La altura es h = b·sen A ≈ ${h} cm y a = ${a} ≥ b = ${b}: el ángulo suplementario de B no cabe, así que hay una sola solución.`
    const texts = { none: 'Ninguno', one: 'Exactamente uno', two: 'Dos' } as const
    const wrongWhy = (t: 'none' | 'one' | 'two') =>
      t === 'none'
        ? 'Habría ninguno solo si a fuese menor que la altura h = b·sen A (o, con A obtuso, no mayor que b).'
        : t === 'one'
          ? 'Habría uno solo si a ≥ b (con A agudo), si a = h, o con A obtuso y a > b.'
          : 'Habría dos solo si A es agudo y h < a < b.'
    const wrongs: McOption[] = (['none', 'one', 'two'] as const)
      .filter((t) => t !== kind)
      .map((t) => ({ text: texts[t], why: `${wrongWhy(t)} Aquí: ${reason}` }))
    wrongs.push({
      text: 'Infinitos',
      why: 'Con tres datos SSA el triángulo queda determinado salvo la ambigüedad del ángulo suplementario: nunca hay infinitos.',
    })
    return mcq(r, base, { text: texts[kind], why: reason }, wrongs)
  }
  throw new Error('No se pudo generar ssaCount')
}

/* ───────────── Tipo de ángulo según los cuadrados de los lados ───────────── */
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
]

function angleType(r: Rng): Question {
  const want = r.pick(['agudo', 'recto', 'obtuso'] as const)
  for (let i = 0; i < 500; i++) {
    let s: number[]
    if (want === 'recto') {
      const t = r.pick(TRIPLES)
      const k = r.int(1, 4)
      s = t.map((v) => v * k)
    } else s = [r.int(4, 20), r.int(4, 20), r.int(4, 25)].sort((x, y) => x - y)
    const [x, y, z] = s
    if (!solveSSS(x, y, z)) continue
    const sq = x * x + y * y
    const kind = z * z > sq ? 'obtuso' : z * z === sq ? 'recto' : 'agudo'
    if (kind !== want) continue
    const why =
      kind === 'recto'
        ? `${z}² = ${z * z} y ${x}² + ${y}² = ${sq}: son iguales, la ley del coseno da cos = 0 y el ángulo mide 90°.`
        : kind === 'obtuso'
          ? `${z}² = ${z * z} es mayor que ${x}² + ${y}² = ${sq}: el término −2xy·cos queda positivo, cos es negativo y el ángulo es obtuso.`
          : `${z}² = ${z * z} es menor que ${x}² + ${y}² = ${sq}: cos es positivo y el ángulo opuesto al lado mayor es agudo.`
    const all = { agudo: 'Agudo (menor que 90°)', recto: 'Recto (90°)', obtuso: 'Obtuso (mayor que 90°)' } as const
    const wrongs = (['agudo', 'recto', 'obtuso'] as const)
      .filter((t) => t !== kind)
      .map((t) => ({ text: all[t], why: `No: comparando cuadrados, ${z}² = ${z * z} y ${x}² + ${y}² = ${sq}. ${why}` }))
    return mcq(
      r,
      {
        key: `tipo-${x}-${y}-${z}`,
        topic: 'coseno',
        skill: 'angulos',
        prompt: `Un triángulo tiene lados de ${x} cm, ${y} cm y ${z} cm. ¿Cómo es el ángulo opuesto al lado de ${z} cm (el mayor)?`,
      },
      { text: all[kind], why },
      wrongs,
    )
  }
  throw new Error('No se pudo generar angleType')
}

/* ───────────── Existencia de un triángulo ───────────── */
function existence(r: Rng): Question {
  const wantYes = r.next() < 0.5
  for (let i = 0; i < 500; i++) {
    const [x, y, z] = [r.int(2, 20), r.int(2, 20), r.int(2, 40)].sort((p, q) => p - q)
    const exists = x + y > z
    if (exists !== wantYes) continue
    const eq = x + y === z
    const why = exists
      ? `Se cumple la desigualdad triangular: ${x} + ${y} = ${x + y} > ${z}, y las otras dos sumas son aún mayores.`
      : eq
        ? `${x} + ${y} = ${z}: con igualdad los lados quedan alineados (triángulo degenerado), por lo que no hay triángulo.`
        : `El lado mayor, ${z}, supera la suma de los otros dos (${x} + ${y} = ${x + y}): los lados no alcanzan a cerrarse.`
    const yes = { text: 'Sí, forman un triángulo', why }
    const no = { text: 'No, el lado mayor es mayor o igual que la suma de los otros dos', why }
    const odd = {
      text: 'No, porque los tres lados deben ser distintos',
      why: 'No se exige que sean distintos: los triángulos isósceles y los equiláteros existen.',
    }
    const wrongOne = exists ? { ...no, why: `Incorrecta. ${why}` } : { ...yes, why: `Incorrecta. ${why}` }
    return mcq(
      r,
      {
        key: `exist-${x}-${y}-${z}`,
        topic: 'conceptos',
        skill: 'conceptos',
        prompt: `¿Pueden ser ${x} cm, ${y} cm y ${z} cm las longitudes de los lados de un triángulo?`,
      },
      exists ? yes : no,
      [wrongOne, odd],
    )
  }
  throw new Error('No se pudo generar existence')
}

/* ───────────── Pares lado–ángulo opuesto en la ley del seno ───────────── */
function pairs(r: Rng): Question {
  const names = r.pick(['PQR', 'XYZ', 'DEF', 'MNO', 'TUV', 'GHK'])
  const [A, B] = [names[0], names[1]]
  const [a, b] = [A.toLowerCase(), B.toLowerCase()]
  return mcq(
    r,
    {
      key: `pares-${names}`,
      topic: 'seno',
      skill: 'ley-seno-calculo',
      prompt: `En el triángulo ${names}, los lados se rotulan con la letra minúscula del vértice opuesto. ¿Cuál de estas expresiones es correcta según la ley del seno?`,
    },
    {
      text: `${a} / sen ${A} = ${b} / sen ${B}`,
      why: `Cada lado se divide entre el seno de su ángulo opuesto: ${a} frente a ${A} y ${b} frente a ${B}; los cocientes son iguales.`,
    },
    [
      { text: `${a} / sen ${B} = ${b} / sen ${A}`, why: `Cruza los pares: ${a} no es opuesto a ${B}. Cada lado debe ir con el seno de su propio ángulo opuesto.` },
      { text: `${a} / cos ${A} = ${b} / cos ${B}`, why: 'La ley del seno usa senos, no cosenos; con cosenos la igualdad no se cumple en general.' },
      { text: `${a} · sen ${A} = ${b} · sen ${B}`, why: 'Lo que permanece igual es el cociente lado / seno, no el producto.' },
    ],
  )
}

/* ───────────── Análisis de un procedimiento con (o sin) error ───────────── */
function findError(r: Rng): Question {
  const type = r.pick(['sign', 'root', 'law', 'none'] as const)
  const b = r.int(6, 20)
  const c = r.int(6, 20)
  const A = r.int(40, 130)
  const ok = b * b + c * c - 2 * b * c * cos(A)
  const bad = b * b + c * c + 2 * b * c * cos(A)
  const aOk = Math.sqrt(ok)
  const steps: Record<typeof type, string[]> = {
    sign: [
      'Paso 1: a² = b² + c² + 2·b·c·cos A',
      `Paso 2: a² = ${b}² + ${c}² + 2·${b}·${c}·cos ${A}° = ${n(bad)}`,
      `Paso 3: a = √${n(bad)} ≈ ${n(Math.sqrt(bad))}`,
    ],
    root: [
      'Paso 1: a² = b² + c² − 2·b·c·cos A',
      `Paso 2: a² = ${b}² + ${c}² − 2·${b}·${c}·cos ${A}° = ${n(ok)}`,
      `Paso 3: a = ${n(ok)}`,
    ],
    law: ['Paso 1: a / sen A = b / sen B', 'Paso 2: a = b · sen A / sen B', 'Paso 3: se sustituyen los valores y se calcula a'],
    none: [
      'Paso 1: a² = b² + c² − 2·b·c·cos A',
      `Paso 2: a² = ${b}² + ${c}² − 2·${b}·${c}·cos ${A}° = ${n(ok)}`,
      `Paso 3: a = √${n(ok)} ≈ ${n(aOk)}`,
    ],
  }
  const prompt = `En un triángulo ABC se conocen b = ${b} cm, c = ${c} cm y el ángulo A = ${A}° comprendido entre ellos. Un estudiante calculó el lado a así: ${steps[type].join(' · ')}. ¿Qué se puede decir de este procedimiento?`
  const why = {
    sign: `La ley del coseno es a² = b² + c² − 2bc·cos A: el término se resta. Con el signo cambiado se obtiene a² = ${n(bad)} en lugar del valor correcto ${n(ok)}.`,
    root: `Tras obtener a² = ${n(ok)} hay que extraer la raíz cuadrada: la fórmula entrega a², no a. El lado correcto es a = √${n(ok)} ≈ ${n(aOk)} cm.`,
    law: 'Con dos lados y el ángulo comprendido no hay un par lado–ángulo opuesto completo: el ángulo B es desconocido, así que la ley del seno no sirve. Corresponde la ley del coseno.',
    none: `El signo, la raíz cuadrada y la ley elegida son los adecuados: a ≈ ${n(aOk)} cm.`,
  }
  const notHere = {
    sign: 'En el procedimiento mostrado el signo del término 2bc·cos A ya es el correcto (se resta).',
    root: 'La raíz cuadrada sí se extrae en el último paso.',
    law: 'La ley del coseno es la adecuada: hay dos lados y el ángulo comprendido.',
    none: 'Sí hay un error en el procedimiento mostrado.',
  }
  const text = {
    sign: 'El signo del término 2bc·cos A es incorrecto: debe restarse, no sumarse',
    root: 'Falta extraer la raíz cuadrada: la fórmula da a², no a',
    law: 'La ley elegida no sirve: no hay un par lado–ángulo opuesto completo',
    none: 'El procedimiento es correcto',
  }
  const kinds = ['sign', 'root', 'law', 'none'] as const
  const opt = (k: (typeof kinds)[number]): McOption => ({
    text: text[k],
    why:
      k === type
        ? `Correcto. ${why[type]}`
        : type === 'law' && k !== 'none'
          ? 'Ese aspecto ni siquiera llega a evaluarse: el planteamiento falla desde la elección de la ley.'
          : `${notHere[k]} ${k === 'none' ? why[type] : ''}`.trim(),
  })
  return mcq(
    r,
    { key: `err-${type}-${b}-${c}-${A}`, topic: 'coseno', skill: 'procedimientos', prompt },
    opt(type),
    kinds.filter((k) => k !== type).map(opt),
  )
}

/* ───────────── Banco de conceptos ───────────── */
type Static = { slug: string; topic: Topic; skill: Skill; prompt: string; right: McOption; wrong: McOption[] }

export const CONCEPTS: Static[] = [
  {
    slug: 'opuesto', topic: 'conceptos', skill: 'conceptos',
    prompt: 'En un triángulo ABC, ¿cuál es el lado opuesto al ángulo B?',
    right: { text: 'El lado b, el que une A con C', why: 'El lado opuesto a un vértice es el que no lo contiene: para B es el segmento que une A con C, es decir, b.' },
    wrong: [
      { text: 'El lado a', why: 'a es el lado opuesto al ángulo A, no al B.' },
      { text: 'El lado c', why: 'c es el lado opuesto al ángulo C, no al B.' },
    ],
  },
  {
    slug: 'pitagoras', topic: 'coseno', skill: 'ley-coseno-calculo',
    prompt: '¿Qué le ocurre a la ley del coseno a² = b² + c² − 2bc·cos A cuando A = 90°?',
    right: { text: 'Se reduce al teorema de Pitágoras', why: 'cos 90° = 0, el último término desaparece y queda a² = b² + c².' },
    wrong: [
      { text: 'El lado a resulta cero', why: 'No: a² = b² + c² es positivo, así que a es la hipotenusa del triángulo rectángulo.' },
      { text: 'La fórmula deja de ser válida', why: 'La ley del coseno vale para cualquier triángulo, incluido el rectángulo.' },
    ],
  },
  {
    slug: 'coseno-negativo', topic: 'coseno', skill: 'angulos',
    prompt: 'Al despejar un ángulo con la ley del coseno se obtiene cos A = −0,35. ¿Qué indica ese resultado?',
    right: { text: 'Que A es un ángulo obtuso', why: 'En el intervalo de 0° a 180°, el coseno es negativo solo para ángulos mayores que 90°.' },
    wrong: [
      { text: 'Que A es un ángulo agudo', why: 'Los ángulos agudos tienen coseno positivo.' },
      { text: 'Que los datos son imposibles', why: 'El coseno puede valer cualquier número entre −1 y 1; solo un valor fuera de ese intervalo indicaría datos imposibles.' },
    ],
  },
  {
    slug: 'suplementario', topic: 'seno', skill: 'ssa',
    prompt: '¿Qué relación hay entre sen 40° y sen 140°?',
    right: { text: 'Son iguales', why: '140° = 180° − 40° y sen(180° − x) = sen x. Por eso en el caso SSA aparece un segundo ángulo posible.' },
    wrong: [
      { text: 'Son opuestos: uno es el negativo del otro', why: 'El seno de un ángulo entre 90° y 180° sigue siendo positivo.' },
      { text: 'sen 140° es el doble de sen 40°', why: 'No existe esa relación; los senos de ángulos suplementarios son iguales, no proporcionales.' },
    ],
  },
  {
    slug: 'lado-mayor', topic: 'conceptos', skill: 'conceptos',
    prompt: 'En un triángulo, el lado de mayor longitud se opone...',
    right: { text: 'Al ángulo de mayor medida', why: 'A mayor lado, mayor ángulo opuesto; es coherente con la ley del seno.' },
    wrong: [
      { text: 'Al ángulo de menor medida', why: 'Es al revés: el lado menor se opone al ángulo menor.' },
      { text: 'Siempre a un ángulo recto', why: 'Solo ocurre en los triángulos rectángulos; en general puede ser agudo u obtuso.' },
    ],
  },
  {
    slug: 'circunradio', topic: 'seno', skill: 'ley-seno-calculo',
    prompt: 'En a / sen A = b / sen B = c / sen C, ¿qué representa el valor común de esos cocientes?',
    right: { text: 'El diámetro de la circunferencia circunscrita (2R)', why: 'La ley del seno extendida establece que cada cociente es igual a 2R, el diámetro de la circunferencia que pasa por los tres vértices.' },
    wrong: [
      { text: 'El perímetro del triángulo', why: 'El perímetro es a + b + c; no coincide con esos cocientes.' },
      { text: 'El área del triángulo', why: 'El área tiene unidades de longitud al cuadrado, mientras que esos cocientes son longitudes.' },
    ],
  },
  {
    slug: 'ssa-obtuso', topic: 'seno', skill: 'ssa',
    prompt: 'Se conocen los lados a y b y el ángulo A, opuesto a a, y A es obtuso. ¿Cuándo existe el triángulo?',
    right: { text: 'Solo si a > b', why: 'El lado opuesto al ángulo obtuso debe ser el mayor del triángulo.' },
    wrong: [
      { text: 'Solo si a < b', why: 'Si a < b, el ángulo A sería menor que B y no podría ser obtuso: un triángulo no tiene dos ángulos de 90° o más.' },
      { text: 'Siempre existe', why: 'No: si a ≤ b no se puede cerrar el triángulo.' },
    ],
  },
  {
    slug: 'radianes', topic: 'conceptos', skill: 'conceptos',
    prompt: 'Una calculadora está en modo radianes y se calcula sen 30 pensando en grados. ¿Qué ocurre?',
    right: { text: 'El resultado es incorrecto (≈ −0,988), porque se interpreta 30 radianes', why: 'En modo radianes, sen 30 calcula el seno de 30 rad, que vale aproximadamente −0,988, y no 0,5.' },
    wrong: [
      { text: 'Da 0,5 igualmente', why: 'Solo en modo grados sen 30° = 0,5.' },
      { text: 'La calculadora marca un error de sintaxis', why: 'No hay error: simplemente calcula el seno de 30 radianes, lo que produce un valor equivocado para el problema.' },
    ],
  },
  {
    slug: 'despeje-cos', topic: 'coseno', skill: 'ley-coseno-calculo',
    prompt: '¿Cuál es el despeje correcto del ángulo A a partir de la ley del coseno?',
    right: { text: 'cos A = (b² + c² − a²) / (2bc)', why: 'Se parte de a² = b² + c² − 2bc·cos A y se pasa el término del coseno al otro lado: 2bc·cos A = b² + c² − a².' },
    wrong: [
      { text: 'cos A = (a² − b² − c²) / (2bc)', why: 'Tiene el signo invertido: cambiaría cos A por −cos A.' },
      { text: 'cos A = (a² + b² + c²) / (2bc)', why: 'El cuadrado del lado opuesto debe restarse, no sumarse.' },
    ],
  },
  {
    slug: 'altura', topic: 'seno', skill: 'ley-seno-calculo',
    prompt: 'En el triángulo ABC se traza la altura h desde C sobre el lado AB. ¿Cuál es h en función de b = AC y del ángulo A?',
    right: { text: 'h = b · sen A', why: 'En el triángulo rectángulo formado, h es el cateto opuesto al ángulo A y b es la hipotenusa: sen A = h / b.' },
    wrong: [
      { text: 'h = b · cos A', why: 'b · cos A es la proyección de AC sobre AB (el cateto adyacente), no la altura.' },
      { text: 'h = b / sen A', why: 'Esa expresión sería mayor que b, y la altura nunca supera al lado inclinado.' },
    ],
  },
  {
    slug: 'giro', topic: 'combinadas', skill: 'angulos',
    prompt: 'Un barco gira 40° para cambiar de rumbo. ¿Cuánto mide el ángulo interior del triángulo que forman sus tres posiciones, en el punto de giro?',
    right: { text: '140°', why: 'El ángulo girado y el ángulo interior son suplementarios: 180° − 40° = 140°.' },
    wrong: [
      { text: '40°', why: 'Es el ángulo girado, no el interior del triángulo.' },
      { text: '50°', why: 'Sería el complemento (90° − 40°), pero aquí corresponde el suplemento.' },
    ],
  },
  {
    slug: 'redondeo', topic: 'conceptos', skill: 'conceptos',
    prompt: 'En un cálculo de varios pasos, ¿cuándo conviene redondear?',
    right: { text: 'Solo en la respuesta final, conservando cifras extra en los pasos intermedios', why: 'Redondear al final evita acumular error en los pasos intermedios.' },
    wrong: [
      { text: 'En cada paso, a un decimal', why: 'Cada redondeo introduce un pequeño error que se acumula y puede alterar la respuesta final.' },
      { text: 'Nunca: hay que dar siempre todos los decimales de la calculadora', why: 'La respuesta final sí se redondea según lo que pida el problema.' },
    ],
  },
  {
    slug: 'suma-angulos', topic: 'conceptos', skill: 'conceptos',
    prompt: 'Dos ángulos de un triángulo miden 52° y 67°. ¿Cuánto mide el tercero?',
    right: { text: '61°', why: 'Los ángulos interiores suman 180°: 180° − 52° − 67° = 61°.' },
    wrong: [
      { text: '119°', why: '119° es la suma de los dos ángulos conocidos, no el tercero.' },
      { text: '41°', why: 'No cumple la suma: 52° + 67° + 41° = 160°, y debe ser 180°.' },
    ],
  },
  {
    slug: 'cuando-seno', topic: 'seno', skill: 'elegir-ley',
    prompt: 'La ley del seno puede aplicarse directamente cuando se conoce...',
    right: { text: 'Un lado y su ángulo opuesto, más otro dato', why: 'Ese par completo lado–ángulo opuesto fija la razón común a / sen A, con la que se calcula lo demás.' },
    wrong: [
      { text: 'Dos lados y el ángulo comprendido entre ellos', why: 'Ese es el caso SAS, que se resuelve con la ley del coseno.' },
      { text: 'Solamente los tres ángulos', why: 'Sin ningún lado no se conoce la escala del triángulo.' },
    ],
  },
]

function concept(r: Rng, used: Set<string>): Question | null {
  const pool = CONCEPTS.filter((c) => !used.has(`st-${c.slug}`))
  if (!pool.length) return null
  const c = r.pick(pool)
  return mcq(r, { key: `st-${c.slug}`, topic: c.topic, skill: c.skill, prompt: c.prompt }, c.right, c.wrong)
}

/* ───────────── Actividades numéricas (reutilizan el generador de Ejercicios) ───────────── */
function numeric(r: Rng, category: 'seno' | 'coseno' | 'combinadas'): Question {
  const problem = generateProblem(category, r)
  const skill: Skill =
    category === 'seno' ? 'ley-seno-calculo' : category === 'coseno' ? 'ley-coseno-calculo' : 'combinadas-calculo'
  return { type: 'num', key: `num-${problem.statement}`, topic: category, skill, problem }
}

/* ───────────── Sesión de 10 actividades ───────────── */
const seen: string[] = []

/** Construye EXACTAMENTE 10 actividades mezcladas y en orden aleatorio, sin repetir ninguna dentro de la sesión. */
export function buildSession(r: Rng): Question[] {
  const used = new Set<string>()
  const take = (gen: () => Question | null): Question => {
    for (let i = 0; i < 200; i++) {
      const q = gen()
      if (!q || used.has(q.key) || (seen.includes(q.key) && i < 150)) continue
      used.add(q.key)
      return q
    }
    // Último recurso: aceptar una repetición reciente (pero nunca dentro de la sesión).
    for (let i = 0; i < 500; i++) {
      const q = gen()
      if (q && !used.has(q.key)) {
        used.add(q.key)
        return q
      }
    }
    throw new Error('No se pudo completar la sesión')
  }
  const mixed = r.next() < 0.5 ? angleType : existence
  const qs: Question[] = [
    take(() => numeric(r, 'seno')),
    take(() => numeric(r, 'coseno')),
    take(() => numeric(r, 'combinadas')),
    take(() => chooseLaw(r)),
    take(() => ssaCount(r)),
    take(() => findError(r)),
    take(() => pairs(r)),
    take(() => mixed(r)),
    take(() => concept(r, used)),
    take(() => concept(r, used)),
  ]
  for (const q of qs) {
    seen.push(q.key)
    if (seen.length > 120) seen.shift()
  }
  return shuffle(r, qs)
}
