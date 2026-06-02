import type { ReactNode } from 'react'

interface ModalProps {
  title: string
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}

const Modal = ({ title, isOpen, onClose, children, footer }: ModalProps) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl shadow-slate-950/50">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-slate-400 transition hover:text-white"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="space-y-6 px-6 py-6">{children}</div>
        {footer ? <div className="border-t border-slate-800 px-6 py-4">{footer}</div> : null}
      </div>
    </div>
  )
}

export default Modal
