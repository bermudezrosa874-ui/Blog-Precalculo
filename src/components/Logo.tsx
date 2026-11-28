import { useId } from 'react'

/**
 * Logotipo: libro abierto + triángulo con ángulo θ, ejes y arcos de circunferencia,
 * enmarcado por una corona de laurel. Dibujado en SVG para que escale y cambie de tono.
 * `currentColor` controla el trazo principal; el dorado es fijo.
 */
const GOLD = '#C6A66A'

function Laurel({ side }: { side: 'l' | 'r' }) {
  // Hojas a lo largo de un arco; el lado derecho es el espejo del izquierdo.
  const R = 90
  const pt = (deg: number) => [100 + R * Math.cos((deg * Math.PI) / 180), 112 - R * Math.sin((deg * Math.PI) / 180)]
  const leaves = Array.from({ length: 10 }, (_, i) => {
    const deg = 222 - i * 9 // 222° → 141°
    const [cx, cy] = pt(deg)
    return { cx, cy, rot: -deg + (i % 2 === 0 ? -35 : 35), i }
  })
  const [x0, y0] = pt(225)
  const [x1, y1] = pt(135)
  return (
    <g transform={side === 'r' ? 'translate(200 0) scale(-1 1)' : undefined} fill={GOLD}>
      <path d={`M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`} fill="none" stroke={GOLD} strokeWidth="1.5" />
      {leaves.map((l) => (
        <ellipse key={l.i} cx={l.cx} cy={l.cy} rx="3.6" ry="9" transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} />
      ))}
    </g>
  )
}

export function Logo({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 200 190" className={className} role="img" aria-label="Logotipo: libro abierto con triángulo">
      <defs>
        <clipPath id={`${id}-top`}>
          <rect x="0" y="0" width="200" height="150" />
        </clipPath>
      </defs>
      <Laurel side="l" />
      <Laurel side="r" />

      {/* Ejes y circunferencias de guía */}
      <g clipPath={`url(#${id}-top)`} fill="none" stroke={GOLD} strokeWidth="1.1">
        <circle cx="100" cy="118" r="82" strokeDasharray="4 3" opacity="0.9" />
        <circle cx="100" cy="118" r="62" strokeDasharray="4 3" opacity="0.9" />
        <path d="M100 6V150" />
        <path d="m96 12 4-8 4 8" />
        <path d="M22 112H182" opacity="0.8" />
        <path d="m176 108 8 4-8 4" />
      </g>

      {/* Triángulo rectángulo con ángulo θ */}
      <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round">
        <path d="M60 128 150 22 150 128Z" fill="rgba(246,244,239,0.04)" />
      </g>
      <path d="M84 128a24 24 0 0 0-8.500-18.500" fill="none" stroke={GOLD} strokeWidth="2" transform="translate(0 0)" />
      <text x="124" y="102" textAnchor="middle" fontFamily="Playfair Display, serif" fontStyle="italic" fontSize="26" fill="currentColor">
        θ
      </text>

      {/* Libro abierto */}
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M16 138Q58 118 100 140 142 118 184 138L196 170Q146 152 100 176 54 152 4 170Z" fill="rgba(246,244,239,0.06)" />
        <path d="M100 140V176" />
      </g>
      <g fill="none" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round">
        <path d="M18 150Q58 132 96 152" />
        <path d="M24 158Q60 142 96 160" />
        <path d="M182 150Q142 132 104 152" />
        <path d="M176 158Q140 142 104 160" />
      </g>
    </svg>
  )
}
