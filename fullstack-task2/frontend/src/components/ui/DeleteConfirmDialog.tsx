interface DeleteConfirmDialogProps {
  isOpen: boolean
  itemName: string
  onClose: () => void
  onConfirm: () => void
  loading?: boolean
}

const DeleteConfirmDialog = ({ isOpen, itemName, onClose, onConfirm, loading }: DeleteConfirmDialogProps) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl shadow-slate-950/50">
        <div className="space-y-4 p-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/10 text-rose-400">
            <span className="material-symbols-outlined text-3xl">delete</span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Delete {itemName}?</h3>
            <p className="mt-2 text-sm text-slate-400">This action cannot be undone. Are you sure you want to continue?</p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className="inline-flex min-h-[44px] items-center justify-center rounded-2xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Deleting…' : 'Delete'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmDialog
