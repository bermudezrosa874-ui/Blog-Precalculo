import { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navTree, type NavNode } from '../content/navTree'
import { siteConfig } from '../config/siteConfig'
import logoMenu from '../assets/logo-menu.png'
import { IonicColumn } from '../components/Ornaments'
import { Chevron, CloseIcon, NavIcon } from '../components/Icons'
import { useNavUI } from './NavUI'

function Branch({ node, depth }: { node: NavNode; depth: 1 | 2 }) {
  const { expanded, toggle, setDrawerOpen } = useNavUI()
  const { pathname } = useLocation()
  const hasActive = (n: NavNode): boolean => n.path === pathname || !!n.children?.some(hasActive)

  if (node.children) {
    const open = expanded.has(node.id)
    const panelId = `sub-${node.id}`
    return (
      <li>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => toggle(node.id)}
          className={`flex w-full items-start gap-2 rounded-md py-2 pr-2 text-left transition-colors hover:bg-white/5 ${
            depth === 1 ? 'pl-3 text-[0.98rem] font-medium' : 'pl-5 text-[0.93rem]'
          } ${hasActive(node) ? 'text-gold-soft' : 'text-ivory/90'}`}
        >
          <Chevron className={`mt-1 h-4 w-4 shrink-0 transition-transform ${open ? '' : '-rotate-90'}`} />
          <span className="leading-snug">{node.label}</span>
        </button>
        {open && (
          <ul id={panelId} className={depth === 1 ? 'mb-1 ml-3 border-l border-gold/30 pl-1' : 'mb-1 ml-5 border-l border-gold/20'}>
            {node.children.map((c) => (
              <Branch key={c.id} node={c} depth={2} />
            ))}
          </ul>
        )}
      </li>
    )
  }

  return (
    <li>
      <NavLink
        to={node.path!}
        onClick={() => setDrawerOpen(false)}
        className={({ isActive }) =>
          `block rounded-md py-1.5 pr-2 leading-snug transition-colors hover:bg-white/5 ${
            depth === 1 ? 'pl-3 text-[0.98rem]' : 'pl-3.5 text-[0.9rem]'
          } ${isActive ? 'bg-white/10 font-semibold text-gold-soft' : 'text-ivory/80'}`
        }
      >
        {node.label}
      </NavLink>
    </li>
  )
}

function TopLevel({ node }: { node: NavNode }) {
  const { expanded, toggle, setDrawerOpen } = useNavUI()
  const { pathname } = useLocation()
  const open = expanded.has(node.id)
  const containsActive = (n: NavNode): boolean => n.path === pathname || !!n.children?.some(containsActive)
  const icon = node.icon && <NavIcon name={node.icon} className="h-[1.35rem] w-[1.35rem] shrink-0" />

  if (node.children) {
    const panelId = `sub-${node.id}`
    return (
      <li className="nav-divider">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => toggle(node.id)}
          className={`flex w-full items-center gap-4 rounded-lg px-3.5 py-2.5 text-left text-[1.05rem] transition-colors hover:bg-white/5 ${
            containsActive(node) ? 'text-gold-soft' : 'text-ivory'
          }`}
        >
          {icon}
          <span className="flex-1 leading-tight">{node.label}</span>
          <Chevron className={`h-4 w-4 shrink-0 text-gold transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <ul id={panelId} className="pb-2 pl-5 pr-1">
            {node.children.map((c) => (
              <Branch key={c.id} node={c} depth={1} />
            ))}
          </ul>
        )}
      </li>
    )
  }

  return (
    <li className="nav-divider">
      <NavLink
        to={node.path!}
        onClick={() => setDrawerOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-4 rounded-xl px-3.5 py-3 text-[1.08rem] transition-colors ${
            isActive || (node.id === 'inicio' && pathname === '/')
              ? 'bg-ivory font-medium text-navy shadow-sm'
              : 'text-ivory hover:bg-white/5'
          }`
        }
      >
        {icon}
        <span className="leading-tight">{node.label}</span>
      </NavLink>
    </li>
  )
}

export function Sidebar() {
  const { drawerOpen, setDrawerOpen } = useNavUI()

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen, setDrawerOpen])

  return (
    <>
      {drawerOpen && (
        <div className="fixed inset-0 z-40 bg-navy-deep/60 lg:hidden" onClick={() => setDrawerOpen(false)} aria-hidden />
      )}
      <aside
        id="menu-lateral"
        aria-label="Menú principal"
        className={`fixed inset-y-0 left-0 z-50 flex w-[300px] max-w-[88vw] flex-col bg-navy text-ivory shadow-2xl transition-transform duration-200 lg:sticky lg:top-0 lg:h-[calc(100vh-2.8rem-4px)] lg:translate-x-0 lg:shadow-none lg:border-r lg:border-gold/30 ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="absolute right-2 top-2 rounded-md p-2 text-ivory/80 hover:bg-white/10 lg:hidden"
          aria-label="Cerrar menú"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <NavLink to="/" end onClick={() => setDrawerOpen(false)} className="block px-4 pb-2 pt-5 text-center" aria-label={`${siteConfig.title}: ir a la portada`}>
          <img
            src={logoMenu}
            alt=""
            className="mx-auto h-[112px] w-auto"
            style={{ mixBlendMode: 'lighten' }}
          />
          <span className="mt-1 block font-display text-[1.4rem] font-medium leading-[1.12] text-ivory">
            {siteConfig.titleLines[0]}
            <br />
            {siteConfig.titleLines[1]}
          </span>
          <span className="mx-auto mt-2 flex w-[78%] items-center gap-2 text-gold" aria-hidden>
            <span className="h-px flex-1 bg-gold/70" />
            <NavIcon name="book" className="h-4 w-4" />
            <span className="h-px flex-1 bg-gold/70" />
          </span>
        </NavLink>

        <nav aria-label="Secciones del blog" className="side-scroll min-h-0 flex-1 overflow-y-auto px-2 pb-3 pt-3">
          <ul>
            {navTree.map((n) => (
              <TopLevel key={n.id} node={n} />
            ))}
          </ul>
        </nav>

        <div className="hidden shrink-0 justify-center pb-3 pt-1 [@media(min-height:680px)]:flex" aria-hidden>
          <IonicColumn className="h-[74px] w-auto opacity-90" />
        </div>
      </aside>
    </>
  )
}
