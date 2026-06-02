interface StatCardProps {
  title: string
  value: string
  description: string
  icon: string
}

const StatCard = ({ title, value, description, icon }: StatCardProps) => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/20">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800 text-sky-300">
        <span className="material-symbols-outlined text-2xl">{icon}</span>
      </div>
      <p className="mt-5 text-sm uppercase tracking-[0.24em] text-slate-500">{title}</p>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-3 text-sm text-slate-400">{description}</p>
    </div>
  )
}

export default StatCard
