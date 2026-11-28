import { Page } from '../layout/Page'
import { NavIcon } from '../components/Icons'
import { siteConfig } from '../config/siteConfig'

const intro = [
  'Somos cinco estudiantes unidos por el interés de aprender, compartir conocimientos y descubrir nuevas formas de comprender las matemáticas.',
  'A través de este proyecto, buscamos hacer de la trigonometría una experiencia educativa más cercana, dinámica y significativa, donde la curiosidad, el trabajo colaborativo y el pensamiento crítico nos permitan transformar cada desafío en una oportunidad de aprendizaje.',
]

type Author = (typeof siteConfig.authors)[number]

function Card({ a }: { a: Author }) {
  return (
    <article className="card-gold flex h-full flex-col items-center p-7 text-center">
      {a.photo ? (
        <img src={a.photo} alt={`Fotografía de ${a.name}`} className="h-28 w-28 rounded-full border-2 border-gold object-cover" />
      ) : (
        <span
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold-soft"
        >
          <NavIcon name="users" className="h-12 w-12" />
        </span>
      )}
      <h2 className="mb-0 mt-5 font-display text-[1.35rem] font-bold text-navy">{a.name}</h2>
      <p className="m-0 mt-1 text-sm uppercase tracking-[0.14em] text-gold">Autor del blog</p>
      <span className="gold-rule mx-auto mt-3" />
      <p className={`mt-4 text-[1.08rem] leading-[1.6] ${a.bio ? '' : 'italic text-slate-blue'}`}>
        {a.bio ?? 'Presentación personal pendiente de incorporar.'}
      </p>
      <blockquote
        className={`m-0 mt-4 border-t border-gold/40 pt-4 font-display text-[1.05rem] italic leading-snug ${
          a.quote ? 'text-navy' : 'text-slate-blue'
        }`}
      >
        {a.quote ? `«${a.quote}»` : 'Frase reflexiva pendiente de incorporar.'}
      </blockquote>
    </article>
  )
}

export function Authors() {
  return (
    <Page
      title="Conoce a nuestro equipo"
      max="max-w-5xl"
      intro={
        <div className="space-y-4">
          {intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      }
    >
      {/* 2 + 2 + 1: la quinta tarjeta queda centrada. */}
      <div className="flex flex-wrap justify-center gap-6">
        {siteConfig.authors.map((a) => (
          <div key={a.name} className="w-full sm:w-[calc(50%-0.75rem)]">
            <Card a={a} />
          </div>
        ))}
      </div>
    </Page>
  )
}
