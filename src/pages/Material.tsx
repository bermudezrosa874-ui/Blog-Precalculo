import { useState } from 'react'
import { Page } from '../layout/Page'
import { Math as Tex } from '../components/Math'
import { GeometryLab } from '../resources/GeometryLab'
import { downloadGuidePdf } from '../resources/guidePdf'
import { guideBlocks, guideIntro } from '../content/formulaGuide'

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h2 id={id} className="section-title text-[1.6rem] sm:text-[1.9rem]">
        {children}
      </h2>
      <span className="gold-rule mt-3" />
    </div>
  )
}

function PdfButton() {
  const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle')
  const go = async () => {
    setState('busy')
    try {
      await downloadGuidePdf()
      setState('idle')
    } catch {
      setState('error')
    }
  }
  return (
    <div>
      <button
        type="button"
        onClick={go}
        disabled={state === 'busy'}
        className="rounded-full bg-navy px-7 py-2.5 font-display font-semibold text-ivory shadow-md transition hover:bg-navy-deep disabled:opacity-60"
      >
        {state === 'busy' ? 'Generando PDF…' : 'Descargar guía en PDF'}
      </button>
      {state === 'error' && <p className="mt-2 text-sm text-red-800">No se pudo generar el PDF. Inténtalo de nuevo.</p>}
    </div>
  )
}

export function Material() {
  return (
    <Page title="Material complementario" max="max-w-5xl">
      <div className="space-y-14">
        <section aria-labelledby="guia">
          <Heading id="guia">Guía de fórmulas</Heading>
          <p className="mb-6">{guideIntro}</p>
          <div className="space-y-6">
            {guideBlocks.map((b) => (
              <article key={b.title} className="card-gold p-6 sm:p-7">
                <h3 className="m-0 font-display text-[1.3rem] font-bold text-navy">{b.title}</h3>
                {b.kind === 'formula' && (
                  <>
                    <div className="my-3 space-y-1 overflow-x-auto rounded-xl bg-ivory px-4 py-3 text-[1.15rem]">
                      {b.lines.map((l) => (
                        <div key={l.plain}>
                          <Tex tex={l.tex} display />
                        </div>
                      ))}
                    </div>
                    <ul className="m-0 space-y-1.5 pl-5">
                      {b.notes.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </>
                )}
                {b.kind === 'list' && (
                  <ul className="m-0 mt-3 space-y-1.5 pl-5">
                    {b.items.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                )}
                {b.kind === 'table' && (
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[1.02rem]">
                      <thead>
                        <tr>
                          {b.head.map((h) => (
                            <th key={h} className="border-b-2 border-gold/60 px-3 py-2 font-display text-navy">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {b.rows.map((r, ri) => (
                          <tr key={ri}>
                            {r.map((c, i) => (
                              <td key={i} className="border-b border-gold/30 px-3 py-2 align-top">
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>
            ))}
          </div>
          <div className="mt-6">
            <PdfButton />
          </div>
        </section>

        <section aria-labelledby="diagramas">
          <Heading id="diagramas">Diagramas geométricos interactivos</Heading>
          <p className="mb-6">
            Elige un caso, cambia los lados y los ángulos y observa cómo se recalculan el triángulo y la fórmula. En el caso SSA verás cuándo hay cero, una o dos soluciones.
          </p>
          <GeometryLab />
        </section>

        <section aria-labelledby="lecturas">
          <Heading id="lecturas">Lecturas académicas</Heading>
          <div className="card-gold p-6 sm:p-7">
            <p className="m-0 italic text-slate-blue">
              Selección en elaboración. Se incluirán únicamente lecturas realmente consultadas y verificadas (autor, título, institución y enlace), junto con una breve descripción de su utilidad.
            </p>
          </div>
        </section>
      </div>
    </Page>
  )
}
