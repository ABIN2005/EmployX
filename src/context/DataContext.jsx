import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { applicationsSeed } from '../data/applications'
import { jobs as seedJobs } from '../data/jobs'
import { users as seedUsers } from '../data/users'
import { applyJob as applyJobApi } from '../services/mockApi'
import { loadJSON, saveJSON } from '../utils/storage'
import { useAuth } from './AuthContext'
import { useToast } from './ToastContext'

const DataContext = createContext(null)

function initialApplications() {
  return loadJSON('applications', applicationsSeed)
}

function initialBookmarks() {
  return loadJSON('bookmarks', [])
}

function initialExtraJobs() {
  return loadJSON('extra_jobs', [])
}

function initialDeletedIds() {
  return new Set(loadJSON('deleted_job_ids', []))
}

function initialNotifications() {
  return loadJSON('notifications', [])
}

export function DataProvider({ children }) {
  const { user } = useAuth()
  const { showToast } = useToast()

  const [extraJobs, setExtraJobs] = useState(initialExtraJobs)
  const [applications, setApplications] = useState(initialApplications)
  const [bookmarks, setBookmarks] = useState(initialBookmarks)
  const [deletedIds, setDeletedIds] = useState(initialDeletedIds)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [jobsLoading, setJobsLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setJobsLoading(false), 420)
    return () => clearTimeout(t)
  }, [])

  const allJobs = useMemo(() => {
    const base = [...extraJobs, ...seedJobs]
    const seen = new Set()
    const unique = []
    for (const j of base) {
      if (seen.has(j.id)) continue
      seen.add(j.id)
      unique.push(j)
    }
    return unique.filter((j) => !deletedIds.has(j.id))
  }, [extraJobs, deletedIds])

  const getAllUsers = useCallback(() => {
    const extras = loadJSON('extra_users', [])
    return [...extras, ...seedUsers].map((row) => {
      const safe = { ...row }
      delete safe.password
      return safe
    })
  }, [])

  const addJob = useCallback(
    (job) => {
      const newJob = {
        ...job,
        id: job.id || `j_${crypto.randomUUID().slice(0, 8)}`,
        postedAt: new Date().toISOString().slice(0, 10),
        recruiterId: user?.id,
      }
      const next = [newJob, ...extraJobs]
      setExtraJobs(next)
      saveJSON('extra_jobs', next)
      showToast('Job posted successfully', 'success')
      return newJob
    },
    [extraJobs, user?.id, showToast]
  )

  const updateJob = useCallback(
    (id, patch) => {
      const current = [...extraJobs, ...seedJobs].find((j) => j.id === id)
      if (!current) return
      const merged = { ...current, ...patch, id }
      const without = extraJobs.filter((j) => j.id !== id)
      const next = [merged, ...without]
      setExtraJobs(next)
      saveJSON('extra_jobs', next)
      showToast('Job updated', 'success')
    },
    [extraJobs, showToast]
  )

  const deleteJob = useCallback(
    (id) => {
      const nextExtra = extraJobs.filter((j) => j.id !== id)
      setExtraJobs(nextExtra)
      saveJSON('extra_jobs', nextExtra)
      const nextDel = new Set(deletedIds)
      nextDel.add(id)
      setDeletedIds(nextDel)
      saveJSON('deleted_job_ids', [...nextDel])
      setApplications((apps) => {
        const na = apps.filter((a) => a.jobId !== id)
        saveJSON('applications', na)
        return na
      })
      showToast('Job removed', 'info')
    },
    [deletedIds, extraJobs, showToast]
  )

  const applyToJob = useCallback(
    async (jobId) => {
      if (!user) return
      const exists = applications.some((a) => a.jobId === jobId && a.userId === user.id)
      if (exists) {
        showToast('You already applied to this role', 'info')
        return
      }
      try {
        const created = await applyJobApi({ jobId, userId: user.id })
        const next = [...applications, created]
        setApplications(next)
        saveJSON('applications', next)
        showToast('Application submitted', 'success')
        return created
      } catch (e) {
        showToast(e.message || 'Could not apply', 'error')
      }
    },
    [user, applications, showToast]
  )

  const toggleBookmark = useCallback(
    (jobId) => {
      const removing = bookmarks.includes(jobId)
      const next = removing ? bookmarks.filter((id) => id !== jobId) : [...bookmarks, jobId]
      setBookmarks(next)
      saveJSON('bookmarks', next)
      showToast(removing ? 'Removed from saved' : 'Saved job', 'success')
    },
    [bookmarks, showToast]
  )

  const myApplications = useMemo(
    () => (user ? applications.filter((a) => a.userId === user.id) : []),
    [applications, user]
  )

  const applicantsForJob = useCallback(
    (jobId) => {
      const apps = applications.filter((a) => a.jobId === jobId)
      const usersList = getAllUsers()
      return apps.map((a) => ({
        ...a,
        user: usersList.find((u) => u.id === a.userId),
      }))
    },
    [applications, getAllUsers]
  )

  const myNotifications = useMemo(() => {
    if (!user) return []
    return notifications.filter((n) => n.userId === user.id).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  }, [notifications, user])

  const unreadNotificationCount = useMemo(
    () => myNotifications.filter((n) => !n.read).length,
    [myNotifications]
  )

  const hasInterviewInviteForApplication = useCallback(
    (applicationId) =>
      notifications.some((n) => n.type === 'interview_invite' && n.applicationId === applicationId),
    [notifications]
  )

  const sendInterviewInvite = useCallback(
    ({ applicationId, jobId, seekerUserId, jobTitle, companyName, message }) => {
      if (!user || user.role !== 'recruiter') {
        showToast('Only recruiters can send interview invites', 'error')
        return false
      }
      if (hasInterviewInviteForApplication(applicationId)) {
        showToast('An interview invite was already sent for this application', 'info')
        return false
      }
      const body =
        message?.trim() ||
        `${companyName} would like to schedule an interview with you for the ${jobTitle} role. Check your email for next steps or reply through EmployX.`
      const notif = {
        id: `n_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        userId: seekerUserId,
        type: 'interview_invite',
        title: `Interview invitation · ${jobTitle}`,
        body,
        jobId,
        applicationId,
        recruiterId: user.id,
        recruiterName: user.name,
        companyName,
        createdAt: new Date().toISOString(),
        read: false,
      }
      setNotifications((prev) => {
        const next = [notif, ...prev]
        saveJSON('notifications', next)
        return next
      })
      setApplications((apps) => {
        const next = apps.map((a) => (a.id === applicationId ? { ...a, status: 'interview' } : a))
        saveJSON('applications', next)
        return next
      })
      showToast('Interview notification sent to the candidate', 'success')
      return true
    },
    [user, showToast, hasInterviewInviteForApplication]
  )

  const markNotificationRead = useCallback((notificationId) => {
    setNotifications((prev) => {
      const next = prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
      saveJSON('notifications', next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      allJobs,
      jobsLoading,
      extraJobs,
      applications,
      bookmarks,
      myApplications,
      addJob,
      updateJob,
      deleteJob,
      applyToJob,
      toggleBookmark,
      applicantsForJob,
      getAllUsers,
      notifications,
      myNotifications,
      unreadNotificationCount,
      sendInterviewInvite,
      markNotificationRead,
      hasInterviewInviteForApplication,
    }),
    [
      allJobs,
      jobsLoading,
      extraJobs,
      applications,
      bookmarks,
      myApplications,
      addJob,
      updateJob,
      deleteJob,
      applyToJob,
      toggleBookmark,
      applicantsForJob,
      getAllUsers,
      notifications,
      myNotifications,
      unreadNotificationCount,
      sendInterviewInvite,
      markNotificationRead,
      hasInterviewInviteForApplication,
    ]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
