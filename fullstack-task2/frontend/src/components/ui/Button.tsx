import type { ReactNode } from 'react'
import LoadingSpinner from './LoadingSpinner'

interface ButtonProps {
  children: ReactNode
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  className?: string
}

const styles: Record<string, string> = {
  primary: 'bg-sky-500 text-slate-950 hover:bg-sky-400',
  secondary: 'bg-slate-800 text-white hover:bg-slate-700',
  ghost: 'bg-transparent text-slate-300 hover:bg-slate-900',
  danger: 'bg-rose-500 text-white hover:bg-rose-400',
}

const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  disabled,
  loading,
  onClick,
  className,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition ${styles[variant]} ${
        disabled ? 'cursor-not-allowed opacity-60' : ''
      } ${className ?? ''}`}
    >
      {loading ? <LoadingSpinner size={18} /> : null}
      {children}
    </button>
  )
}

export default Button
