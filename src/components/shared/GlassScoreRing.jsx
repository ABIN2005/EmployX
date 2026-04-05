/**
 * @param {{ value: number; max?: number; label: string; sub?: string; tone?: 'indigo' | 'violet' | 'emerald' | 'amber' | 'rose'; size?: number }}
 */
export function GlassScoreRing({ value, max = 100, label, sub, tone = 'indigo', size = 160 }) {
  const pct = Math.min(max, Math.max(0, value)) / max
  const stroke = 10
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c * (1 - pct)

  const tones = {
    indigo: 'stroke-indigo-500 text-indigo-600 dark:text-indigo-300',
    violet: 'stroke-violet-500 text-violet-600 dark:text-violet-300',
    emerald: 'stroke-emerald-500 text-emerald-600 dark:text-emerald-300',
    amber: 'stroke-amber-500 text-amber-600 dark:text-amber-300',
    rose: 'stroke-rose-500 text-rose-600 dark:text-rose-300',
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90 transform">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            className="stroke-slate-200/80 dark:stroke-slate-700/80"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            className={`${tones[tone]} transition-[stroke-dashoffset] duration-1000 ease-out`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-3xl font-bold tabular-nums text-slate-900 dark:text-white">{value}</span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">/ {max}</span>
        </div>
      </div>
      <p className="mt-3 text-center font-display text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</p>
      {sub && <p className="mt-1 max-w-[14rem] text-center text-xs text-slate-500 dark:text-slate-400">{sub}</p>}
    </div>
  )
}
