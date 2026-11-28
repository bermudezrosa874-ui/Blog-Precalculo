/** Columna jónica dorada (ornamento inferior del menú lateral). */
export function IonicColumn({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} fill="none" stroke="#C6A66A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {/* capitel */}
      <path d="M14 14h92" />
      <path d="M20 14c-12 0-14 14-4 18 8 3 13-5 7-9" />
      <path d="M100 14c12 0 14 14 4 18-8 3-13-5-7-9" />
      <path d="M24 32c20 7 52 7 72 0" />
      <path d="M26 20h68" />
      <path d="M30 36h60" />
      <path d="M34 40h52" />
      {/* fuste acanalado */}
      <path d="M38 40v60M46 42v58M54 43v57M62 43v57M70 43v57M78 42v58M86 40v60" strokeWidth="1.6" />
    </svg>
  )
}
