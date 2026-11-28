import { useState } from 'react'
import { Page } from '../layout/Page'
import { siteConfig } from '../config/siteConfig'

export function Videoteca() {
  const { src, poster } = siteConfig.video
  const { title, description } = siteConfig.videoInfo
  const [playing, setPlaying] = useState(false)

  return (
    <Page title="Videoteca educativa">
      <div className="card-gold overflow-hidden p-4 sm:p-5">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-navy">
          {src && playing ? (
            <video className="h-full w-full" src={src} poster={poster ?? undefined} controls autoPlay preload="metadata">
              Tu navegador no admite la reproducción de video.
            </video>
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center gap-5 p-6 text-center text-ivory"
              style={poster ? { background: `center / cover url(${poster})` } : undefined}
            >
              {!src && (
                <>
                  <p className="m-0 font-display text-[1.6rem] font-bold sm:text-[2rem]">Próximamente: nuestro video educativo</p>
                  <span className="gold-rule mx-auto" />
                  <p className="m-0 max-w-md text-[1.05rem] text-ivory/85">
                    El video aún está pendiente de incorporar. Cuando esté disponible podrás reproducirlo aquí mismo.
                  </p>
                </>
              )}
              <button
                type="button"
                disabled={!src}
                onClick={() => setPlaying(true)}
                aria-describedby={src ? undefined : 'video-estado'}
                className="rounded-full bg-gold-soft px-8 py-3 font-display text-[1.05rem] font-semibold text-navy shadow-md transition enabled:hover:bg-gold disabled:cursor-not-allowed disabled:opacity-50"
              >
                Reproducir video
              </button>
              {!src && (
                <span id="video-estado" className="text-sm text-ivory/70">
                  Botón deshabilitado: todavía no hay un video configurado.
                </span>
              )}
            </div>
          )}
        </div>
        {src && (
          <div className="px-2 pb-2 pt-5">
            <h2 className="m-0 font-display text-[1.4rem] font-bold text-navy">{title}</h2>
            {description && <p className="mt-2">{description}</p>}
          </div>
        )}
      </div>
    </Page>
  )
}
