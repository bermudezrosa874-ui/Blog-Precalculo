import { Page } from '../layout/Page'
import { references } from '../content/references'
import { RichText } from '../components/RichText'

const intro =
  'El conocimiento matemático es el resultado de siglos de investigación, reflexión y descubrimientos. Reconocer las fuentes que fundamentan nuestro aprendizaje también significa valorar las ideas que han contribuido a nuestra comprensión de las matemáticas.'

export function References() {
  const sorted = [...references].sort((a, b) => a.apa.localeCompare(b.apa, 'es'))
  return (
    <Page title="Referencias bibliográficas" intro={<p>{intro}</p>}>
      <section aria-labelledby="fuentes" className="card-gold p-7 sm:p-9">
        <h2 id="fuentes" className="m-0 font-display text-[1.5rem] font-bold text-navy">
          Fuentes académicas consultadas
        </h2>
        <span className="gold-rule mt-3" />
        {sorted.length > 0 ? (
          <ul className="m-0 mt-6 list-none space-y-4 p-0">
            {sorted.map((r) => (
              // Sangría francesa real: primera línea al margen, el resto sangrado.
              <li key={r.apa} className="pl-8 text-[1.1rem] leading-[1.6] -indent-8">
                <RichText text={r.apa} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 italic text-slate-blue">
            Bibliografía en elaboración. Se compilará en formato APA 7 únicamente con las fuentes efectivamente consultadas y verificadas durante el desarrollo de los contenidos.
          </p>
        )}
      </section>
    </Page>
  )
}
