import { Search, SlidersHorizontal } from 'lucide-react'
import { Input } from '../ui/Input'

export function FilterBar({
  query,
  onQueryChange,
  location,
  onLocationChange,
  minMatch,
  onMinMatchChange,
  showMinMatch = true,
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          placeholder="Search roles, companies, skills…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="pl-10"
          aria-label="Search jobs"
        />
      </div>
      <div className={`grid flex-1 gap-4 ${showMinMatch ? 'sm:grid-cols-2' : ''}`}>
        <Input
          placeholder="Location"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          aria-label="Filter by location"
        />
        {showMinMatch && (
          <label className="block w-full">
            <span className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Min. match {minMatch}%
            </span>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={minMatch}
              onChange={(e) => onMinMatchChange(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-indigo-600"
            />
          </label>
        )}
      </div>
    </div>
  )
}
