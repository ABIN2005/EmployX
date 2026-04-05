/**
 * match % = (matching skills / total job skills) * 100
 * @param {string[]} userSkills
 * @param {string[]} jobSkills
 * @returns {number} 0–100 rounded
 */
export function computeMatchPercent(userSkills = [], jobSkills = []) {
  if (!jobSkills.length) return 0
  const userSet = new Set(userSkills.map((s) => s.toLowerCase().trim()))
  let matches = 0
  for (const skill of jobSkills) {
    if (userSet.has(skill.toLowerCase().trim())) matches++
  }
  return Math.round((matches / jobSkills.length) * 100)
}

/**
 * @template T
 * @param {T[]} jobs
 * @param {string[]} userSkills
 * @returns {Array<T & { matchPercent: number }>}
 */
export function withMatchScores(jobs, userSkills) {
  return jobs.map((job) => ({
    ...job,
    matchPercent: computeMatchPercent(userSkills, job.skills),
  }))
}

/**
 * @template T
 * @param {Array<T & { matchPercent: number }>} jobs
 */
export function sortByMatchDesc(jobs) {
  return [...jobs].sort((a, b) => b.matchPercent - a.matchPercent)
}
