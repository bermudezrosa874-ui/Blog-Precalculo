/**
 * Resolución de triángulos con ley del seno y ley del coseno.
 * Convención: A, B, C son ángulos (en GRADOS) y a, b, c los lados opuestos.
 * Los valores se guardan sin redondear; el redondeo es solo para mostrar.
 */
export type Triangle = { a: number; b: number; c: number; A: number; B: number; C: number }

const EPS = 1e-9
export const toRad = (d: number) => (d * Math.PI) / 180
export const toDeg = (r: number) => (r * 180) / Math.PI
const clamp1 = (x: number) => Math.max(-1, Math.min(1, x))

/** Triángulo válido: lados positivos, desigualdad triangular estricta y ángulos que suman 180°. */
export function isValidTriangle(t: Triangle, tol = 1e-6): boolean {
  const { a, b, c, A, B, C } = t
  if (![a, b, c, A, B, C].every((x) => Number.isFinite(x) && x > 0)) return false
  if (a + b <= c + EPS || a + c <= b + EPS || b + c <= a + EPS) return false
  if (Math.abs(A + B + C - 180) > tol) return false
  // Coherencia: la ley del seno debe cumplirse entre los tres pares.
  const k = a / Math.sin(toRad(A))
  return Math.abs(b / Math.sin(toRad(B)) - k) < tol * k && Math.abs(c / Math.sin(toRad(C)) - k) < tol * k
}

/** SSS: tres lados → ley del coseno para cada ángulo. */
export function solveSSS(a: number, b: number, c: number): Triangle | null {
  if (!(a > 0 && b > 0 && c > 0)) return null
  if (a + b <= c || a + c <= b || b + c <= a) return null
  const A = toDeg(Math.acos(clamp1((b * b + c * c - a * a) / (2 * b * c))))
  const B = toDeg(Math.acos(clamp1((a * a + c * c - b * b) / (2 * a * c))))
  return { a, b, c, A, B, C: 180 - A - B }
}

/** SAS: dos lados b, c y el ángulo A comprendido entre ellos → ley del coseno para a. */
export function solveSAS(b: number, c: number, Adeg: number): Triangle | null {
  if (!(b > 0 && c > 0 && Adeg > 0 && Adeg < 180)) return null
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(toRad(Adeg)))
  return solveSSS(a, b, c)
}

/** ASA / AAS: dos ángulos A y B y el lado c (entre ellos) o el lado a (opuesto a A) → ley del seno. */
export function solveAngleAngleSide(
  Adeg: number,
  Bdeg: number,
  side: { name: 'a' | 'b' | 'c'; value: number },
): Triangle | null {
  if (!(Adeg > 0 && Bdeg > 0 && Adeg + Bdeg < 180 && side.value > 0)) return null
  const C = 180 - Adeg - Bdeg
  const angle = { a: Adeg, b: Bdeg, c: C }
  const k = side.value / Math.sin(toRad(angle[side.name]))
  return {
    a: k * Math.sin(toRad(Adeg)),
    b: k * Math.sin(toRad(Bdeg)),
    c: k * Math.sin(toRad(C)),
    A: Adeg,
    B: Bdeg,
    C,
  }
}

export type SSAResult =
  | { kind: 'none'; h: number }
  | { kind: 'one'; h: number; solutions: [Triangle] }
  | { kind: 'two'; h: number; solutions: [Triangle, Triangle] }

/**
 * SSA: se conocen los lados a y b y el ángulo A (opuesto a a). Se busca B con la ley del seno.
 * h = b·sen A es la altura desde C. Casos (A agudo): a < h ninguna; a = h una (B = 90°);
 * h < a < b dos; a ≥ b una. Si A ≥ 90°: a > b una; en otro caso ninguna.
 */
export function solveSSA(a: number, b: number, Adeg: number): SSAResult {
  const h = b * Math.sin(toRad(Adeg))
  if (!(a > 0 && b > 0 && Adeg > 0 && Adeg < 180)) return { kind: 'none', h }
  const sinB = (b * Math.sin(toRad(Adeg))) / a
  if (sinB > 1 + EPS) return { kind: 'none', h }
  const B1 = toDeg(Math.asin(clamp1(sinB)))
  const candidates = Math.abs(sinB - 1) < EPS ? [90] : [B1, 180 - B1]
  const solutions: Triangle[] = []
  for (const B of candidates) {
    const C = 180 - Adeg - B
    if (C <= 1e-9) continue // el ángulo suplementario no siempre es posible
    const c = (a * Math.sin(toRad(C))) / Math.sin(toRad(Adeg))
    solutions.push({ a, b, c, A: Adeg, B, C })
  }
  if (solutions.length === 0) return { kind: 'none', h }
  if (solutions.length === 1) return { kind: 'one', h, solutions: [solutions[0]] }
  return { kind: 'two', h, solutions: [solutions[0], solutions[1]] }
}

/** Radio de la circunferencia circunscrita: a / sen A = 2R. */
export const circumradius = (t: Triangle) => t.a / (2 * Math.sin(toRad(t.A)))

/** Coordenadas de los vértices (y hacia abajo, para SVG): B en el origen, C sobre el eje x. */
export function vertices(t: Triangle) {
  const B = { x: 0, y: 0 }
  const C = { x: t.a, y: 0 }
  const A = { x: t.c * Math.cos(toRad(t.B)), y: -t.c * Math.sin(toRad(t.B)) }
  return { A, B, C }
}

/** Formato para mostrar: coma decimal española. */
export const fmt = (x: number, d = 2) => x.toFixed(d).replace('.', ',')
