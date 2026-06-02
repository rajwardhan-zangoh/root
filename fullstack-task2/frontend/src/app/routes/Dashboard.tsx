import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useFiles } from '../../features/file/hooks/useFiles'
import { useItems } from '../../features/item/hooks/useItems'
import { useUserStats } from '../../features/auth/hooks/useUserStats'
import StatCard from '../../components/ui/StatCard'
import RecentItemsTable from '../../features/item/components/RecentItemsTable'

const Dashboard = () => {
  const statsQuery = useUserStats()
  const itemsQuery = useItems({ page: 1, search: '', category: '' })
  const filesQuery = useFiles()

  const summary = useMemo(
    () => [
      { label: 'Total Items', value: statsQuery.data?.total_items.toString() ?? '--', description: 'Active inventory across your workspace', icon: 'inventory_2' },
      { label: 'Files Uploaded', value: statsQuery.data?.total_files.toString() ?? '--', description: 'Total documents and assets stored', icon: 'folder' },
      { label: 'Storage Used', value: statsQuery.data?.storage_used ?? '--', description: 'Current active storage footprint', icon: 'storage' },
    ],
    [statsQuery.data],
  )

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-3">
        {summary.map((stat) => (
          <StatCard key={stat.label} title={stat.label} value={stat.value} description={stat.description} icon={stat.icon} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Recent items</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Latest inventory</h3>
            </div>
            <Link to="/items" className="text-sm font-semibold text-sky-400 hover:text-sky-300">View All →</Link>
          </div>
          {itemsQuery.isPending ? (
            <p className="text-sm text-slate-400">Loading items…</p>
          ) : (
            <RecentItemsTable items={itemsQuery.data?.items ?? []} />
          )}
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Recent files</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Latest uploads</h3>
            </div>
            <Link to="/files" className="text-sm font-semibold text-sky-400 hover:text-sky-300">View All →</Link>
          </div>
          {filesQuery.isPending ? (
            <p className="text-sm text-slate-400">Loading files…</p>
          ) : (
            <div className="space-y-3">
              {filesQuery.data?.slice(0, 5).map((file) => (
                <div key={file.id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{file.filename}</p>
                      <p className="text-slate-400">{new Date(file.created_at).toLocaleDateString()}</p>
                    </div>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default Dashboard
