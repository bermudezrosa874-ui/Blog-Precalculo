import { useRef, useState, type FormEvent } from 'react'
import { TriangleSVG } from '../components/TriangleSVG'
import { SolutionView } from './SolutionView'
import { generateProblem, isCorrect, parseAnswer, type Category } from './problems'

type Phase = 'idle' | 'wrong' | 'correct' | 'revealed'

/**
 * UN solo ejercicio activo. Dos oportunidades OCULTAS: el contador vive en un ref y nunca se muestra.
 * 1.er error → mensaje amable + pista corta. 2.º error → solución completa automática.
 */
export function TryYourself({ category }: { category: Category }) {
  const [problem, setProblem] = useState(() => generateProblem(category))
  const [answer, setAnswer] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [notice, setNotice] = useState<string | null>(null)
  const fails = useRef(0)
  const input = useRef<HTMLInputElement>(null)

  const done = phase === 'correct' || phase === 'revealed'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (done) return
    if (parseAnswer(answer) === null) {
      // Entrada no numérica: no cuenta como intento.
      setNotice('Escribe tu respuesta como un número (puedes usar coma o punto decimal).')
      return
    }
    setNotice(null)
    if (isCorrect(problem, answer)) {
      setPhase('correct')
      return
    }
    fails.current += 1
    if (fails.current >= 2) setPhase('revealed')
    else {
      setPhase('wrong')
      input.current?.focus()
    }
  }

  const another = () => {
    fails.current = 0
    setProblem(generateProblem(category))
    setAnswer('')
    setPhase('idle')
    setNotice(null)
  }

  const checkText = problem.solution.find((s) => s.title === 'Comprobación')?.text

  return (
    <article className="card-gold p-6 sm:p-7">
      <p className="m-0 text-sm uppercase tracking-[0.14em] text-gold">Nivel {problem.level}</p>
      <p className="mb-0 mt-2 text-[1.15rem] leading-[1.65]">{problem.statement}</p>
      <p className="mb-0 mt-1 text-slate-blue">{problem.roundingNote}</p>

      <div className="mx-auto mt-4 max-w-md">
        <TriangleSVG tris={problem.figure.tris} layout={problem.figure.layout} label="Figura del problema: triángulo ABC" />
      </div>

      <form onSubmit={submit} className="mt-4 flex flex-wrap items-end gap-3">
        <label className="block">
          <span className="block text-[1.02rem] text-navy">Tu respuesta ({problem.unit})</span>
          <input
            ref={input}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={answer}
            disabled={done}
            onChange={(e) => setAnswer(e.target.value)}
            className="mt-1 w-44 rounded-lg border border-gold bg-white px-3 py-2 text-[1.1rem] tabular-nums disabled:bg-ivory"
          />
        </label>
        {!done && (
          <button
            type="submit"
            className="rounded-full bg-navy px-6 py-2.5 font-display font-semibold text-ivory shadow-md transition hover:bg-navy-deep"
          >
            Comprobar respuesta
          </button>
        )}
      </form>

      <div aria-live="polite" className="mt-4 space-y-3">
        {notice && <p className="m-0 text-slate-blue">{notice}</p>}

        {phase === 'wrong' && (
          <div className="rounded-xl border border-gold/60 bg-ivory p-4">
            <p className="m-0 font-semibold text-navy">Todavía no es correcto, pero puedes intentarlo de nuevo.</p>
            <p className="mb-0 mt-1">
              <span className="font-semibold text-navy">Pista: </span>
              {problem.hint}
            </p>
          </div>
        )}

        {phase === 'correct' && (
          <div className="rounded-xl border border-gold/60 bg-ivory p-4">
            <p className="m-0 font-display text-[1.2rem] font-bold text-navy">¡Muy bien! Tu respuesta es correcta.</p>
            <p className="mb-0 mt-2">{problem.summary}</p>
            {checkText && <p className="mb-0 mt-2 text-slate-blue">{checkText}</p>}
          </div>
        )}
      </div>

      {phase === 'revealed' && (
        <div className="mt-4">
          <div className="rounded-xl border border-gold/60 bg-ivory p-4">
            <p className="m-0 font-semibold text-navy">
              Esta vez la respuesta no coincide. Veamos la solución completa, paso a paso.
            </p>
          </div>
          <div className="mt-5">
            <SolutionView steps={problem.solution} />
          </div>
        </div>
      )}

      {done && (
        <button
          type="button"
          onClick={another}
          className="mt-6 rounded-full bg-gold-soft px-7 py-2.5 font-display font-semibold text-navy shadow-md transition hover:bg-gold"
        >
          Probar otro ejercicio
        </button>
      )}
    </article>
  )
}
