import { motion } from 'framer-motion'
import { ArrowLeft, Bookmark, MapPin, Send } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { MatchBadge } from '../components/shared/MatchBadge'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useAuth } from '../hooks/useAuth'
import { useData } from '../hooks/useData'
import { computeMatchPercent } from '../utils/recommendation'

export function JobDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { allJobs, bookmarks, toggleBookmark, applyToJob, deleteJob } = useData()

  const job = allJobs.find((j) => j.id === id)
  const matchPercent = user?.role === 'jobseeker' ? computeMatchPercent(user.skills || [], job?.skills || []) : null

  if (!job) {
    return (
      <Card className="p-10 text-center">
        <p className="text-slate-600 dark:text-slate-400">Job not found.</p>
        <Link to="/app/jobs" className="mt-4 inline-block text-indigo-600 hover:underline dark:text-indigo-400">
          Back to jobs
        </Link>
      </Card>
    )
  }

  const canManage = user?.role === 'recruiter' && (job.recruiterId === user.id || job.recruiterId === 'u2')
  const bookmarked = bookmarks.includes(job.id)

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/app/jobs"
        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
      >
        <ArrowLeft className="h-4 w-4" />
        All jobs
      </Link>

      <Card className="p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">{job.title}</h1>
            <p className="mt-1 text-lg font-medium text-slate-700 dark:text-slate-300">{job.company}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <MapPin className="h-4 w-4" />
              {job.location}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {matchPercent != null && <MatchBadge percent={matchPercent} />}
              <Badge tone="default">{job.experience}</Badge>
              <Badge tone="brand">{job.salary}</Badge>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={() => toggleBookmark(job.id)}>
              <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-indigo-500 text-indigo-500' : ''}`} />
              {bookmarked ? 'Saved' : 'Save'}
            </Button>
            {user?.role === 'jobseeker' && (
              <Button type="button" onClick={() => applyToJob(job.id)} className="gap-2">
                <Send className="h-4 w-4" />
                Apply now
              </Button>
            )}
            {canManage && (
              <Button type="button" variant="danger" onClick={() => deleteJob(job.id)}>
                Delete listing
              </Button>
            )}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {job.skills.map((s) => (
            <Badge key={s} tone="default">
              {s}
            </Badge>
          ))}
        </div>
        <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">About the role</h3>
          <p className="text-slate-600 dark:text-slate-400">{job.description}</p>
        </div>
      </Card>
    </motion.div>
  )
}
