interface HeaderProps {
  title: string
}

const Header = ({ title }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-6 py-5 backdrop-blur-xl">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Workspace</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">{title}</h2>
      </div>

      <div className="flex items-center gap-3">
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-slate-700 hover:text-white">
          <span className="material-symbols-outlined text-base">search</span>
        </button>
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-slate-700 hover:text-white">
          <span className="material-symbols-outlined text-base">notifications</span>
        </button>
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-slate-700 hover:text-white">
          <span className="material-symbols-outlined text-base">help</span>
        </button>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-400 text-slate-950 font-semibold">
          AH
        </div>
      </div>
    </header>
  )
}

export default Header
