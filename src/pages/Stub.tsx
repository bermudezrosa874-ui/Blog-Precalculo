import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { trailForPath } from '../content/navTree'
import { Breadcrumb } from '../layout/Breadcrumb'
import { IdentityHeader } from '../layout/IdentityHeader'

/**
 * Vista provisional de TODAS las rutas que no son Inicio. Muestra únicamente la vista
 * seleccionada (aislamiento) y declara con honestidad que su contenido aún no se ha desarrollado.
 */
export function Stub() {
  const { pathname } = useLocation()
  const node = trailForPath(pathname).at(-1)

  useEffect(() => {
    document.title = `${node ? node.label : 'Página no encontrada'} · ${siteConfig.title}`
  }, [node])

  if (!node) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <h1 className="section-title text-3xl">Página no encontrada</h1>
        <p className="mt-4">La dirección solicitada no corresponde a ninguna sección del blog.</p>
        <Link to="/inicio" className="mt-5 inline-block rounded-full bg-navy px-6 py-2.5 text-ivory hover:bg-navy-deep">
          Ir a Inicio
        </Link>
      </div>
    )
  }

  return (
    <>
      <IdentityHeader />
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
        <Breadcrumb />
        <h1 className="section-title text-[2rem] sm:text-[2.4rem]">{node.label}</h1>
        <span className="gold-rule mt-3" />
        <div className="card-gold mt-8 p-7">
          <p className="m-0 font-display text-lg font-semibold text-navy">Contenido en desarrollo</p>
          <p className="mt-2 text-slate-blue">
            Esta vista ya existe en el menú y en la URL, pero su contenido se desarrollará en las siguientes fases, una vez aprobada la pantalla de Inicio.
          </p>
        </div>
      </div>
    </>
  )
}
