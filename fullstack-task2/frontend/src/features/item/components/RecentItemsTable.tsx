import type { Item } from '../../../types'

interface RecentItemsTableProps {
  items: Item[]
}

const RecentItemsTable = ({ items }: RecentItemsTableProps) => {
  if (items.length === 0) {
    return <p className="text-sm text-slate-400">No recent items available.</p>
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">
      <table className="w-full border-collapse text-left text-slate-300">
        <thead className="bg-slate-950/80 text-slate-500">
          <tr>
            <th className="px-4 py-3 text-sm font-medium">#</th>
            <th className="px-4 py-3 text-sm font-medium">Name</th>
            <th className="px-4 py-3 text-sm font-medium">Category</th>
            <th className="px-4 py-3 text-sm font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {items.slice(0, 5).map((item, index) => (
            <tr key={item.id} className="border-b border-slate-800 last:border-b-0 hover:bg-slate-900/70">
              <td className="px-4 py-3 text-sm text-slate-400">{index + 1}</td>
              <td className="px-4 py-3 text-sm text-slate-200">{item.name}</td>
              <td className="px-4 py-3 text-sm text-slate-400">{item.category}</td>
              <td className="px-4 py-3 text-sm text-slate-400">{new Date(item.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default RecentItemsTable
