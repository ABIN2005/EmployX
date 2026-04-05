import { computeMatchPercent } from './recommendation'

/**
 * Recruiter-facing analysis for a candidate vs a specific job (deterministic, mock).
 * @param {object | undefined} user
 * @param {object | undefined} job
 */
export function analyzeApplicantForJob(user, job) {
  if (!job) {
    return {
      matchPercent: 0,
      matchedSkills: [],
      missingSkills: [],
      strengths: [],
      gaps: [],
      summary: 'Job data unavailable.',
      fitLabel: 'Unknown',
    }
  }

  const skills = user?.skills ?? []
  const jobSkills = job.skills ?? []
  const matchPercent = computeMatchPercent(skills, jobSkills)

  const userLower = new Set(skills.map((s) => s.toLowerCase().trim()))
  const matchedSkills = []
  const missingSkills = []
  for (const js of jobSkills) {
    const jl = js.toLowerCase().trim()
    if (userLower.has(jl)) matchedSkills.push(js)
    else missingSkills.push(js)
  }

  const strengths = []
  const gaps = []

  if (matchPercent >= 70) strengths.push('Strong overlap with required skills for this role.')
  else if (matchPercent >= 40) strengths.push('Partial skill match — worth a screening conversation.')
  else strengths.push('Limited direct overlap — probe transferable experience in interview.')

  if (user?.headline && job.title && user.headline.toLowerCase().includes(job.title.split(' ')[0]?.toLowerCase())) {
    strengths.push('Headline aligns with the role title.')
  }
  if ((user?.bio?.length ?? 0) > 40) {
    strengths.push('Candidate provided a profile summary — review for culture & impact.')
  } else {
    gaps.push('Short or missing bio — consider asking for more context.')
  }

  if (missingSkills.length > 0) {
    gaps.push(`Missing listed skills: ${missingSkills.slice(0, 4).join(', ')}${missingSkills.length > 4 ? '…' : ''}`)
  }
  if (matchPercent < 50) {
    gaps.push('Skill match is below half — validate adjacent tools and seniority.')
  }

  const fitLabel =
    matchPercent >= 75 ? 'Strong fit' : matchPercent >= 50 ? 'Moderate fit' : matchPercent >= 30 ? 'Stretch fit' : 'Low overlap'

  const summary = buildSummary({ user, job, matchPercent, matchedSkills, missingSkills })

  return {
    matchPercent,
    matchedSkills,
    missingSkills,
    strengths,
    gaps,
    summary,
    fitLabel,
  }
}

function buildSummary({ user, job, matchPercent, matchedSkills, missingSkills }) {
  const name = user?.name ?? 'This candidate'
  const role = job.title
  return `${name} matches ${matchPercent}% of the listed skills for ${role}. ${
    matchedSkills.length
      ? `Aligned areas include ${matchedSkills.slice(0, 3).join(', ')}${matchedSkills.length > 3 ? ', and more' : ''}.`
      : 'Review adjacent experience outside the keyword list.'
  } ${
    missingSkills.length
      ? `Gaps to explore: ${missingSkills.slice(0, 3).join(', ')}${missingSkills.length > 3 ? '…' : ''}.`
      : 'No obvious skill gaps from the posting.'
  }`
}
