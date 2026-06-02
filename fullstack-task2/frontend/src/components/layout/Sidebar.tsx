import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
  { label: 'Items', path: '/items', icon: 'inventory_2' },
  { label: 'Files', path: '/files', icon: 'folder' },
]

const Sidebar = () => {
  return (
    <aside className="hidden w-72 flex-none flex-col border-r border-slate-800 bg-slate-950 px-6 py-8 text-slate-100 md:flex">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500 text-2xl text-slate-950">
          E
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Enterprise Hub</p>
          <h1 className="text-xl font-semibold text-white">Executive Precision</h1>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                isActive
                  ? 'border-l-4 border-sky-400 bg-slate-900 text-white'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`
            }
          >
            <span className="material-symbols-outlined text-base leading-none">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-3xl border border-slate-800 bg-slate-900 p-5 text-sm text-slate-400">
        <p className="text-slate-200">Need help?</p>
        <p className="mt-2 text-xs">Check docs or contact support for onboarding.</p>
      </div>
    </aside>
  )
}

export default Sidebar
