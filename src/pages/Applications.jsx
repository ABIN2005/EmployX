import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { useData } from '../hooks/useData'

export function Applications() {
  const { myApplications, allJobs } = useData()

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Your applications</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Track status across every role</p>
      </div>

      <Card>
        {myApplications.length === 0 ? (
          <p className="text-center text-slate-600 dark:text-slate-400">
            No applications yet.{' '}
            <Link to="/app/jobs" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              Explore jobs
            </Link>
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {myApplications.map((a) => {
              const job = allJobs.find((j) => j.id === a.jobId)
              return (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{job?.title ?? a.jobId}</p>
                    <p className="text-sm text-slate-500">{job?.company}</p>
                    <p className="mt-1 text-xs text-slate-400">Applied {a.appliedAt}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone="brand" className="capitalize">
                      {a.status}
                    </Badge>
                    {job && (
                      <Link
                        to={`/app/jobs/${job.id}`}
                        className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        View job
                      </Link>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </Card>
    </motion.div>
  )
}
