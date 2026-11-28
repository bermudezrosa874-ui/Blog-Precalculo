import { useLocation } from 'react-router-dom'
import { Page } from '../layout/Page'
import { Breadcrumb } from '../layout/Breadcrumb'
import { RichText } from '../components/RichText'
import { BlockView } from '../content/theory/BlockView'
import { lessonForPath } from '../content/theory'
import { sources } from '../content/sources'
import { trailForPath } from '../content/navTree'
import { Stub } from './Stub'

/** Una sola lección por vista. Si aún no está redactada, lo dice con honestidad. */
export function TheoryLesson() {
  const { pathname } = useLocation()
  const lesson = lessonForPath(pathname)
  const trail = trailForPath(pathname)
  if (trail.length === 0) return <Stub />

  if (!lesson) {
    return (
      <Page title={trail.at(-1)!.label}>
        <Breadcrumb />
        <div className="card-gold p-7">
          <p className="m-0 font-display text-lg font-semibold text-navy">Lección en preparación</p>
          <p className="mt-2 text-slate-blue">Esta lección todavía no está redactada. Aparecerá aquí cuando se incorpore.</p>
        </div>
      </Page>
    )
  }

  const unit = trail.length > 2 ? trail[1].label : ''
  return (
    <Page title={lesson.title} max="max-w-4xl">
      <Breadcrumb />
      {unit && <p className="m-0 -mt-2 mb-6 text-sm uppercase tracking-[0.14em] text-gold">{unit}</p>}
      <div className="space-y-6">
        {lesson.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>
      {lesson.cites.length > 0 && (
        <aside aria-label="Fuentes de esta lección" className="mt-10 border-t border-gold/40 pt-5 text-[1rem] text-slate-blue">
          <p className="m-0 font-semibold text-navy">Fuentes consultadas para esta lección</p>
          <ul className="m-0 mt-2 list-none space-y-2 p-0">
            {lesson.cites.map((id) => (
              <li key={id} className="pl-6 -indent-6">
                <RichText text={sources[id].apa} />
                <br />
                <span className="italic">{sources[id].use}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </Page>
  )
}
