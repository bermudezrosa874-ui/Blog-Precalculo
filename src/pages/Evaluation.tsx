import { useRef, useState } from 'react'
import { Page } from '../layout/Page'
import { makeRng } from '../exercises/problems'
import { QuestionView } from '../evaluation/QuestionView'
import { Results } from '../evaluation/Results'
import { buildSession, type Question } from '../evaluation/questions'
import { nextQuote } from '../evaluation/quotes'
import type { Result } from '../evaluation/reflection'

type View = { name: 'intro' } | { name: 'quiz' } | { name: 'results'; quote: string }

const newSession = () => buildSession(makeRng(Math.floor(Math.random() * 2 ** 31)))

/**
 * Una sola actividad visible a la vez, sin barra de progreso ni cronómetro.
 * Al reiniciar se generan otras 10 actividades y se descartan respuestas y estadísticas anteriores.
 */
export function Evaluation() {
  const [view, setView] = useState<View>({ name: 'intro' })
  const [questions, setQuestions] = useState<Question[]>([])
  const [index, setIndex] = useState(0)
  const results = useRef<Result[]>([])

  const start = () => {
    results.current = []
    setQuestions(newSession())
    setIndex(0)
    setView({ name: 'quiz' })
    window.scrollTo({ top: 0 })
  }

  const onContinue = () => {
    if (index + 1 >= questions.length) {
      setView({ name: 'results', quote: nextQuote() })
    } else setIndex(index + 1)
    window.scrollTo({ top: 0 })
  }

  const q = questions[index]

  return (
    <Page
      title="Evaluación"
      max="max-w-4xl"
      intro={
        view.name === 'intro' ? (
          <p>
            Pon a prueba lo que has aprendido con diez actividades variadas sobre la ley del seno y la ley del coseno. Cada actividad se responde una sola vez y, al comprobarla, recibirás de inmediato una explicación. No hay cronómetro: tómate el tiempo que necesites.
          </p>
        ) : undefined
      }
    >
      {view.name === 'intro' && (
        <button
          type="button"
          onClick={start}
          className="rounded-full bg-navy px-8 py-3 font-display text-[1.05rem] font-semibold text-ivory shadow-md transition hover:bg-navy-deep"
        >
          Comenzar evaluación
        </button>
      )}

      {view.name === 'quiz' && q && (
        <QuestionView
          key={q.key}
          question={q}
          isLast={index + 1 >= questions.length}
          onAnswered={(correct) => results.current.push({ skill: q.skill, correct })}
          onContinue={onContinue}
        />
      )}

      {view.name === 'results' && <Results results={results.current} quote={view.quote} onRestart={start} />}
    </Page>
  )
}
