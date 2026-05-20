import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  LayoutDashboard,
  PlayCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/youtube', label: 'YouTube', icon: PlayCircle },
  { to: '/store', label: 'Web Store', icon: ShoppingBag },
  { to: '/combined', label: 'Combined', icon: Sparkles },
]

interface SidebarProps {
  onNavigate?: () => void
}

export function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="flex h-full w-56 flex-col border-r border-gray-700 bg-gray-900">
      <div className="flex h-14 items-center gap-2 border-b border-gray-700 px-4">
        <BarChart3 className="h-6 w-6 text-indigo-400" />
        <span className="font-semibold text-white">Analytics Pro</span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
