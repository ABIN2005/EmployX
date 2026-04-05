export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`glass rounded-2xl border border-white/50 p-6 shadow-sm dark:border-slate-700/80 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className = '', children }) {
  return <div className={`mb-4 ${className}`}>{children}</div>
}

export function CardTitle({ className = '', children }) {
  return (
    <h3 className={`font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white ${className}`}>
      {children}
    </h3>
  )
}
