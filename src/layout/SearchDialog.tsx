import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { flattenLeaves } from '../content/navTree'
import { SearchIcon } from '../components/Icons'

const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

const LEAVES = flattenLeaves()

/** Búsqueda real sobre todas las vistas del menú (subtemas, recursos y categorías). */
export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQ('')
      inputRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const t = norm(q.trim())
    if (!t) return []
    return LEAVES.filter((l) => norm(l.trail.map((n) => n.label).join(' ')).includes(t)).slice(0, 12)
  }, [q])

  if (!open) return null

  const go = (path: string) => {
    onClose()
    navigate(path)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-navy-deep/60 px-4 pt-[12vh]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Buscar en el blog"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-gold/50 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (results[0]) go(results[0].node.path!)
          }}
          className="flex items-center gap-3 border-b border-gold/30 px-4 py-3"
        >
          <SearchIcon className="h-5 w-5 text-slate-blue" />
          <label htmlFor="buscar" className="sr-only">
            Buscar un tema, recurso o categoría
          </label>
          <input
            id="buscar"
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar un tema, recurso o ejercicio…"
            autoComplete="off"
            className="w-full bg-transparent text-lg text-navy placeholder:text-slate-blue/70 focus:outline-none"
          />
        </form>
        <ul className="max-h-[50vh] overflow-y-auto" aria-live="polite">
          {q.trim() && results.length === 0 && <li className="px-5 py-4 text-slate-blue">No se encontraron resultados para «{q}».</li>}
          {results.map((r) => (
            <li key={r.node.id}>
              <button type="button" onClick={() => go(r.node.path!)} className="block w-full px-5 py-2.5 text-left hover:bg-ivory">
                <span className="block text-navy">{r.node.label}</span>
                <span className="block text-sm text-slate-blue">{r.trail.slice(0, -1).map((n) => n.label).join(' › ')}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
