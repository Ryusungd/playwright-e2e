import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Package,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  Bell,
  HelpCircle,
} from 'lucide-react'

const navItems = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: '대시보드' },
  { to: '/app/users', icon: Users, label: '사용자 관리' },
  { to: '/app/products', icon: Package, label: '상품 관리' },
]

const bottomItems = [
  { to: '/app/settings', icon: Settings, label: '설정' },
]

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`
        flex flex-col h-full bg-slate-900 text-white transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-60'}
      `}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-slate-700">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-base tracking-tight truncate">AdminPanel</span>
          )}
        </div>
        <button
          onClick={onToggle}
          className="ml-auto flex-shrink-0 p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-2 space-y-1">
        {!collapsed && (
          <p className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            메뉴
          </p>
        )}
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            data-testid={`nav-${label}`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
               ${isActive
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="py-4 px-2 border-t border-slate-700 space-y-1">
        {bottomItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
               ${isActive
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}

        {/* User profile */}
        <div className="flex items-center gap-3 px-3 py-3 mt-2 rounded-lg bg-slate-800">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
            alt="admin"
            className="w-8 h-8 rounded-full flex-shrink-0 bg-slate-600"
          />
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">관리자</p>
              <p className="text-xs text-slate-400 truncate">admin@example.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
