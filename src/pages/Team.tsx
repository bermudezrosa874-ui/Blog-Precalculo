import { useId, useRef, useState } from 'react'
import { NavIcon } from '../components/Icons'
import { siteConfig } from '../config/siteConfig'

type Author = (typeof siteConfig.authors)[number]

function Card({ a }: { a: Author }) {
  const [open, setOpen] = useState(false)
  const bioId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  return (
    <article className="card-gold flex h-full flex-col items-center p-7 text-center">
      {a.photo ? (
        <>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            aria-label={`Ver la fotografía completa de ${a.name}`}
            title="Toca para ver la foto completa"
            className="cursor-zoom-in rounded-full p-0 transition hover:opacity-90"
          >
            <img src={a.photo} alt={`Fotografía de ${a.name}`} className="h-28 w-28 rounded-full border-2 border-gold object-cover" />
          </button>
          <dialog
            ref={dialogRef}
            onClick={(e) => {
              if (e.target === dialogRef.current) dialogRef.current?.close()
            }}
            aria-label={`Fotografía de ${a.name}`}
            className="m-auto max-h-[92vh] max-w-[92vw] overflow-visible rounded-xl border-2 border-gold bg-ivory p-2 shadow-2xl backdrop:bg-navy/80"
          >
            <img
              src={a.photoFull ?? a.photo}
              alt={`Fotografía completa de ${a.name}`}
              className="block max-h-[84vh] max-w-full rounded-lg object-contain"
            />
            <p className="m-0 mt-2 font-display text-[1.05rem] font-semibold text-navy">{a.name}</p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar fotografía"
              className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold bg-navy text-xl leading-none text-gold-soft shadow-md"
            >
              ×
            </button>
          </dialog>
        </>
      ) : (
        <span
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold-soft"
        >
          <NavIcon name="users" className="h-12 w-12" />
        </span>
      )}
      <h3 className="mb-0 mt-5 font-display text-[1.35rem] font-bold leading-snug text-navy">{a.name}</h3>
      <p className="m-0 mt-1 text-sm uppercase tracking-[0.14em] text-gold">Autor del blog</p>
      <span className="gold-rule mx-auto mt-3" />
      <blockquote className="m-0 mt-4 font-display text-[1.05rem] italic leading-snug text-navy">«{a.quote}»</blockquote>

      {open && (
        <p id={bioId} className="mb-0 mt-4 border-t border-gold/40 pt-4 text-[1.08rem] leading-[1.6]">
          {a.bio}
        </p>
      )}

      <div className="mt-auto pt-5">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? bioId : undefined}
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-gold bg-ivory px-6 py-2 font-display font-semibold text-navy transition hover:bg-gold-soft"
        >
          {open ? 'Ocultar presentación' : 'Leer presentación'}
        </button>
      </div>
    </article>
  )
}

export function Team() {
  return (
    <section aria-labelledby="equipo">
      <div className="mb-5">
        <h2 id="equipo" className="section-title text-[1.7rem] sm:text-[2rem]">
          Conoce a nuestro equipo
        </h2>
        <span className="gold-rule mt-3" />
      </div>
      {/* 2 × 2 en pantallas amplias; una columna en celulares. Las tarjetas de una fila miden lo mismo. */}
      <div className="grid gap-6 sm:grid-cols-2">
        {siteConfig.authors.map((a) => (
          <Card key={a.name} a={a} />
        ))}
      </div>
    </section>
  )
}
