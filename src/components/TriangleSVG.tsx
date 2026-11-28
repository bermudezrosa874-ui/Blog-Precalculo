import { toRad, type Triangle } from '../math/geometry'

type Pt = { x: number; y: number }
const NAVY = '#14243D'
const GOLD = '#C6A66A'

/**
 * Posiciones de los vértices (y hacia abajo).
 * 'fromB': B en el origen y C sobre el eje x. 'fromA': A en el origen y C sobre el eje x (caso SSA:
 * las dos soluciones comparten A, C y el rayo del ángulo A).
 */
function place(t: Triangle, layout: 'fromB' | 'fromA'): { A: Pt; B: Pt; C: Pt } {
  if (layout === 'fromA') {
    return {
      A: { x: 0, y: 0 },
      C: { x: t.b, y: 0 },
      B: { x: t.c * Math.cos(toRad(t.A)), y: -t.c * Math.sin(toRad(t.A)) },
    }
  }
  return {
    B: { x: 0, y: 0 },
    C: { x: t.a, y: 0 },
    A: { x: t.c * Math.cos(toRad(t.B)), y: -t.c * Math.sin(toRad(t.B)) },
  }
}

function circumcenter(A: Pt, B: Pt, C: Pt): { c: Pt; r: number } {
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y))
  const a2 = A.x * A.x + A.y * A.y
  const b2 = B.x * B.x + B.y * B.y
  const c2 = C.x * C.x + C.y * C.y
  const ux = (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d
  const uy = (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d
  return { c: { x: ux, y: uy }, r: Math.hypot(A.x - ux, A.y - uy) }
}

const W = 460
const H = 300
const PAD = 52

/**
 * Dibuja uno o dos triángulos reales a partir de sus datos (nunca figuras decorativas).
 * `altitude`: traza la altura desde C sobre la recta AB. `circle`: traza la circunferencia circunscrita.
 */
export function TriangleSVG({
  tris,
  layout = 'fromB',
  label,
  altitude = false,
  circle = false,
}: {
  tris: Triangle[]
  layout?: 'fromB' | 'fromA'
  label: string
  altitude?: boolean
  circle?: boolean
}) {
  const placed = tris.map((t) => place(t, layout))
  const first = placed[0]

  // Elementos auxiliares (en coordenadas lógicas, antes de escalar).
  let foot: { p: Pt; t: number } | null = null
  if (altitude) {
    const { A, B, C } = first
    const dx = B.x - A.x
    const dy = B.y - A.y
    const t = ((C.x - A.x) * dx + (C.y - A.y) * dy) / (dx * dx + dy * dy)
    foot = { p: { x: A.x + t * dx, y: A.y + t * dy }, t }
  }
  const circ = circle ? circumcenter(first.A, first.B, first.C) : null

  const pts: Pt[] = placed.flatMap((p) => [p.A, p.B, p.C])
  if (foot) pts.push(foot.p)
  if (circ) {
    pts.push({ x: circ.c.x - circ.r, y: circ.c.y - circ.r }, { x: circ.c.x + circ.r, y: circ.c.y + circ.r })
  }
  const minX = Math.min(...pts.map((p) => p.x))
  const maxX = Math.max(...pts.map((p) => p.x))
  const minY = Math.min(...pts.map((p) => p.y))
  const maxY = Math.max(...pts.map((p) => p.y))
  const s = Math.min((W - 2 * PAD) / Math.max(maxX - minX, 1e-6), (H - 2 * PAD) / Math.max(maxY - minY, 1e-6))
  const ox = (W - s * (maxX - minX)) / 2 - s * minX
  const oy = (H - s * (maxY - minY)) / 2 - s * minY
  const m = (p: Pt): Pt => ({ x: ox + s * p.x, y: oy + s * p.y })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="h-auto w-full">
      {circ && (
        <g>
          <circle cx={m(circ.c).x} cy={m(circ.c).y} r={circ.r * s} fill="none" stroke={GOLD} strokeWidth="1.8" />
          <circle cx={m(circ.c).x} cy={m(circ.c).y} r="3" fill={GOLD} />
        </g>
      )}
      {placed.map((p, i) => {
        const A = m(p.A)
        const B = m(p.B)
        const C = m(p.C)
        const g = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 }
        const out = (q: Pt, d: number): Pt => {
          const dx = q.x - g.x
          const dy = q.y - g.y
          const n = Math.hypot(dx, dy) || 1
          return { x: q.x + (dx / n) * d, y: q.y + (dy / n) * d }
        }
        const mid = (u: Pt, v: Pt): Pt => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2 })
        const second = i === 1
        return (
          <g key={i}>
            <polygon
              points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
              fill={second ? 'rgba(198,166,106,0.12)' : 'rgba(252,238,196,0.6)'}
              stroke={second ? GOLD : NAVY}
              strokeWidth={second ? 2.2 : 2.6}
              strokeDasharray={second ? '7 5' : undefined}
              strokeLinejoin="round"
            />
            {!second && (
              <g fill={NAVY} fontFamily="Playfair Display, serif" fontStyle="italic" fontSize="22" textAnchor="middle" dominantBaseline="middle">
                {([['A', A], ['B', B], ['C', C]] as [string, Pt][]).map(([n, q]) => {
                  const o = out(q, 20)
                  return (
                    <text key={n} x={o.x} y={o.y}>
                      {n}
                    </text>
                  )
                })}
                {([['a', B, C], ['b', A, C], ['c', A, B]] as [string, Pt, Pt][]).map(([n, u, v]) => {
                  const o = out(mid(u, v), 16)
                  return (
                    <text key={n} x={o.x} y={o.y} fontSize="20">
                      {n}
                    </text>
                  )
                })}
              </g>
            )}
            {second && (
              <text
                x={out(B, 20).x}
                y={out(B, 20).y}
                fill={GOLD}
                fontFamily="Playfair Display, serif"
                fontStyle="italic"
                fontSize="22"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                B′
              </text>
            )}
          </g>
        )
      })}
      {foot &&
        (() => {
          const A = m(first.A)
          const B = m(first.B)
          const C = m(first.C)
          const F = m(foot.p)
          const ext = foot.t < 0 ? A : foot.t > 1 ? B : null
          const u = { x: (B.x - A.x) / Math.hypot(B.x - A.x, B.y - A.y), y: (B.y - A.y) / Math.hypot(B.x - A.x, B.y - A.y) }
          const v = { x: (C.x - F.x) / (Math.hypot(C.x - F.x, C.y - F.y) || 1), y: (C.y - F.y) / (Math.hypot(C.x - F.x, C.y - F.y) || 1) }
          const su = foot.t < 0 ? -1 : 1
          const k = 11
          const q1 = { x: F.x + su * u.x * k, y: F.y + su * u.y * k }
          const q3 = { x: F.x + v.x * k, y: F.y + v.y * k }
          const q2 = { x: q1.x + v.x * k, y: q1.y + v.y * k }
          const mid = { x: (C.x + F.x) / 2, y: (C.y + F.y) / 2 }
          return (
            <g>
              {ext && <line x1={ext.x} y1={ext.y} x2={F.x} y2={F.y} stroke={NAVY} strokeWidth="1.6" strokeDasharray="2 5" />}
              <line x1={C.x} y1={C.y} x2={F.x} y2={F.y} stroke={GOLD} strokeWidth="2.2" strokeDasharray="6 4" />
              <polyline points={`${q1.x},${q1.y} ${q2.x},${q2.y} ${q3.x},${q3.y}`} fill="none" stroke={NAVY} strokeWidth="1.5" />
              <text x={mid.x + 14} y={mid.y} fill={NAVY} fontFamily="Playfair Display, serif" fontStyle="italic" fontSize="20" dominantBaseline="middle">
                h
              </text>
            </g>
          )
        })()}
    </svg>
  )
}
