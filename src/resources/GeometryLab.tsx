import { useMemo, useState } from 'react'
import { Math as Tex } from '../components/Math'
import { TriangleSVG } from '../components/TriangleSVG'
import {
  circumradius,
  fmt,
  isValidTriangle,
  solveAngleAngleSide,
  solveSAS,
  solveSSA,
  solveSSS,
  toRad,
  type Triangle,
} from '../math/geometry'

type Param = { key: string; label: string; min: number; max: number; step: number; unit: string; def: number }
type ModeId = 'SAS' | 'SSS' | 'ASA' | 'AAS' | 'SSA'

const L = (key: string, def: number): Param => ({ key, label: key, min: 1, max: 20, step: 0.5, unit: 'cm', def })
const G = (key: string, def: number, min = 10, max = 170): Param => ({ key, label: key, min, max, step: 1, unit: '°', def })

const MODES: Record<ModeId, { title: string; law: string; params: Param[] }> = {
  SAS: { title: 'SAS', law: 'Ley del coseno', params: [L('b', 8), L('c', 12), G('A', 60)] },
  SSS: { title: 'SSS', law: 'Ley del coseno', params: [L('a', 6), L('b', 7), L('c', 8)] },
  ASA: { title: 'ASA', law: 'Ley del seno', params: [G('A', 40, 10, 140), G('B', 60, 10, 140), L('c', 10)] },
  AAS: { title: 'AAS', law: 'Ley del seno', params: [G('A', 30, 10, 140), G('B', 45, 10, 140), L('a', 7)] },
  SSA: { title: 'SSA', law: 'Ley del seno (caso ambiguo)', params: [L('a', 7), L('b', 10), G('A', 30, 10, 150)] },
}

const tx = (n: number, d = 2) => fmt(n, d).replace(',', '{,}')

type Outcome = { tris: Triangle[]; formula: string; message?: string }

function compute(mode: ModeId, v: Record<string, number>): Outcome {
  if (mode === 'SAS') {
    const t = solveSAS(v.b, v.c, v.A)
    if (!t) return { tris: [], formula: '', message: 'Con estos datos no existe un triángulo.' }
    return {
      tris: [t],
      formula: String.raw`a^{2}=${tx(v.b, 1)}^{2}+${tx(v.c, 1)}^{2}-2\cdot ${tx(v.b, 1)}\cdot ${tx(v.c, 1)}\cdot\cos ${v.A}^{\circ}\;\Rightarrow\; a\approx ${tx(t.a)}`,
    }
  }
  if (mode === 'SSS') {
    const t = solveSSS(v.a, v.b, v.c)
    if (!t) return { tris: [], formula: '', message: 'Estos tres lados no forman un triángulo: cada lado debe ser menor que la suma de los otros dos.' }
    return {
      tris: [t],
      formula: String.raw`\cos A=\dfrac{b^{2}+c^{2}-a^{2}}{2bc}=\dfrac{${tx(v.b, 1)}^{2}+${tx(v.c, 1)}^{2}-${tx(v.a, 1)}^{2}}{2\cdot ${tx(v.b, 1)}\cdot ${tx(v.c, 1)}}\;\Rightarrow\; A\approx ${tx(t.A)}^{\circ}`,
    }
  }
  if (mode === 'ASA' || mode === 'AAS') {
    const side = mode === 'ASA' ? ({ name: 'c', value: v.c } as const) : ({ name: 'a', value: v.a } as const)
    const t = solveAngleAngleSide(v.A, v.B, side)
    if (!t) return { tris: [], formula: '', message: 'Los dos ángulos deben sumar menos de 180°.' }
    const known =
      mode === 'ASA'
        ? String.raw`\dfrac{a}{\operatorname{sen}${v.A}^{\circ}}=\dfrac{${tx(v.c, 1)}}{\operatorname{sen}${tx(t.C, 1)}^{\circ}}`
        : String.raw`\dfrac{b}{\operatorname{sen}${v.B}^{\circ}}=\dfrac{${tx(v.a, 1)}}{\operatorname{sen}${v.A}^{\circ}}`
    const res = mode === 'ASA' ? String.raw`a\approx ${tx(t.a)}` : String.raw`b\approx ${tx(t.b)}`
    return {
      tris: [t],
      formula: String.raw`C=180^{\circ}-${v.A}^{\circ}-${v.B}^{\circ}=${tx(t.C, 1)}^{\circ};\quad ${known}\;\Rightarrow\; ${res}`,
    }
  }
  const r = solveSSA(v.a, v.b, v.A)
  const base = String.raw`\operatorname{sen}B=\dfrac{b\operatorname{sen}A}{a}=\dfrac{${tx(v.b, 1)}\cdot\operatorname{sen}${v.A}^{\circ}}{${tx(v.a, 1)}}`
  if (r.kind === 'none') {
    const why =
      v.A < 90 && v.a < r.h
        ? `Como a = ${fmt(v.a, 1)} es menor que la altura h = b·sen A = ${fmt(r.h)}, el lado a no alcanza a cerrar el triángulo.`
        : 'Con el ángulo A obtuso, el lado a debe ser mayor que b para cerrar el triángulo.'
    return { tris: [], formula: base, message: `No existe ningún triángulo. ${why}` }
  }
  if (r.kind === 'one') {
    return { tris: r.solutions, formula: String.raw`${base}\;\Rightarrow\; B\approx ${tx(r.solutions[0].B)}^{\circ}` }
  }
  return {
    tris: r.solutions,
    formula: String.raw`${base}\;\Rightarrow\; B\approx ${tx(r.solutions[0].B)}^{\circ}\ \text{o}\ B'=180^{\circ}-B\approx ${tx(r.solutions[1].B)}^{\circ}`,
  }
}

