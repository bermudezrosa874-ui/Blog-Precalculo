import { useState, type FormEvent } from 'react'
import { TriangleSVG } from '../components/TriangleSVG'
import { SolutionView } from '../exercises/SolutionView'
import { isCorrect, parseAnswer } from '../exercises/problems'
import type { Question } from './questions'

type Props = {
  question: Question
  isLast: boolean
  /** Se llama una sola vez, al comprobar: la respuesta queda registrada. */
  onAnswered: (correct: boolean) => void
  onContinue: () => void
}

const btnPrimary =
  'rounded-full bg-navy px-6 py-2.5 font-display font-semibold text-ivory shadow-md transition hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-50'
const btnGold =
  'rounded-full bg-gold-soft px-7 py-2.5 font-display font-semibold text-navy shadow-md transition hover:bg-gold'

export function QuestionView({ question, isLast, onAnswered, onContinue }: Props) {
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const [answer, setAnswer] = useState('')
  const [notice, setNotice] = useState<string | null>(null)

  const finish = (ok: boolean) => {
    setCorrect(ok)
    setChecked(true)
    onAnswered(ok)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (checked) return
    if (question.type === 'mc') {
      if (selected === null) {
        setNotice('Elige una opción antes de comprobar.')
        return
      }
      finish(selected === question.correct)
    } else {
      if (parseAnswer(answer) === null) {
        setNotice('Escribe tu respuesta como un número (puedes usar coma o punto decimal).')
        return
      }
      finish(isCorrect(question.problem, answer))
    }
    setNotice(null)
  }

  return (
    <article className="card-gold p-6 sm:p-8">
      <form onSubmit={submit}>
        {question.type === 'mc' ? (
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-4 text-[1.2rem] leading-[1.65] text-navy">{question.prompt}</legend>
            <div className="space-y-3">
              {question.options.map((o, i) => {
                const isRight = checked && i === question.correct
                const isMine = checked && i === selected
                return (
                  <label
                    key={o.text}
                    className={`flex items-start gap-3 rounded-xl border p-4 transition ${
                      isRight
                        ? 'border-[#2E7D4F] bg-[#E6F4EA] text-[#14532D] shadow-sm'
                        : isMine
                          ? 'border-[#B3392F] bg-[#FBE9E7] text-[#7F1D1D]'
                          : 'border-gold/40 bg-white hover:bg-ivory'
                    } ${checked ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <input
                      type="radio"
                      name="opcion"
                      className="mt-1.5 accent-[#14243D]"
                      checked={selected === i}
                      disabled={checked}
                      onChange={() => {
                        setSelected(i)
                        setNotice(null)
                      }}
                    />
                    <span className="text-[1.1rem] leading-snug">
                      {o.text}
                      {isRight && <strong className="ml-2 text-sm text-[#14532D]">(respuesta correcta)</strong>}
                      {isMine && !isRight && <strong className="ml-2 text-sm text-[#7F1D1D]">(tu respuesta)</strong>}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        ) : (
          <>
            <p className="m-0 text-[1.2rem] leading-[1.65] text-navy">{question.problem.statement}</p>
            <p className="mb-0 mt-1 text-slate-blue">{question.problem.roundingNote}</p>
            <div className="mx-auto mt-4 max-w-md">
              <TriangleSVG
                tris={question.problem.figure.tris}
                layout={question.problem.figure.layout}
                label="Figura del problema: triángulo ABC"
              />
            </div>
            <label className="mt-4 block">
              <span className="block text-[1.02rem] text-navy">Tu respuesta ({question.problem.unit})</span>
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={answer}
                disabled={checked}
                onChange={(e) => {
                  setAnswer(e.target.value)
                  setNotice(null)
                }}
                className="mt-1 w-44 rounded-lg border border-gold bg-white px-3 py-2 text-[1.1rem] tabular-nums disabled:bg-ivory"
              />
            </label>
          </>
        )}

        {!checked && (
          <button type="submit" className={`${btnPrimary} mt-5`}>
            Comprobar respuesta
          </button>
        )}
      </form>

      <div aria-live="polite" className="mt-4">
        {notice && <p className="m-0 text-slate-blue">{notice}</p>}
      </div>

      {checked && (
        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-gold/60 bg-ivory p-4">
            <p className="m-0 font-display text-[1.2rem] font-bold text-navy">
              {correct ? '¡Correcto!' : 'No es correcta.'}
            </p>
            {question.type === 'mc' ? (
              <div className="mt-2 space-y-2">
                {!correct && selected !== null && (
                  <p className="m-0">
                    <span className="font-semibold text-navy">Elegiste «{question.options[selected].text}».</span>{' '}
                    {question.options[selected].why}
                  </p>
                )}
                <p className="m-0">
                  <span className="font-semibold text-navy">
                    {correct ? 'Por qué es correcta: ' : `La respuesta correcta es «${question.options[question.correct].text}». `}
                  </span>
                  {question.options[question.correct].why}
                </p>
              </div>
            ) : (
              <p className="mb-0 mt-2">
                {correct
                  ? question.problem.summary
                  : `La respuesta correcta es ${question.problem.answer.toFixed(question.problem.decimals).replace('.', ',')} ${question.problem.unit}. A continuación está el procedimiento.`}
              </p>
            )}
          </div>

          {question.type === 'num' && (
            <div>
              <h3 className="mb-3 mt-0 font-display text-[1.25rem] font-bold text-navy">Procedimiento</h3>
              <SolutionView steps={question.problem.solution} />
            </div>
          )}

          <button type="button" onClick={onContinue} className={btnGold}>
            {isLast ? 'Ver mis resultados' : 'Continuar evaluación'}
          </button>
        </div>
      )}
    </article>
  )
}
