import { jobs as seedJobs } from '../data/jobs'
import { users as seedUsers } from '../data/users'

const delay = (ms = 450) => new Promise((r) => setTimeout(r, ms))

/**
 * @param {typeof seedJobs} extraJobs
 */
export async function getJobs(extraJobs = []) {
  await delay(380)
  return [...extraJobs, ...seedJobs]
}

/**
 * @param {string} userId
 * @param {typeof seedUsers} extraUsers
 */
export async function getUser(userId, extraUsers = []) {
  await delay(320)
  const all = [...extraUsers, ...seedUsers]
  const user = all.find((u) => u.id === userId)
  if (!user) throw new Error('User not found')
  const { password: _, ...safe } = user
  return safe
}

/**
 * @param {string} email
 * @param {string} password
 * @param {typeof seedUsers} extraUsers
 */
export async function loginUser(email, password, extraUsers = []) {
  await delay(520)
  const all = [...extraUsers, ...seedUsers]
  const found = all.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  )
  if (!found) throw new Error('Invalid email or password')
  const { password: _, ...safe } = found
  return safe
}

/**
 * @param {{ jobId: string; userId: string }} payload
 */
export async function applyJob(payload) {
  await delay(480)
  return {
    id: `app_${Date.now()}`,
    jobId: payload.jobId,
    userId: payload.userId,
    status: 'applied',
    appliedAt: new Date().toISOString().slice(0, 10),
  }
}
