import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { useData } from '../hooks/useData'

export function Admin() {
  const { getAllUsers, allJobs, applications } = useData()
  const users = getAllUsers()

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-900/40">
          <Shield className="h-7 w-7 text-indigo-600 dark:text-indigo-300" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Admin console</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage users and jobs (UI-only mock)</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Users</h2>
          <p className="mb-4 text-xs text-slate-500">{users.length} records</p>
          <ul className="max-h-80 space-y-2 overflow-auto">
            {users.map((u) => (
              <li
                key={u.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2 dark:border-slate-800"
              >
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{u.name}</p>
                  <p className="text-xs text-slate-500">{u.email}</p>
                </div>
                <Badge tone="default" className="capitalize">
                  {u.role}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Jobs</h2>
          <p className="mb-4 text-xs text-slate-500">{allJobs.length} open listings</p>
          <ul className="max-h-80 space-y-2 overflow-auto">
            {allJobs.map((j) => (
              <li
                key={j.id}
                className="rounded-xl border border-slate-100 px-3 py-2 dark:border-slate-800"
              >
                <p className="font-medium text-slate-900 dark:text-white">{j.title}</p>
                <p className="text-xs text-slate-500">{j.company}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Applications</h2>
        <p className="mb-4 text-xs text-slate-500">{applications.length} total</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="pb-2 pr-4 font-medium text-slate-500">App ID</th>
                <th className="pb-2 pr-4 font-medium text-slate-500">Job</th>
                <th className="pb-2 pr-4 font-medium text-slate-500">User</th>
                <th className="pb-2 font-medium text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((a) => (
                <tr key={a.id} className="border-b border-slate-100 dark:border-slate-800/80">
                  <td className="py-2 pr-4 font-mono text-xs text-slate-600">{a.id}</td>
                  <td className="py-2 pr-4 text-slate-800 dark:text-slate-200">{a.jobId}</td>
                  <td className="py-2 pr-4 text-slate-800 dark:text-slate-200">{a.userId}</td>
                  <td className="py-2 capitalize text-slate-600 dark:text-slate-400">{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  )
}
