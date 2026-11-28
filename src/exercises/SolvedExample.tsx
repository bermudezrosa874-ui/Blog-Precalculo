import { useState } from 'react'
import { TriangleSVG } from '../components/TriangleSVG'
import { SolutionView } from './SolutionView'
import type { Problem } from './problems'

export function SolvedExample({ problem, index }: { problem: Problem; index: number }) {
  const [open, setOpen] = useState(false)
  const panel = `solucion-${problem.id}`
  return (
    <article className="card-gold p-6 sm:p-7">
      <p className="m-0 text-sm uppercase tracking-[0.14em] text-gold">
        Ejemplo {index} · nivel {problem.level}
      </p>
      <p className="mb-0 mt-2 text-[1.15rem] leading-[1.65]">{problem.statement}</p>
      <div className="mx-auto mt-4 max-w-md">
        <TriangleSVG tris={problem.figure.tris} layout={problem.figure.layout} label="Figura del problema: triángulo ABC" />
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => setOpen((v) => !v)}
        className="mt-3 rounded-full bg-navy px-6 py-2.5 font-display font-semibold text-ivory shadow-md transition hover:bg-navy-deep"
      >
        {open ? 'Ocultar solución' : 'Ver solución completa'}
      </button>
      {open && (
        <div id={panel} className="mt-6 border-t border-gold/40 pt-6">
          <SolutionView steps={problem.solution} />
        </div>
      )}
    </article>
  )
}
