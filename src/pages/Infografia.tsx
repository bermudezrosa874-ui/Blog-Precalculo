import { useState } from 'react'
import { Page } from '../layout/Page'
import { siteConfig } from '../config/siteConfig'

export function Infografia() {
  const url = siteConfig.infographicUrl
  const [blocked, setBlocked] = useState(false)

  if (!url) {
    return (
      <Page title="Infografía interactiva">
        <div className="card-gold p-7 sm:p-9">
          <p className="m-0 font-display text-[1.4rem] font-bold text-navy">Infografía interactiva pendiente de enlace</p>
          <p className="mt-3">
            La infografía es una página web interactiva publicada en Vercel. Aún no se ha configurado su dirección, por eso todavía no se muestra aquí.
          </p>
          <p className="mt-3 text-slate-blue">
            Para integrarla, define <code className="rounded bg-ivory px-1.5">infographicUrl</code> en <code className="rounded bg-ivory px-1.5">src/config/siteConfig.ts</code>. No hace falta tocar ningún componente.
          </p>
        </div>
      </Page>
    )
  }

  return (
    <Page title="Infografía interactiva" max="max-w-6xl">
      <div className="mb-5 flex justify-end">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-navy px-6 py-2.5 font-display font-semibold text-ivory hover:bg-navy-deep"
        >
          Abrir infografía en pantalla completa
        </a>
      </div>
      {blocked ? (
        <div className="card-gold p-7">
          <p className="m-0">
            Este sitio no permite mostrarse dentro de otra página. Puedes verlo completo con el botón «Abrir infografía en pantalla completa».
          </p>
        </div>
      ) : (
        <iframe
          title="Infografía interactiva"
          src={url}
          onError={() => setBlocked(true)}
          className="h-[75vh] w-full rounded-xl border border-gold/60 bg-white"
          allowFullScreen
        />
      )}
    </Page>
  )
}
