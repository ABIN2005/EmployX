import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FilterBar } from '../components/shared/FilterBar'
import { JobCard } from '../components/shared/JobCard'
import { JobCardSkeleton } from '../components/ui/Skeleton'
import { useAuth } from '../hooks/useAuth'
import { useData } from '../hooks/useData'
import { computeMatchPercent, sortByMatchDesc, withMatchScores } from '../utils/recommendation'

export function Jobs() {
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const { allJobs, jobsLoading, bookmarks, toggleBookmark } = useData()

  const query = searchParams.get('q') ?? ''
  const setQuery = (v) => {
    const next = new URLSearchParams(searchParams)
    if (v) next.set('q', v)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }
  const [locFilter, setLocFilter] = useState('')
  const [minMatch, setMinMatch] = useState(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = allJobs.map((job) => ({
      ...job,
      matchPercent: user?.role === 'jobseeker' ? computeMatchPercent(user.skills || [], job.skills) : null,
    }))

    if (user?.role === 'jobseeker') {
      list = sortByMatchDesc(withMatchScores(allJobs, user.skills || []))
    }

    return list.filter((job) => {
      const hay = `${job.title} ${job.company} ${job.skills.join(' ')}`.toLowerCase()
      const locOk = !locFilter.trim() || job.location.toLowerCase().includes(locFilter.trim().toLowerCase())
      const qOk = !q || hay.includes(q)
      const m = job.matchPercent ?? 100
      const matchOk = user?.role !== 'jobseeker' || m >= minMatch
      return locOk && qOk && matchOk
    })
  }, [allJobs, query, locFilter, minMatch, user])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Explore roles</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          {user?.role === 'jobseeker'
            ? 'Jobs are ranked by your skill match score.'
            : 'Search and filter open positions across the network.'}
        </p>
      </div>

      <FilterBar
        query={query}
        onQueryChange={(v) => setQuery(v)}
        location={locFilter}
        onLocationChange={setLocFilter}
        minMatch={minMatch}
        onMinMatchChange={setMinMatch}
        showMinMatch={user?.role === 'jobseeker'}
      />

      {jobsLoading ? (
        <div className="grid gap-4">
          <JobCardSkeleton />
          <JobCardSkeleton />
          <JobCardSkeleton />
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((job, i) => (
            <JobCard
              key={job.id}
              job={job}
              matchPercent={job.matchPercent ?? undefined}
              showMatch={user?.role === 'jobseeker'}
              bookmarked={bookmarks.includes(job.id)}
              onBookmark={toggleBookmark}
              delay={Math.min(i * 0.03, 0.3)}
            />
          ))}
          {filtered.length === 0 && (
            <p className="rounded-2xl border border-dashed border-slate-200 py-16 text-center text-slate-500 dark:border-slate-700">
              No jobs match your filters. Try lowering the match threshold or clearing search.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
