import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { trailForPath } from '../content/navTree'

/**
 * Estado de la interfaz de navegación. El estado de EXPANSIÓN del menú es independiente
 * de la vista activa: expandir/contraer un encabezado nunca cambia el panel derecho.
 */
type NavUIState = {
  expanded: ReadonlySet<string>
  toggle: (id: string) => void
  expand: (ids: string[]) => void
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}

const Ctx = createContext<NavUIState | null>(null)

export function NavUIProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set())
  const [drawerOpen, setDrawerOpen] = useState(false)

  const toggle = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const expand = useCallback((ids: string[]) => {
    setExpanded((prev) => new Set([...prev, ...ids]))
  }, [])

  // Al llegar a una ruta (enlace directo, recarga, historial) se abren sus ancestros en el menú.
  useEffect(() => {
    const trail = trailForPath(pathname)
    if (trail.length > 1) expand(trail.slice(0, -1).map((n) => n.id))
  }, [pathname, expand])

  const value = useMemo(
    () => ({ expanded, toggle, expand, drawerOpen, setDrawerOpen }),
    [expanded, toggle, expand, drawerOpen],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useNavUI() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useNavUI debe usarse dentro de NavUIProvider')
  return v
}
