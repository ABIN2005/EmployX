import { AnimatePresence, motion } from 'framer-motion'
import { Briefcase, CalendarClock, MapPin, Sparkles, User, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useData } from '../../hooks/useData'
import { analyzeApplicantForJob } from '../../utils/applicantAnalysis'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Textarea } from '../ui/Input'

function InterviewInvitePanel({ application, job, inviteAlreadySent, sendInterviewInvite }) {
  const [inviteMessage, setInviteMessage] = useState('')

  function handleSendInterview() {
    if (!application || !job) return
    sendInterviewInvite({
      applicationId: application.id,
      jobId: job.id,
      seekerUserId: application.userId,
      jobTitle: job.title,
      companyName: job.company,
      message: inviteMessage,
    })
  }

  return (
    <div className="rounded-2xl border border-emerald-300/40 bg-gradient-to-br from-emerald-50/90 to-teal-50/50 p-5 dark:border-emerald-800/50 dark:from-emerald-950/50 dark:to-slate-900/60">
      <div className="mb-3 flex items-center gap-2">
        <CalendarClock className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden />
        <p className="font-display font-semibold text-slate-900 dark:text-white">Notify job seeker for interview</p>
      </div>
      <p className="mb-3 text-xs text-slate-600 dark:text-slate-400">
        Sends an in-app notification to this candidate and marks the application as interview. Optional note is included
        in their notification bell.
      </p>
      <Textarea
        label="Optional message to candidate"
        placeholder="e.g. We’d love to schedule a 30-min video call this week — reply with your availability."
        value={inviteMessage}
        onChange={(e) => setInviteMessage(e.target.value)}
        className="min-h-[100px] border-emerald-200/60 bg-white/70 dark:border-emerald-900/40 dark:bg-slate-950/40"
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          disabled={inviteAlreadySent}
          onClick={handleSendInterview}
          className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 shadow-md shadow-emerald-500/25 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-60"
        >
          <CalendarClock className="h-4 w-4" aria-hidden />
          {inviteAlreadySent ? 'Interview notification sent' : 'Send interview notification'}
        </Button>
        {inviteAlreadySent && (
          <Badge tone="success" className="bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200">
            Candidate notified
          </Badge>
        )}
      </div>
    </div>
  )
}

/**
 * @param {{
 *   open: boolean
 *   onClose: () => void
 *   application: { id: string; status: string; appliedAt?: string; jobId: string; userId: string } | null
 *   job: object | null
 *   applicant: object | null | undefined
 * }}
 */
