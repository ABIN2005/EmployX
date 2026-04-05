import { AnimatePresence, motion } from 'framer-motion'
import { Bell, CalendarClock, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useData } from '../../hooks/useData'

function formatTime(iso) {
  if (!iso) return ''
  try {
    const d = new Date(iso)
    const now = new Date()
    const diffMs = now - d
    const diffH = Math.floor(diffMs / 3600000)
    if (diffH < 1) return 'Just now'
    if (diffH < 24) return `${diffH}h ago`
    const diffD = Math.floor(diffH / 24)
    if (diffD < 7) return `${diffD}d ago`
    return d.toLocaleDateString()
  } catch {
    return ''
  }
}

export function NotificationDropdown() {
  const { user } = useAuth()
  const { myNotifications, unreadNotificationCount, markNotificationRead } = useData()
  const [open, setOpen] = useState(false)

  const isRecruiter = user?.role === 'recruiter'
  const showInbox = !isRecruiter

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        {showInbox && unreadNotificationCount > 0 && (
          <span className="absolute right-1 top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
            {unreadNotificationCount > 9 ? '9+' : unreadNotificationCount}
          </span>
        )}
        {(!showInbox || unreadNotificationCount === 0) && (
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-indigo-500/40 ring-2 ring-white dark:ring-slate-900" />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <>
            <button
              type="button"
              className="fixed inset-0 z-40 cursor-default"
              aria-label="Close notifications"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-white/60 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95"
            >
              <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">Notifications</p>
                <p className="text-xs text-slate-500">
                  {isRecruiter
                    ? 'Interview invites are sent from Applicants → Analyze'
                    : 'Messages from recruiters about your applications'}
                </p>
              </div>
              <ul className="max-h-80 divide-y divide-slate-100 overflow-auto dark:divide-slate-800">
                {isRecruiter && (
                  <li className="px-4 py-6 text-center text-xs leading-relaxed text-slate-500">
                    Open <strong className="text-slate-700 dark:text-slate-300">Applicants</strong>, choose a candidate,
                    then <strong className="text-slate-700 dark:text-slate-300">Analyze applicant</strong> and use{' '}
                    <strong className="text-slate-700 dark:text-slate-300">Notify for interview</strong> to message them.
                  </li>
                )}
                {showInbox && myNotifications.length === 0 && (
                  <li className="px-4 py-8 text-center text-sm text-slate-500">No notifications yet</li>
                )}
                {showInbox &&
                  myNotifications.map((n) => (
                    <li key={n.id}>
                      <Link
                        to={n.jobId ? `/app/jobs/${n.jobId}` : '/app/applications'}
                        className={`flex gap-3 px-4 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/80 ${
                          !n.read ? 'bg-indigo-50/50 dark:bg-indigo-950/30' : ''
                        }`}
                        onClick={() => {
                          if (!n.read) markNotificationRead(n.id)
                          setOpen(false)
                        }}
                      >
                        <div className="mt-0.5 rounded-lg bg-emerald-100 p-2 dark:bg-emerald-900/40">
                          {n.type === 'interview_invite' ? (
                            <CalendarClock className="h-4 w-4 text-emerald-700 dark:text-emerald-300" />
                          ) : (
                            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-300" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{n.title}</p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">{n.body}</p>
                          {n.recruiterName && (
                            <p className="mt-1 text-[10px] text-slate-500">From {n.recruiterName}</p>
                          )}
                          <p className="mt-1 text-[10px] uppercase tracking-wide text-slate-400">
                            {formatTime(n.createdAt)}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
