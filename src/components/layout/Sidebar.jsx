import { AnimatePresence, motion } from 'framer-motion'
import {
  Briefcase,
  ClipboardList,
  FileScan,
  Home,
  LayoutDashboard,
  LogOut,
  Search,
  Shield,
  UserCircle,
  Users,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const seekerLinks = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/jobs', label: 'Explore jobs', icon: Search },
  { to: '/app/resume-analyzer', label: 'Resume analyzer', icon: FileScan },
  { to: '/app/applications', label: 'Applications', icon: ClipboardList },
  { to: '/app/profile', label: 'Profile', icon: UserCircle },
]

const recruiterLinks = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/jobs', label: 'Jobs', icon: Briefcase },
  { to: '/app/resume-analyzer', label: 'Resume analyzer', icon: FileScan },
  { to: '/app/recruiter/post', label: 'Post job', icon: Home },
  { to: '/app/profile', label: 'Profile', icon: UserCircle },
]

const adminLinks = [
  { to: '/app/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/app/resume-analyzer', label: 'Resume analyzer', icon: FileScan },
  { to: '/app/admin', label: 'Admin console', icon: Shield },
  { to: '/app/profile', label: 'Profile', icon: UserCircle },
]

function linksForRole(role) {
  if (role === 'recruiter') return recruiterLinks
  if (role === 'admin') return adminLinks
  return seekerLinks
}

export function Sidebar({ mobileOpen, onClose }) {
  const { user, logout } = useAuth()
  const links = linksForRole(user?.role)

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-4 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-lg font-bold text-white shadow-lg shadow-indigo-500/30">
          E
        </div>
        <div>
          <p className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">EmployX</p>
          <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {links.map((link) => {
          const NavIcon = link.icon
          return (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => onClose?.()}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`
              }
            >
              <NavIcon className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
              {link.label}
            </NavLink>
          )
        })}
        {user?.role === 'recruiter' && (
          <NavLink
            to="/app/recruiter/applicants"
            onClick={() => onClose?.()}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`
            }
          >
            <Users className="h-5 w-5 shrink-0" aria-hidden />
            Applicants
          </NavLink>
        )}
      </nav>
      <div className="border-t border-slate-200/80 p-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => {
            logout()
            onClose?.()
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
        >
          <LogOut className="h-5 w-5" aria-hidden />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-white/50 bg-white/40 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/40 lg:fixed lg:inset-y-0 lg:z-30 lg:flex lg:flex-col">
        {content}
      </aside>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
              aria-label="Close menu"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-white/50 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
