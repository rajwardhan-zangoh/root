import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores'

interface HeaderProps {
  title: string
}

const getInitials = (name?: string, email?: string): string => {
  if (name && name.trim()) {
    const parts = name.trim().split(' ')
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    return parts[0].slice(0, 2).toUpperCase()
  }
  if (email) return email.slice(0, 2).toUpperCase()
  return 'U'
}

const Header = ({ title }: HeaderProps) => {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = getInitials(user?.full_name, user?.email)

  return (
    <header className="relative flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-6 py-5 backdrop-blur-xl">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Workspace</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">{title}</h2>
      </div>

      <div className="flex items-center gap-3">


        {/* Notifications */}
        <div className="group relative">
          <button
            id="header-notifications-btn"
            onClick={() => alert('No new notifications')}
            title="Notifications"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-sky-500 hover:text-sky-400 active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
          <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-800 px-2 py-1 text-[11px] text-slate-300 opacity-0 transition-opacity group-hover:opacity-100">
            Notifications
          </span>
        </div>



        {/* Logout */}
        <div className="group relative">
          <button
            id="header-logout-btn"
            onClick={handleLogout}
            title="Logout"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-red-500 hover:bg-red-500/10 hover:text-red-400 active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
          </button>
          <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-800 px-2 py-1 text-[11px] text-slate-300 opacity-0 transition-opacity group-hover:opacity-100">
            Logout
          </span>
        </div>

        {/* Avatar / User menu */}
        <div className="relative">
          <button
            id="header-avatar-btn"
            onClick={() => setShowUserMenu((v) => !v)}
            title={user?.email ?? 'Account'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-400 text-slate-950 font-semibold text-sm transition hover:bg-sky-300 active:scale-95 select-none"
          >
            {initials}
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-14 z-50 min-w-[200px] rounded-2xl border border-slate-700 bg-slate-900 p-3 shadow-2xl">
              <div className="mb-3 border-b border-slate-800 pb-3">
                {user?.full_name && (
                  <p className="text-sm font-semibold text-white">{user.full_name}</p>
                )}
                <p className="mt-0.5 text-xs text-slate-400 break-all">{user?.email}</p>
              </div>
              <button
                id="header-menu-logout-btn"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Dismiss user menu on outside click */}
      {showUserMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </header>
  )
}

export default Header
