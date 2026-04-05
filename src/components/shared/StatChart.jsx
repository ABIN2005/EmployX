const SERIES = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 58 },
  { label: 'Wed', value: 49 },
  { label: 'Thu', value: 71 },
  { label: 'Fri', value: 64 },
  { label: 'Sat', value: 38 },
  { label: 'Sun', value: 52 },
]

export function StatChart({ title = 'Weekly activity' }) {
  const max = Math.max(...SERIES.map((s) => s.value))
  return (
    <div className="rounded-2xl border border-white/50 bg-white/50 p-5 dark:border-slate-700 dark:bg-slate-900/40">
      <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
      <p className="mb-4 text-xs text-slate-500">Dummy trend data</p>
      <div className="flex h-36 items-end justify-between gap-2">
        {SERIES.map((s) => (
          <div key={s.label} className="flex flex-1 flex-col items-center gap-2">
            <div
              className="w-full max-w-[2.5rem] rounded-t-lg bg-gradient-to-t from-indigo-600 to-violet-400 opacity-90 shadow-sm transition-all hover:opacity-100 dark:from-indigo-500 dark:to-fuchsia-500"
              style={{ height: `${(s.value / max) * 100}%`, minHeight: '8%' }}
              title={`${s.value}`}
            />
            <span className="text-[10px] font-medium text-slate-500">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
