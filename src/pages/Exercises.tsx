import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Page } from '../layout/Page'
import { Math as Tex } from '../components/Math'
import { SolvedExample } from '../exercises/SolvedExample'
import { TryYourself } from '../exercises/TryYourself'
import { makeProblem, type Category } from '../exercises/problems'
import { Stub } from './Stub'

const CATS: Record<string, { cat: Category; title: string; tex: string[]; text: string; examples: [string, number][] }> = {
  'ley-del-seno': {
    cat: 'seno',
    title: 'Ley del Seno',
    tex: [String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}=\dfrac{c}{\operatorname{sen}C}`],
    text: 'Relaciona cada lado con el seno de su ángulo opuesto. Se usa cuando se conoce un par completo lado–ángulo opuesto: casos ASA, AAS y SSA.',
    examples: [['s2', 1], ['s5', 1]],
  },
  'ley-del-coseno': {
    cat: 'coseno',
    title: 'Ley del Coseno',
    tex: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`],
    text: 'Relaciona un lado con los otros dos y el ángulo comprendido entre ellos. Se usa en los casos SAS (dos lados y el ángulo entre ellos) y SSS (tres lados).',
    examples: [['c1', 1], ['c4', 1]],
  },
  'aplicaciones-combinadas': {
    cat: 'combinadas',
    title: 'Aplicaciones combinadas',
    tex: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`, String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}`],
    text: 'Problemas que no se resuelven con una sola ley: primero se elige la ley que permite avanzar y luego se usa la otra para completar el triángulo.',
    examples: [['m1', 1], ['m3', 1]],
  },
}

export function Exercises() {
  const { category = '' } = useParams()
  const info = CATS[category]
  const examples = useMemo(() => (info ? info.examples.map(([id, seed]) => makeProblem(id, seed)) : []), [info])
  if (!info) return <Stub />

  return (
    <Page title={info.title} max="max-w-5xl">
      <div className="space-y-12" key={category}>
        <section className="card-gold p-6 sm:p-7" aria-label={`Resumen de ${info.title}`}>
          <div className="space-y-1 overflow-x-auto rounded-xl bg-ivory px-4 py-3 text-[1.2rem]">
            {info.tex.map((t) => (
              <div key={t}>
                <Tex tex={t} display />
              </div>
            ))}
          </div>
          <p className="mb-0 mt-4 text-[1.12rem]">{info.text}</p>
        </section>

        <section aria-labelledby="ejemplos">
          <div className="mb-5">
            <h2 id="ejemplos" className="section-title text-[1.6rem] sm:text-[1.9rem]">
              Aprende con ejemplos resueltos
            </h2>
            <span className="gold-rule mt-3" />
          </div>
          <div className="space-y-6">
            {examples.map((p, i) => (
              <SolvedExample key={p.id} problem={p} index={i + 1} />
            ))}
          </div>
        </section>

        <section aria-labelledby="intentalo">
          <div className="mb-5">
            <h2 id="intentalo" className="section-title text-[1.6rem] sm:text-[1.9rem]">
              Inténtalo tú
            </h2>
            <span className="gold-rule mt-3" />
          </div>
          <TryYourself category={info.cat} />
        </section>
      </div>
    </Page>
  )
}
