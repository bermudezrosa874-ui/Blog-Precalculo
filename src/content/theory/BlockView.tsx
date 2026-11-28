import { Math as Tex } from '../../components/Math'
import { RichText } from '../../components/RichText'
import { TriangleSVG } from '../../components/TriangleSVG'
import type { Block, Figure } from './types'

const Fig = ({ f }: { f: Figure }) => (
  <TriangleSVG tris={f.tris} layout={f.layout} altitude={f.altitude} circle={f.circle} label={f.label} />
)

const FormulaBox = ({ tex }: { tex: string[] }) => (
  <div className="space-y-1 overflow-x-auto rounded-xl bg-ivory px-4 py-3 text-[1.2rem]">
    {tex.map((t) => (
      <div key={t}>
        <Tex tex={t} display />
      </div>
    ))}
  </div>
)

const Num = ({ i }: { i: number }) => (
  <span aria-hidden className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory text-sm font-bold text-navy">
    {i + 1}
  </span>
)

export function BlockView({ b }: { b: Block }) {
  switch (b.k) {
    case 'p':
      return (
        <p className="m-0 text-[1.15rem] leading-[1.8]">
          <RichText text={b.text} />
        </p>
      )
    case 'h':
      return (
        <h2 className="mb-0 mt-4 font-display text-[1.45rem] font-bold text-navy">
          <RichText text={b.text} />
        </h2>
      )
    case 'formula':
      return (
        <div>
          <FormulaBox tex={b.tex} />
          {b.caption && (
            <p className="mb-0 mt-1 text-center text-sm text-slate-blue">
              <RichText text={b.caption} />
            </p>
          )}
        </div>
      )
    case 'def':
      return (
        <section className="card-gold p-5 sm:p-6">
          <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-gold">{b.title}</p>
          <p className="mb-0 mt-2 text-[1.15rem] leading-[1.75]">
            <RichText text={b.text} />
          </p>
          {b.tex && (
            <div className="mt-3">
              <FormulaBox tex={b.tex} />
            </div>
          )}
        </section>
      )
    case 'list':
      return (
        <ul className="m-0 space-y-2 pl-6 text-[1.15rem] leading-[1.7]">
          {b.items.map((it) => (
            <li key={it}>
              <RichText text={it} />
            </li>
          ))}
        </ul>
      )
    case 'diagram':
      return (
        <figure className="m-0 mx-auto w-full max-w-lg">
          <Fig f={b.figure} />
          <figcaption className="mt-1 text-center text-sm text-slate-blue">
            <RichText text={b.caption} />
          </figcaption>
        </figure>
      )
    case 'proof':
      return (
        <section className="rounded-2xl border border-gold/60 bg-white p-5 sm:p-6">
          <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-gold">Demostración</p>
          <h3 className="mb-3 mt-1 font-display text-[1.25rem] font-bold text-navy">
            <RichText text={b.title} />
          </h3>
          <ol className="m-0 list-none space-y-3 p-0">
            {b.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <Num i={i} />
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-[1.1rem] leading-[1.7]">
                    <RichText text={s.text} />
                  </p>
                  {s.tex && (
                    <div className="mt-2">
                      <FormulaBox tex={s.tex} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="mb-0 mt-3 text-right text-navy" aria-hidden>
            ∎
          </p>
        </section>
      )
    case 'example':
      return (
        <section className="card-gold p-5 sm:p-7">
          <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-gold">Ejemplo</p>
          <h3 className="mb-2 mt-1 font-display text-[1.25rem] font-bold text-navy">
            <RichText text={b.title} />
          </h3>
          <p className="m-0 text-[1.12rem] leading-[1.7]">
            <RichText text={b.statement} />
          </p>
          {b.figure && (
            <figure className="m-0 mx-auto mt-3 max-w-md">
              <Fig f={b.figure} />
            </figure>
          )}
          <ol className="m-0 mt-4 list-none space-y-3 p-0">
            {b.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <Num i={i} />
                <div className="min-w-0 flex-1">
                  <h4 className="m-0 font-display text-[1.05rem] font-semibold text-navy">{s.title}</h4>
                  {s.text && (
                    <p className="mb-0 mt-1 text-[1.08rem] leading-[1.65]">
                      <RichText text={s.text} />
                    </p>
                  )}
                  {s.tex && (
                    <div className="mt-2">
                      <FormulaBox tex={s.tex} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )
    case 'error':
      return (
        <section className="rounded-2xl border border-gold/60 border-l-[5px] border-l-gold bg-white p-5 sm:p-6">
          <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-gold">Error frecuente</p>
          <h3 className="mb-3 mt-1 font-display text-[1.2rem] font-bold text-navy">
            <RichText text={b.title} />
          </h3>
          <dl className="m-0 space-y-2 text-[1.08rem] leading-[1.65]">
            <div>
              <dt className="inline font-semibold text-navy">Planteamiento erróneo: </dt>
              <dd className="m-0 inline">
                <RichText text={b.wrong} />
              </dd>
            </div>
            <div>
              <dt className="inline font-semibold text-navy">Por qué falla: </dt>
              <dd className="m-0 inline">
                <RichText text={b.why} />
              </dd>
            </div>
            <div>
              <dt className="inline font-semibold text-navy">Forma correcta: </dt>
              <dd className="m-0 inline">
                <RichText text={b.right} />
              </dd>
            </div>
          </dl>
        </section>
      )
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[1.05rem]">
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} className="border-b-2 border-gold/60 px-3 py-2 font-display text-navy">
                    <RichText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, i) => (
                    <td key={i} className="border-b border-gold/30 px-3 py-2 align-top">
                      <RichText text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'closing':
      return (
        <p className="m-0 border-l-[3px] border-gold pl-5 font-display text-[1.2rem] italic leading-snug text-navy">
          <RichText text={b.text} />
        </p>
      )
  }
}
