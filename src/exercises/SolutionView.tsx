import { Math as Tex } from '../components/Math'
import type { Step } from './problems'

/** Solución completa, paso a paso. */
export function SolutionView({ steps }: { steps: Step[] }) {
  return (
    <ol className="m-0 list-none space-y-4 p-0">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4">
          <span
            aria-hidden
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory font-display text-[0.95rem] font-bold text-navy"
          >
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <h4 className="m-0 font-display text-[1.1rem] font-semibold text-navy">{s.title}</h4>
            {s.text && <p className="mb-0 mt-1 text-[1.08rem] leading-[1.65]">{s.text}</p>}
            {s.tex && (
              <div className="mt-2 space-y-1 overflow-x-auto rounded-lg bg-ivory px-4 py-2 text-[1.1rem]">
                {s.tex.map((tx) => (
                  <div key={tx}>
                    <Tex tex={tx} display />
                  </div>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
