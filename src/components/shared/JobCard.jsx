import { motion } from 'framer-motion'
import { Bookmark, MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { MatchBadge } from './MatchBadge'

export function JobCard({
  job,
  matchPercent,
  bookmarked,
  onBookmark,
  showMatch = true,
  delay = 0,
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/60 p-5 shadow-sm backdrop-blur-xl transition-shadow duration-300 hover:border-indigo-200/80 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-700/80 dark:bg-slate-900/50 dark:hover:border-indigo-500/40"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-violet-500/0 to-fuchsia-500/0 opacity-0 transition-opacity duration-300 group-hover:from-indigo-500/5 group-hover:via-violet-500/5 group-hover:to-fuchsia-500/5 group-hover:opacity-100" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Link to={`/app/jobs/${job.id}`} className="font-display text-lg font-semibold text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-300">
              {job.title}
            </Link>
            {showMatch && matchPercent != null && <MatchBadge percent={matchPercent} />}
          </div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{job.company}</p>
          <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {job.location}
          </p>
          <div className="flex flex-wrap gap-2">
            {job.skills.slice(0, 5).map((s) => (
              <Badge key={s} tone="default" className="font-normal">
                {s}
              </Badge>
            ))}
            {job.skills.length > 5 && (
              <span className="text-xs text-slate-500">+{job.skills.length - 5} more</span>
            )}
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden />
              {job.experience}
            </span>
            <span className="font-medium text-indigo-600 dark:text-indigo-400">{job.salary}</span>
          </div>
        </div>
        <div className="flex shrink-0 flex-row gap-2 sm:flex-col">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="border-0"
            onClick={() => onBookmark?.(job.id)}
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark job'}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-indigo-500 text-indigo-500' : ''}`} />
          </Button>
          <Link to={`/app/jobs/${job.id}`}>
            <Button size="sm" className="w-full whitespace-nowrap">
              View role
            </Button>
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