export function ApplicantAnalysisModal({ open, onClose, application, job, applicant }) {
  const { user } = useAuth()
  const { applications, sendInterviewInvite, hasInterviewInviteForApplication } = useData()

  const analysis = applicant && job ? analyzeApplicantForJob(applicant, job) : null

  const liveApp = application ? applications.find((a) => a.id === application.id) : null
  const inviteAlreadySent =
    liveApp?.status === 'interview' ||
    (application ? hasInterviewInviteForApplication(application.id) : false)

  const showRecruiterActions = user?.role === 'recruiter' && application && job && applicant

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close"
            className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm dark:bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="applicant-analysis-title"
            className="fixed inset-x-4 bottom-6 top-[8vh] z-[70] mx-auto flex max-h-[90vh] max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/50 bg-white/75 shadow-2xl backdrop-blur-2xl dark:border-slate-700/80 dark:bg-slate-900/85 md:inset-x-auto md:left-1/2 md:top-1/2 md:w-full md:max-w-2xl md:-translate-x-1/2 md:-translate-y-1/2 md:max-h-[85vh]"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/40 px-6 py-4 dark:border-slate-800">
              <div>
                <p id="applicant-analysis-title" className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Applicant analysis
                </p>
                {job && (
                  <p className="mt-1 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <Briefcase className="h-4 w-4 shrink-0 text-indigo-500" aria-hidden />
                    {job.title} · {job.company}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {!applicant ? (
                <p className="text-sm text-slate-600 dark:text-slate-400">Profile data not found for this applicant.</p>
              ) : (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-white/50 bg-gradient-to-br from-white/80 to-indigo-50/40 p-5 dark:border-slate-700/60 dark:from-slate-800/80 dark:to-indigo-950/40">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-xl font-bold text-white shadow-lg">
                        {applicant.name?.charAt(0) ?? '?'}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xl font-semibold text-slate-900 dark:text-white">{applicant.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{applicant.email}</p>
                        {applicant.headline && (
                          <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200">{applicant.headline}</p>
                        )}
                        {applicant.location && (
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <MapPin className="h-3.5 w-3.5" aria-hidden />
                            {applicant.location}
                          </p>
                        )}
                      </div>
                    </div>
                    {application?.appliedAt && (
                      <p className="mt-4 text-xs text-slate-500">Applied on {application.appliedAt}</p>
                    )}
                  </div>

                  {applicant.bio && (
                    <div className="rounded-2xl border border-white/40 bg-white/45 p-4 dark:border-slate-700/50 dark:bg-slate-800/40">
                      <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        <User className="h-3.5 w-3.5" aria-hidden />
                        About
                      </p>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{applicant.bio}</p>
                    </div>
                  )}

                  {Array.isArray(applicant.skills) && applicant.skills.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Skills on profile</p>
                      <div className="flex flex-wrap gap-2">
                        {applicant.skills.map((s) => (
                          <Badge key={s} tone="default">
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {analysis && (
                    <>
                      <div className="rounded-2xl border border-indigo-200/50 bg-indigo-50/50 p-5 dark:border-indigo-500/30 dark:bg-indigo-950/40">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden />
                            <span className="font-display font-semibold text-slate-900 dark:text-white">Role match</span>
                          </div>
                          <Badge tone="brand" className="text-sm">
                            {analysis.fitLabel}
                          </Badge>
                        </div>
                        <div className="mt-4 flex items-end gap-2">
                          <span className="font-display text-4xl font-bold tabular-nums text-indigo-600 dark:text-indigo-300">
                            {analysis.matchPercent}%
                          </span>
                          <span className="pb-1 text-sm text-slate-600 dark:text-slate-400">skills vs. job posting</span>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{analysis.summary}</p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-emerald-200/40 bg-emerald-50/40 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/30">
                          <p className="mb-2 text-xs font-semibold uppercase text-emerald-800 dark:text-emerald-300">Strengths</p>
                          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                            {analysis.strengths.map((s) => (
                              <li key={s} className="flex gap-2">
                                <span className="text-emerald-600 dark:text-emerald-400">•</span>
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-2xl border border-amber-200/40 bg-amber-50/40 p-4 dark:border-amber-900/40 dark:bg-amber-950/30">
                          <p className="mb-2 text-xs font-semibold uppercase text-amber-900 dark:text-amber-200">Gaps / follow-ups</p>
                          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                            {analysis.gaps.length ? (
                              analysis.gaps.map((s) => (
                                <li key={s} className="flex gap-2">
                                  <span className="text-amber-600 dark:text-amber-400">•</span>
                                  {s}
                                </li>
                              ))
                            ) : (
                              <li className="text-slate-500">No major gaps flagged from keywords.</li>
                            )}
                          </ul>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-white/40 bg-white/40 p-3 dark:border-slate-700/50 dark:bg-slate-800/50">
                          <p className="text-xs font-medium text-slate-500">Matched job skills</p>
                          <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                            {analysis.matchedSkills.length ? analysis.matchedSkills.join(', ') : '—'}
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/40 bg-white/40 p-3 dark:border-slate-700/50 dark:bg-slate-800/50">
                          <p className="text-xs font-medium text-slate-500">Not on profile (from posting)</p>
                          <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                            {analysis.missingSkills.length ? analysis.missingSkills.join(', ') : '—'}
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {showRecruiterActions && (
                    <InterviewInvitePanel
                      key={application.id}
                      application={application}
                      job={job}
                      inviteAlreadySent={inviteAlreadySent}
                      sendInterviewInvite={sendInterviewInvite}
                    />
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/40 px-6 py-4 dark:border-slate-800">
              <Button type="button" variant="secondary" className="w-full sm:w-auto" onClick={onClose}>
                Close
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
