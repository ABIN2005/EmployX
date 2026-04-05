/** @typedef {'jobseeker' | 'recruiter' | 'admin'} UserRole */

/**
 * Dummy users — passwords are for mock login only (demo: demo123)
 * @type {Array<{
 *   id: string
 *   email: string
 *   password: string
 *   name: string
 *   role: UserRole
 *   avatar?: string
 *   headline?: string
 *   location?: string
 *   skills: string[]
 *   bio?: string
 *   company?: string
 *   experience?: string
 * }>}
 */
export const users = [
  {
    id: 'u1',
    email: 'alex@employx.demo',
    password: 'demo123',
    name: 'Alex Rivera',
    role: 'jobseeker',
    headline: 'Full-stack developer · Open to remote',
    location: 'Bengaluru, India',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
    bio: 'Product-minded engineer focused on polished UX and scalable APIs.',
  },
  {
    id: 'u2',
    email: 'recruiter@employx.demo',
    password: 'demo123',
    name: 'Maya Chen',
    role: 'recruiter',
    headline: 'Talent Partner @ Nova Labs',
    location: 'Singapore',
    company: 'Nova Labs',
    skills: ['Hiring', 'Employer Branding'],
    bio: 'Building high-trust teams across APAC.',
  },
  {
    id: 'u3',
    email: 'admin@employx.demo',
    password: 'demo123',
    name: 'Jordan Blake',
    role: 'admin',
    headline: 'Platform Operations',
    location: 'Remote',
    skills: ['Operations', 'Analytics'],
    bio: 'Keeping EmployX safe and fast for everyone.',
  },
  {
    id: 'u4',
    email: 'sam@employx.demo',
    password: 'demo123',
    name: 'Sam Okonkwo',
    role: 'jobseeker',
    headline: 'Data analyst · SQL & visualization',
    location: 'Lagos, Nigeria',
    skills: ['Python', 'SQL', 'Power BI', 'Statistics'],
    bio: 'Turning messy data into decisions stakeholders love.',
  },
  {
    id: 'u5',
    email: 'priya@employx.demo',
    password: 'demo123',
    name: 'Priya Sharma',
    role: 'jobseeker',
    headline: 'UI/UX Designer',
    location: 'Mumbai, India',
    skills: ['Figma', 'Prototyping', 'Design Systems', 'React'],
    bio: 'Crafting accessible interfaces with motion and clarity.',
  },
]
