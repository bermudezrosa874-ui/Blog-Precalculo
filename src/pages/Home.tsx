import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { FIRST_LESSON_PATH } from '../content/navTree'
import { useNavUI } from '../layout/NavUI'
import { IdentityHeader } from '../layout/IdentityHeader'

const T = siteConfig.title

const welcome = [
  'Detrás de cada ángulo existe una relación por comprender, una pregunta por responder y una nueva oportunidad para aprender.',
  'Te damos la bienvenida a un espacio creado para descubrir la trigonometría desde una perspectiva diferente, donde cada concepto nos invita a explorar, reflexionar y comprender las matemáticas más allá de sus fórmulas.',
  'A lo largo de este recorrido, descubriremos juntos la ley del seno y la ley del coseno mediante explicaciones claras, representaciones visuales, ejemplos prácticos y desafíos interactivos que nos permitirán desarrollar el razonamiento matemático y encontrar soluciones a situaciones de nuestro entorno.',
  'Porque aprender matemáticas no consiste únicamente en resolver operaciones, sino también en cuestionar, interpretar y descubrir todo aquello que somos capaces de comprender.',
]

const about = [
  `${T} es un blog educativo e interactivo dedicado al estudio y la comprensión de la ley del seno y la ley del coseno, dos herramientas fundamentales para establecer relaciones entre los lados y los ángulos de un triángulo.`,
  'Nuestro propósito es facilitar el aprendizaje de estos conceptos mediante contenidos teóricos organizados, demostraciones visuales, ejemplos desarrollados paso a paso y problemas relacionados con situaciones reales.',
  'Además, ofrecemos espacios de práctica y evaluación interactiva que permiten a los estudiantes comprobar sus conocimientos, identificar dificultades y comprender los procedimientos necesarios para resolver cada ejercicio.',
  'Este proyecto busca fortalecer el pensamiento lógico, el razonamiento matemático y la autonomía en el aprendizaje, promoviendo una experiencia en la que la curiosidad y la participación sean parte esencial de la construcción del conocimiento.',
]

const generalObjective =
  'Fortalecer la comprensión, el razonamiento matemático y la capacidad de resolver problemas mediante el estudio de la ley del seno y la ley del coseno, integrando recursos educativos digitales, representaciones geométricas y actividades interactivas que favorezcan un aprendizaje significativo, autónomo y relacionado con situaciones del mundo real.'

const specific = [
  {
    title: 'Comprender e interpretar los fundamentos trigonométricos.',
    text: 'Facilitar la comprensión de los principios, las propiedades y las aplicaciones de la ley del seno y la ley del coseno mediante explicaciones conceptuales, demostraciones matemáticas y representaciones visuales que permitan reconocer las relaciones existentes entre los lados y los ángulos de un triángulo.',
  },
  {
    title: 'Desarrollar habilidades para analizar y resolver situaciones problemáticas.',
    text: 'Promover la aplicación del conocimiento trigonométrico en la interpretación y resolución de problemas matemáticos y situaciones contextualizadas, fortaleciendo la capacidad de identificar datos, seleccionar procedimientos adecuados, justificar resultados y relacionar la teoría con situaciones de la vida cotidiana.',
  },
  {
    title: 'Fomentar el aprendizaje autónomo, crítico e interactivo.',
    text: 'Estimular la participación activa y la construcción del conocimiento mediante ejercicios prácticos, recursos multimedia y evaluaciones con retroalimentación explicativa, que permitan reconocer fortalezas, superar dificultades y desarrollar mayor seguridad en el razonamiento y la resolución de problemas matemáticos.',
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
        <section aria-labelledby="bienvenida">
          <Heading id="bienvenida">¡Bienvenidos a {T}!</Heading>
          <div className="space-y-4 text-[1.18rem] leading-[1.7]">
            <p className="font-display text-[1.3rem] italic leading-snug text-navy">{welcome[0]}</p>
            {welcome.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="acerca" className="card-gold p-6 sm:p-9">
          <Heading id="acerca">Acerca de nuestro blog</Heading>
          <div className="space-y-4 text-[1.15rem] leading-[1.7]">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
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
                <div>
                  <h3 className="m-0 font-display text-[1.2rem] font-semibold leading-snug text-navy">
                    <span className="sr-only">Objetivo específico {i + 1}. </span>
                    {o.title}
                  </h3>
                  <p className="mt-2 text-[1.12rem] leading-[1.65]">{o.text}</p>
                </div>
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
