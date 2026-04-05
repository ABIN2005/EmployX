/**
 * @type {Array<{
 *   id: string
 *   jobId: string
 *   userId: string
 *   status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected'
 *   appliedAt: string
 * }>}
 */
export const applicationsSeed = [
  { id: 'a1', jobId: 'j1', userId: 'u1', status: 'screening', appliedAt: '2026-03-29' },
  { id: 'a2', jobId: 'j2', userId: 'u1', status: 'applied', appliedAt: '2026-03-27' },
  { id: 'a3', jobId: 'j3', userId: 'u4', status: 'interview', appliedAt: '2026-03-26' },
  { id: 'a4', jobId: 'j4', userId: 'u5', status: 'applied', appliedAt: '2026-03-24' },
]
