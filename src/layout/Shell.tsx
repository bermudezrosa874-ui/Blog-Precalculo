import { useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { NavUIProvider } from './NavUI'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { SearchDialog } from './SearchDialog'

/** Menú lateral izquierdo + panel derecho que renderiza UNA sola vista (Outlet). */
export function Shell() {
  const [searchOpen, setSearchOpen] = useState(false)
  return (
    <NavUIProvider>
      <div className="page-bg min-h-screen">
        <div className="page-frame min-h-screen lg:flex lg:min-h-[calc(100vh-2.8rem)]">
          <Sidebar />
          <div className="min-w-0 flex-1">
            <TopBar onSearch={() => setSearchOpen(true)} />
            <main id="contenido" tabIndex={-1} className="focus:outline-none">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ScrollRestoration />
    </NavUIProvider>
  )
}
