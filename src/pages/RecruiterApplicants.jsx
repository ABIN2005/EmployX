import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { ApplicantAnalysisModal } from '../components/shared/ApplicantAnalysisModal'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useAuth } from '../hooks/useAuth'
import { useData } from '../hooks/useData'

export function RecruiterApplicants() {
  const { user } = useAuth()
  const { allJobs, applicantsForJob } = useData()

  const myJobs = allJobs.filter((j) => j.recruiterId === user?.id)

  const [analysisTarget, setAnalysisTarget] = useState(null)

  const openAnalysis = (application, job) => {
    setAnalysisTarget({ application, job })
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Applicants</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          Review who applied to your roles. Open <span className="font-medium text-slate-800 dark:text-slate-200">Analyze</span>{' '}
          to see full profile details, skill match vs. the job, and recruiter-style strengths and gaps.
        </p>
      </div>

      {myJobs.length === 0 ? (
        <Card className="p-8 text-center text-slate-600 dark:text-slate-400">
          You have no job posts yet.{' '}
          <Link to="/app/recruiter/post" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            Post a job
          </Link>
        </Card>
      ) : (
        <div className="space-y-6">
          {myJobs.map((job) => {
            const apps = applicantsForJob(job.id)
            return (
              <Card key={job.id}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{job.title}</h2>
                    <p className="text-sm text-slate-500">{job.company}</p>
                  </div>
                  <Badge tone="brand">{apps.length} applicants</Badge>
                </div>
                {apps.length === 0 ? (
                  <p className="text-sm text-slate-500">No applications yet.</p>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                    {apps.map((a) => (
                      <li
                        key={a.id}
                        className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-slate-900 dark:text-white">{a.user?.name ?? 'Unknown user'}</p>
                          <p className="text-xs text-slate-500">{a.user?.email}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <Badge tone="default" className="capitalize">
                              {a.status}
                            </Badge>
                            {a.appliedAt && (
                              <span className="text-xs text-slate-500">Applied {a.appliedAt}</span>
                            )}
                          </div>
                        </div>
                        <Button type="button" size="sm" className="shrink-0" onClick={() => openAnalysis(a, job)}>
                          Analyze applicant
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            )
          })}
        </div>
      )}

      <ApplicantAnalysisModal
        open={analysisTarget != null}
        onClose={() => setAnalysisTarget(null)}
        application={analysisTarget?.application ?? null}
        job={analysisTarget?.job ?? null}
        applicant={analysisTarget?.application?.user}
      />
    </motion.div>
  )
}
