import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ItemsTable from '../../features/item/components/ItemsTable'
import ItemModal from '../../features/item/components/ItemModal'
import { useItems } from '../../features/item/hooks/useItems'
import { useCreateItem } from '../../features/item/hooks/useCreateItem'
import { useUpdateItem } from '../../features/item/hooks/useUpdateItem'
import { useDeleteItem } from '../../features/item/hooks/useDeleteItem'
import SearchBar from '../../components/ui/SearchBar'
import Pagination from '../../components/ui/Pagination'
import Button from '../../components/ui/Button'
import DeleteConfirmDialog from '../../components/ui/DeleteConfirmDialog'
import type { Item } from '../../types'

const categories = ['', 'Tech', 'Office', 'Design', 'Other']

const ItemManager = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [isModalOpen, setModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Item | null>(null)

  const page = Number(searchParams.get('page') ?? '1')
  const search = searchParams.get('search') ?? ''
  const category = searchParams.get('category') ?? ''

  const itemsQuery = useItems({ page, search, category })
  const createItem = useCreateItem()
  const updateItem = useUpdateItem()
  const deleteItem = useDeleteItem()

  useEffect(() => {
    if (!searchParams.get('page')) {
      setSearchParams({ page: '1', search, category })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const updateParams = (params: Record<string, string>) => {
    const nextParams = {
      page: params.page ?? page.toString(),
      search: params.search ?? search,
      category: params.category ?? category,
    }
    setSearchParams(Object.fromEntries(Object.entries(nextParams).filter(([, value]) => value !== '')))
  }

  const handleCreate = (data: { name: string; description?: string; category: string }) => {
    createItem.mutate(data, {
      onSuccess: () => {
        setModalOpen(false)
      },
    })
  }

  const handleUpdate = (data: { name: string; description?: string; category: string }) => {
    if (!selectedItem) return
    updateItem.mutate({ id: selectedItem.id, payload: data }, {
      onSuccess: () => {
        setModalOpen(false)
        setSelectedItem(null)
      },
    })
  }

  const tableItems = itemsQuery.data?.items ?? []
  const totalPages = itemsQuery.data?.pages ?? 1

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Inventory management</p>
            <h3 className="text-2xl font-semibold text-white">Item manager</h3>
          </div>
          <Button onClick={() => { setSelectedItem(null); setModalOpen(true) }}>+ New Item</Button>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
          <SearchBar value={search} onChange={(value) => updateParams({ search: value, page: '1' })} placeholder="Search items..." />
          <label className="block text-sm text-slate-200">
            <span className="mb-2 block font-medium text-slate-300">Category</span>
            <select
              value={category}
              onChange={(event) => updateParams({ category: event.target.value, page: '1' })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            >
              {categories.map((option) => (
                <option key={option} value={option} className="bg-slate-950 text-slate-100">
                  {option === '' ? 'All categories' : option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        {itemsQuery.isPending ? (
          <p className="text-sm text-slate-400">Loading items…</p>
        ) : (
          <ItemsTable
            items={tableItems}
            onEdit={(item) => { setSelectedItem(item); setModalOpen(true) }}
            onDelete={(item) => setDeleteTarget(item)}
          />
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={(next) => updateParams({ page: next.toString() })} />

      <ItemModal
        isOpen={isModalOpen}
        onClose={() => { setModalOpen(false); setSelectedItem(null) }}
        onSave={selectedItem ? handleUpdate : handleCreate}
        loading={createItem.isPending || updateItem.isPending}
        itemToEdit={selectedItem}
      />

      <DeleteConfirmDialog
        isOpen={Boolean(deleteTarget)}
        itemName={deleteTarget?.name ?? ''}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteItem.mutate(deleteTarget.id, {
              onSuccess: () => setDeleteTarget(null),
            })
          }
        }}
        loading={deleteItem.isPending}
      />
    </div>
  )
}

export default ItemManager
