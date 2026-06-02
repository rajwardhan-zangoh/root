import type { Item } from '../../../types'
import ItemRow from './ItemRow'

interface ItemsTableProps {
  items: Item[]
  onEdit: (item: Item) => void
  onDelete: (item: Item) => void
}

const ItemsTable = ({ items, onEdit, onDelete }: ItemsTableProps) => {
  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
        No items found.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">
      <table className="w-full border-collapse text-left">
        <thead className="bg-slate-950/80 text-slate-500">
          <tr>
            <th className="px-4 py-4 text-sm font-medium">Name</th>
            <th className="px-4 py-4 text-sm font-medium">Category</th>
            <th className="px-4 py-4 text-sm font-medium">Created</th>
            <th className="px-4 py-4 text-sm font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <ItemRow key={item.id} item={item} onEdit={() => onEdit(item)} onDelete={() => onDelete(item)} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ItemsTable
