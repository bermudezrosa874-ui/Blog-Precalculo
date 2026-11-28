import { Link } from 'react-router-dom'
import { reflect, type Result } from './reflection'

export function Results({ results, quote, onRestart }: { results: Result[]; quote: string; onRestart: () => void }) {
  const r = reflect(results)
  return (
    <div className="space-y-8">
      <section className="card-gold p-7 text-center sm:p-9" aria-labelledby="puntaje">
        <p className="m-0 text-sm uppercase tracking-[0.14em] text-gold">Resultado final</p>
        <h2 id="puntaje" className="mb-0 mt-2 font-display text-[2.6rem] font-bold text-navy">
          {r.correct} de {r.total}
        </h2>
        <p className="mb-0 mt-1 text-slate-blue">respuestas correctas</p>
      </section>

      <section className="card-gold p-6 sm:p-8" aria-labelledby="reflexion">
        <h2 id="reflexion" className="section-title text-[1.5rem]">
          Reflexión sobre tu desempeño
        </h2>
        <span className="gold-rule mt-3" />

        <h3 className="mb-1 mt-6 font-display text-[1.2rem] font-semibold text-navy">Tus fortalezas</h3>
        {r.strengths.length > 0 ? (
          <ul className="m-0 space-y-1 pl-5">
            {r.strengths.map((s) => (
              <li key={s}>Respondiste correctamente todas las actividades sobre {s}.</li>
            ))}
          </ul>
        ) : (
          <p className="m-0">
            En esta sesión todavía no hubo un tema completamente dominado, y eso es un buen punto de partida: ya sabes dónde enfocarte.
          </p>
        )}

        <h3 className="mb-1 mt-6 font-display text-[1.2rem] font-semibold text-navy">Aspectos por fortalecer</h3>
        {r.weaknesses.length > 0 ? (
          <ul className="m-0 space-y-1 pl-5">
            {r.weaknesses.map((w) => (
              <li key={w.label}>
                {w.label.charAt(0).toUpperCase() + w.label.slice(1)}: {w.errors}{' '}
                {w.errors === 1 ? 'respuesta incorrecta' : 'respuestas incorrectas'} de {w.total}.
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0">No hubo respuestas incorrectas en esta sesión. No se identificaron aspectos por fortalecer.</p>
        )}

        <h3 className="mb-1 mt-6 font-display text-[1.2rem] font-semibold text-navy">Recomendación</h3>
        <p className="m-0">
          {r.recommendation.text}{' '}
          <Link to={r.recommendation.to} className="font-semibold text-navy underline decoration-gold underline-offset-4">
            {r.recommendation.toLabel}
          </Link>
          .
        </p>
      </section>

      <figure className="m-0 rounded-2xl border border-gold/70 bg-navy p-8 text-center text-ivory shadow-[inset_0_0_0_5px_#14243d,inset_0_0_0_6px_rgba(198,166,106,0.45)] sm:p-10">
        <span className="gold-rule mx-auto mb-5" />
        <blockquote className="m-0 font-display text-[1.35rem] italic leading-snug sm:text-[1.55rem]">{quote}</blockquote>
        <span className="gold-rule mx-auto mt-5" />
      </figure>

      <div className="text-center">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-full bg-navy px-8 py-3 font-display text-[1.05rem] font-semibold text-ivory shadow-md transition hover:bg-navy-deep"
        >
          Volver a evaluar mis conocimientos
        </button>
      </div>
    </div>
  )
}
