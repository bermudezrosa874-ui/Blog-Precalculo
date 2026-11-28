import { siteConfig } from '../config/siteConfig'
import { CapIcon, MenuIcon, SearchIcon } from '../components/Icons'
import { useNavUI } from './NavUI'

export function TopBar({ onSearch }: { onSearch: () => void }) {
  const { drawerOpen, setDrawerOpen } = useNavUI()
  return (
    <header className="sticky top-0 z-30 flex h-[58px] items-center gap-3 border-b-2 border-gold/70 bg-navy px-4 text-ivory sm:px-8">
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className="-ml-2 rounded-md p-2 hover:bg-white/10 lg:hidden"
        aria-label="Abrir menú"
        aria-expanded={drawerOpen}
        aria-controls="menu-lateral"
      >
        <MenuIcon className="h-6 w-6" />
      </button>
      <CapIcon className="h-8 w-8 shrink-0 text-gold-soft" />
      <p className="m-0 truncate font-display text-[1.15rem] italic text-ivory/95 sm:text-[1.3rem]">{siteConfig.barTitle}</p>
      <button type="button" onClick={onSearch} className="ml-auto rounded-md p-2 text-ivory hover:bg-white/10" aria-label="Buscar en el blog">
        <SearchIcon className="h-6 w-6" />
      </button>
    </header>
  )
}
