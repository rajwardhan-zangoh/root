import type { InputHTMLAttributes } from 'react'

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  icon?: string
  error?: string
}

const InputField = ({ label, icon, error, className, ...props }: InputFieldProps) => {
  return (
    <label className={`block text-sm text-slate-200 ${className ?? ''}`}>
      <span className="mb-2 block font-medium text-slate-300">{label}</span>
      <div className="relative">
        {icon ? (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500 material-symbols-outlined">
            {icon}
          </span>
        ) : null}
        <input
          className={`w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 ${
            icon ? 'pl-12' : ''
          }`}
          {...props}
        />
      </div>
      {error ? <p className="mt-2 text-xs text-rose-400">{error}</p> : null}
    </label>
  )
}

export default InputField
