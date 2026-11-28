import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { FIRST_LESSON_PATH } from '../content/navTree'
import { useNavUI } from '../layout/NavUI'
import { IdentityHeader } from '../layout/IdentityHeader'
import { Team } from './Team'

const T = siteConfig.title

const welcome =
  'Detrás de cada ángulo existe una relación por descubrir. Te damos la bienvenida a un espacio donde aprenderemos la ley del seno y la ley del coseno mediante explicaciones claras, ejemplos prácticos y actividades interactivas. Porque comprender las matemáticas significa aprender a interpretar y transformar nuestro entorno.'

const about = `${T} es un espacio educativo dedicado al aprendizaje de la ley del seno y la ley del coseno. Integra teoría, representaciones geométricas, problemas resueltos, recursos digitales y evaluaciones para fortalecer el razonamiento matemático y su aplicación en situaciones reales.`

const generalObjective =
  'Fortalecer la comprensión y aplicación de la ley del seno y la ley del coseno mediante recursos digitales y actividades interactivas que favorezcan el razonamiento matemático y la resolución de problemas.'

const specific = [
  {
    title: 'Comprender:',
    text: 'identificar e interpretar los fundamentos, fórmulas y aplicaciones de ambas leyes trigonométricas.',
  },
  {
    title: 'Aplicar:',
    text: 'resolver problemas matemáticos y situaciones reales mediante procedimientos adecuados y justificados.',
  },
  {
    title: 'Fortalecer:',
    text: 'promover el aprendizaje autónomo a través de recursos interactivos, ejercicios y evaluaciones con retroalimentación.',
  },
]

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h2 id={id} className="section-title text-[1.7rem] sm:text-[2rem]">
        {children}
      </h2>
      <span className="gold-rule mt-3" />
    </div>
  )
}

export function Home() {
  const navigate = useNavigate()
  const { expand, setDrawerOpen } = useNavUI()

  useEffect(() => {
    document.title = `Inicio · ${siteConfig.title}`
  }, [])

  const explore = () => {
    // Abre «Contenido teórico» → Unidad 1 en el menú y muestra la primera lección.
    expand(['teoria', 'teoria-unidad-1'])
    navigate(FIRST_LESSON_PATH)
    if (window.matchMedia('(max-width: 1023px)').matches) setDrawerOpen(true)
  }

  return (
    <>
      <IdentityHeader />

      <div className="mx-auto max-w-[56rem] space-y-14 px-5 py-14 sm:px-8 sm:py-16">
        <Team />

        <section aria-labelledby="bienvenida">
          <Heading id="bienvenida">¡Bienvenidos a {T}!</Heading>
          <p className="m-0 text-[1.18rem] leading-[1.7]">{welcome}</p>
        </section>

        <section aria-labelledby="acerca" className="card-gold p-6 sm:p-9">
          <Heading id="acerca">Acerca de nuestro blog</Heading>
          <p className="m-0 text-[1.15rem] leading-[1.7]">{about}</p>
        </section>

        <section aria-labelledby="objetivo-general">
          <Heading id="objetivo-general">Objetivo general</Heading>
          <p className="border-l-[3px] border-gold pl-5 text-[1.18rem] leading-[1.7]">{generalObjective}</p>
        </section>

        <section aria-labelledby="objetivos-especificos">
          <Heading id="objetivos-especificos">Objetivos específicos</Heading>
          <ol className="grid gap-5">
            {specific.map((o, i) => (
              <li key={o.title} className="card-gold flex gap-5 p-6 sm:p-7">
                <span
                  aria-hidden
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory font-display text-xl font-bold text-navy"
                >
                  {i + 1}
                </span>
                <p className="m-0 text-[1.15rem] leading-[1.65]">
                  <span className="sr-only">Objetivo específico {i + 1}. </span>
                  <strong className="font-display font-semibold text-navy">{o.title}</strong> {o.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="explora"
          className="rounded-2xl border border-gold/70 bg-navy p-8 text-center text-ivory shadow-[inset_0_0_0_5px_#14243d,inset_0_0_0_6px_rgba(198,166,106,0.45)] sm:p-12"
        >
          <h2 id="explora" className="m-0 font-display text-[1.9rem] font-bold sm:text-[2.2rem]">
            Explora nuestro blog
          </h2>
          <span className="gold-rule mx-auto mt-3" />
          <p className="mx-auto mt-5 max-w-xl text-[1.15rem] text-ivory/90">
            Recorre los fundamentos, las demostraciones y las aplicaciones de la ley del seno y la ley del coseno, a tu ritmo y desde el menú lateral.
          </p>
          <button
            type="button"
            onClick={explore}
            className="mt-7 rounded-full bg-gold-soft px-8 py-3 font-display text-[1.05rem] font-semibold text-navy shadow-md transition hover:bg-gold hover:shadow-lg focus-visible:outline-offset-4"
          >
            Explorar el blog
          </button>
        </section>
      </div>
    </>
  )
}
