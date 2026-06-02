import type { Item } from '../../../types'

interface ItemRowProps {
  item: Item
  onEdit: () => void
  onDelete: () => void
}

const ItemRow = ({ item, onEdit, onDelete }: ItemRowProps) => {
  return (
    <tr className="border-b border-slate-800 last:border-b-0 hover:bg-slate-900/70">
      <td className="px-4 py-4 text-sm text-slate-300">{item.name}</td>
      <td className="px-4 py-4 text-sm text-slate-400">{item.category}</td>
      <td className="px-4 py-4 text-sm text-slate-400">{new Date(item.created_at).toLocaleDateString()}</td>
      <td className="px-4 py-4 text-right text-sm text-slate-300">
        <button
          type="button"
          onClick={onEdit}
          className="mr-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-800 text-slate-300 transition hover:bg-slate-700 hover:text-white"
        >
          <span className="material-symbols-outlined text-base">edit</span>
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-300 transition hover:bg-rose-500/20 hover:text-rose-100"
        >
          <span className="material-symbols-outlined text-base">delete</span>
        </button>
      </td>
    </tr>
  )
}

export default ItemRow
