import { Outlet, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Sidebar } from './Sidebar'

const pageTitles: Record<string, string> = {
  '/': 'Overview',
  '/youtube': 'YouTube Analytics',
  '/store': 'Web Store Analytics',
  '/combined': 'Combined Analytics',
}

export function Layout() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const title = pageTitles[location.pathname] ?? 'Dashboard'

  return (
    <div className="flex min-h-screen bg-gray-900">
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-40 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform`}
      >
        <Sidebar onNavigate={() => setMobileOpen(false)} />
        <button
          type="button"
          className="absolute right-2 top-3 rounded p-1 text-gray-400 hover:text-white lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-4 border-b border-gray-700 bg-gray-900 px-4">
          <button
            type="button"
            className="rounded p-2 text-gray-400 hover:bg-gray-800 hover:text-white lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold text-white">{title}</h1>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
