import { useLocation } from 'react-router-dom'
import { trailForPath } from '../content/navTree'

/** Migas de pan discretas (sin indicadores de avance). */
export function Breadcrumb() {
  const { pathname } = useLocation()
  const trail = trailForPath(pathname)
  if (trail.length < 2) return null
  return (
    <nav aria-label="Ruta de navegación" className="mb-5 text-sm text-slate-blue">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((n, i) => (
          <li key={n.id} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="text-gold">›</span>}
            <span aria-current={i === trail.length - 1 ? 'page' : undefined} className={i === trail.length - 1 ? 'text-navy' : ''}>
              {n.label}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  )
}
