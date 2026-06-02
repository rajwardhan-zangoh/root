import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

const titles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/items': 'Item Manager',
  '/files': 'File Manager',
}

const AppLayout = () => {
  const location = useLocation()
  const title = titles[location.pathname] ?? 'Enterprise Hub'

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-h-screen flex-1 flex-col bg-slate-900">
          <Header title={title} />
          <main className="px-6 py-6 lg:px-10 lg:py-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AppLayout
