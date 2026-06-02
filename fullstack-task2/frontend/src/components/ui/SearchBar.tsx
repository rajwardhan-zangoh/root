import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

const SearchBar = ({ value, onChange, placeholder = 'Search items...' }: SearchBarProps) => {
  const [query, setQuery] = useState(value)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      onChange(query)
    }, 300)

    return () => window.clearTimeout(timeout)
  }, [query, onChange])

  useEffect(() => {
    setQuery(value)
  }, [value])

  return (
    <div className="relative w-full max-w-md">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">search</span>
      <input
        value={query}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-800 bg-slate-900 py-3 pl-12 pr-4 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
      />
    </div>
  )
}

export default SearchBar
