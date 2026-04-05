import { motion } from 'framer-motion'
import { Briefcase, LineChart, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { JobCard } from '../components/shared/JobCard'
import { StatChart } from '../components/shared/StatChart'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { JobCardSkeleton } from '../components/ui/Skeleton'
import { useAuth } from '../hooks/useAuth'
import { useData } from '../hooks/useData'
import { sortByMatchDesc, withMatchScores } from '../utils/recommendation'

export function Dashboard() {
  const { user } = useAuth()
  const {
    allJobs,
    jobsLoading,
    bookmarks,
    toggleBookmark,
    myApplications,
    applicantsForJob,
    applications,
    getAllUsers,
  } = useData()

  if (!user) return null

  if (user.role === 'admin') {
    const totalUsers = getAllUsers().length
    return (
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Admin overview</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">Platform snapshot (dummy metrics)</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Active users', value: totalUsers, icon: Users },
            { label: 'Open jobs', value: allJobs.length, icon: Briefcase },
            { label: 'Applications', value: applications.length, icon: LineChart },
            { label: 'Match rate', value: '94%', icon: Sparkles },
          ].map((s) => (
            <Card key={s.label} className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{s.label}</p>
                  <p className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">{s.value}</p>
                </div>
                <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-900/40">
                  <s.icon className="h-6 w-6 text-indigo-600 dark:text-indigo-300" />
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <StatChart />
          <Card>
            <CardHeader>
              <CardTitle>Quick actions</CardTitle>
            </CardHeader>
            <div className="flex flex-wrap gap-3">
              <Link to="/app/admin">
                <Button>Open admin console</Button>
              </Link>
              <Link to="/app/jobs">
                <Button variant="secondary">Browse jobs</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  if (user.role === 'recruiter') {
    const myJobs = allJobs.filter((j) => j.recruiterId === user.id)
    return (
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Recruiter hub</h1>
            <p className="mt-1 text-slate-600 dark:text-slate-400">Post roles and review applicants</p>
          </div>
          <Link to="/app/recruiter/post">
            <Button>Post new job</Button>
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <p className="text-xs font-medium uppercase text-slate-500">Your listings</p>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{myJobs.length}</p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-medium uppercase text-slate-500">Total applicants</p>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              {myJobs.reduce((acc, j) => acc + applicantsForJob(j.id).length, 0)}
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-medium uppercase text-slate-500">Avg. time to apply</p>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">1.2d</p>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Your jobs</CardTitle>
          </CardHeader>
          {jobsLoading ? (
            <div className="space-y-4">
              <JobCardSkeleton />
            </div>
          ) : myJobs.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-400">No jobs yet. Post your first role.</p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {myJobs.map((j) => (
                <li key={j.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{j.title}</p>
                    <p className="text-sm text-slate-500">{j.company}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone="brand">{applicantsForJob(j.id).length} applicants</Badge>
                    <Link to={`/app/jobs/${j.id}`}>
                      <Button size="sm" variant="secondary">
                        View
                      </Button>
                    </Link>
                    <Link to={`/app/recruiter/post?edit=${j.id}`}>
                      <Button size="sm" variant="ghost">
                        Edit
                      </Button>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    )
  }

  const scored = sortByMatchDesc(withMatchScores(allJobs, user.skills || []))
  const recommended = scored.slice(0, 4)

  return (
    <div className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-2xl font-bold text-white shadow-lg">
              {user.name?.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">Your profile</p>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{user.name}</h1>
              <p className="mt-1 text-slate-600 dark:text-slate-400">{user.headline}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(user.skills || []).slice(0, 6).map((s) => (
                  <Badge key={s} tone="default">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/50 p-4 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Applications</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{myApplications.length}</p>
            </div>
            <div className="rounded-2xl bg-white/50 p-4 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Saved</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{bookmarks.length}</p>
            </div>
            <div className="rounded-2xl bg-white/50 p-4 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Top match</p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {recommended[0]?.matchPercent ?? 0}%
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Recommended for you</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">Sorted by skill match</p>
          </div>
          <Link to="/app/jobs">
            <Button variant="secondary" size="sm">
              See all jobs
            </Button>
          </Link>
        </div>
        {jobsLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            <JobCardSkeleton />
            <JobCardSkeleton />
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {recommended.map((job, i) => (
              <JobCard
                key={job.id}
                job={job}
                matchPercent={job.matchPercent}
                bookmarked={bookmarks.includes(job.id)}
                onBookmark={toggleBookmark}
                delay={i * 0.05}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