const row = (t: Triangle) => [
  ['a', `${fmt(t.a)} cm`],
  ['b', `${fmt(t.b)} cm`],
  ['c', `${fmt(t.c)} cm`],
  ['A', `${fmt(t.A, 1)}°`],
  ['B', `${fmt(t.B, 1)}°`],
  ['C', `${fmt(t.C, 1)}°`],
]

export function GeometryLab() {
  const [mode, setMode] = useState<ModeId>('SAS')
  const [values, setValues] = useState<Record<ModeId, Record<string, number>>>(() =>
    Object.fromEntries(
      (Object.keys(MODES) as ModeId[]).map((m) => [m, Object.fromEntries(MODES[m].params.map((p) => [p.key, p.def]))]),
    ) as Record<ModeId, Record<string, number>>,
  )
  const v = values[mode]
  const out = useMemo(() => compute(mode, v), [mode, v])
  const set = (key: string, val: number) => setValues((s) => ({ ...s, [mode]: { ...s[mode], [key]: val } }))

  return (
    <div className="card-gold p-5 sm:p-7">
      <div role="tablist" aria-label="Caso a explorar" className="flex flex-wrap gap-2">
        {(Object.keys(MODES) as ModeId[]).map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={m === mode}
            onClick={() => setMode(m)}
            className={`rounded-full border px-5 py-1.5 font-display text-[1rem] font-semibold transition ${
              m === mode ? 'border-navy bg-navy text-ivory' : 'border-gold/70 bg-white text-navy hover:bg-ivory'
            }`}
          >
            {MODES[m].title}
          </button>
        ))}
      </div>
      <p className="mb-0 mt-3 text-slate-blue">
        <strong className="text-navy">{MODES[mode].law}.</strong> Mueve los controles: solo se muestran triángulos que existen.
      </p>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,17rem)_1fr]">
        <div className="space-y-4">
          {MODES[mode].params.map((p) => (
            <label key={p.key} className="block">
              <span className="flex justify-between text-[1.05rem]">
                <span className="font-display italic text-navy">{p.key}</span>
                <output className="tabular-nums">
                  {fmt(v[p.key], p.step < 1 ? 1 : 0)} {p.unit}
                </output>
              </span>
              <input
                type="range"
                min={p.min}
                max={p.max}
                step={p.step}
                value={v[p.key]}
                onChange={(e) => set(p.key, Number(e.target.value))}
                className="w-full accent-[#14243D]"
              />
            </label>
          ))}
        </div>

        <div>
          {out.tris.length > 0 ? (
            <TriangleSVG
              tris={out.tris}
              layout={mode === 'SSA' ? 'fromA' : 'fromB'}
              label={`Triángulo ${MODES[mode].title} calculado con los datos elegidos`}
            />
          ) : (
            <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-gold/70 bg-ivory p-5 text-center text-slate-blue">
              {out.message}
            </div>
          )}
        </div>
      </div>

      {out.formula && (
        <div className="mt-4 overflow-x-auto rounded-xl bg-ivory p-4 text-[1.1rem]" aria-live="polite">
          <Tex tex={out.formula} display />
        </div>
      )}

      {out.tris.map((t, i) => {
        const ok = isValidTriangle(t, 1e-6)
        const k = t.a / Math.sin(toRad(t.A))
        return (
          <div key={i} className="mt-4 rounded-xl border border-gold/50 p-4">
            <p className="m-0 font-display font-semibold text-navy">
              {out.tris.length > 1 ? (i === 0 ? 'Solución 1 (línea continua)' : 'Solución 2 (línea punteada, B′)') : 'Resultados'}
            </p>
            <dl className="m-0 mt-2 grid grid-cols-3 gap-x-4 gap-y-1 sm:grid-cols-6">
              {row(t).map(([n, val]) => (
                <div key={n}>
                  <dt className="inline font-display italic text-navy">{n} = </dt>
                  <dd className="m-0 inline tabular-nums">{val}</dd>
                </div>
              ))}
            </dl>
            <p className="m-0 mt-2 text-sm text-slate-blue">
              Verificación: A + B + C = {fmt(t.A + t.B + t.C, 1)}°; a / sen A = {fmt(k)} y 2R = {fmt(2 * circumradius(t))}
              {ok ? ' (coinciden).' : ' (no coinciden).'}
            </p>
          </div>
        )
      })}
    </div>
  )
}
