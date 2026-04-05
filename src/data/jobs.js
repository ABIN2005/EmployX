/**
 * @type {Array<{
 *   id: string
 *   title: string
 *   company: string
 *   location: string
 *   skills: string[]
 *   experience: string
 *   salary: string
 *   description: string
 *   recruiterId?: string
 *   postedAt?: string
 * }>}
 *
 * Seed listings use recruiterId `u2` (demo recruiter Maya — recruiter@employx.demo) so applications show in the recruiter UI.
 */
export const jobs = [
  {
    id: 'j1',
    title: 'Senior Frontend Engineer',
    company: 'Nova Labs',
    location: 'Remote · APAC',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Web Performance', 'GraphQL'],
    experience: '4–6 years',
    salary: '₹28–38 LPA',
    description:
      'Lead our design-system-driven web apps. You will partner with design and ship accessible, blazing-fast experiences. Experience with Vite, testing, and CI/CD is a plus.',
    recruiterId: 'u2',
    postedAt: '2026-03-28',
  },
  {
    id: 'j2',
    title: 'Full Stack Developer',
    company: 'CloudForge',
    location: 'Bengaluru · Hybrid',
    skills: ['Node.js', 'React', 'MongoDB', 'REST APIs', 'Docker'],
    experience: '2–4 years',
    salary: '₹18–26 LPA',
    description:
      'Build customer-facing dashboards and internal tools. Own features end-to-end from schema design to polished UI.',
    recruiterId: 'u2',
    postedAt: '2026-03-25',
  },
  {
    id: 'j3',
    title: 'Data Analyst',
    company: 'MetricPulse',
    location: 'Remote',
    skills: ['SQL', 'Python', 'Power BI', 'Statistics', 'Excel'],
    experience: '1–3 years',
    salary: '₹10–16 LPA',
    description:
      'Analyze funnel metrics, build executive dashboards, and partner with product on experimentation.',
    recruiterId: 'u2',
    postedAt: '2026-03-22',
  },
  {
    id: 'j4',
    title: 'Product Designer',
    company: 'Studio North',
    location: 'Mumbai · Hybrid',
    skills: ['Figma', 'Prototyping', 'Design Systems', 'User Research'],
    experience: '3–5 years',
    salary: '₹16–24 LPA',
    description:
      'Shape the next generation of hiring tools. Strong portfolio showing complex workflows and motion.',
    recruiterId: 'u2',
    postedAt: '2026-03-20',
  },
  {
    id: 'j5',
    title: 'Backend Engineer (Go)',
    company: 'StreamGrid',
    location: 'Pune',
    skills: ['Go', 'PostgreSQL', 'Kafka', 'Kubernetes', 'Microservices'],
    experience: '3–6 years',
    salary: '₹22–32 LPA',
    description:
      'Design resilient APIs and event pipelines at scale. Prior experience with high-throughput systems preferred.',
    recruiterId: 'u2',
    postedAt: '2026-03-18',
  },
  {
    id: 'j6',
    title: 'React Native Engineer',
    company: 'PocketPay',
    location: 'Remote · India',
    skills: ['React Native', 'TypeScript', 'Redux', 'Jest', 'CI/CD'],
    experience: '2–5 years',
    salary: '₹20–30 LPA',
    description:
      'Ship mobile features millions rely on. Work closely with design and native teams on performance.',
    recruiterId: 'u2',
    postedAt: '2026-03-15',
  },
  {
    id: 'j7',
    title: 'DevOps Engineer',
    company: 'InfraOne',
    location: 'Hyderabad',
    skills: ['AWS', 'Docker', 'Terraform', 'Kubernetes', 'Linux'],
    experience: '3–5 years',
    salary: '₹18–28 LPA',
    description:
      'Automate deployments, improve observability, and help teams ship safely with guardrails.',
    recruiterId: 'u2',
    postedAt: '2026-03-12',
  },
  {
    id: 'j8',
    title: 'ML Engineer',
    company: 'RankAI',
    location: 'Bengaluru',
    skills: ['Python', 'PyTorch', 'NLP', 'SQL', 'MLOps'],
    experience: '2–4 years',
    salary: '₹24–36 LPA',
    description:
      'Improve recommendation quality and ranking models. Collaborate with product on offline/online metrics.',
    recruiterId: 'u2',
    postedAt: '2026-03-10',
  },
  {
    id: 'j9',
    title: 'Technical Writer',
    company: 'DevDocs Co.',
    location: 'Remote',
    skills: ['Documentation', 'APIs', 'Markdown', 'Developer Tools'],
    experience: '2+ years',
    salary: '₹12–18 LPA',
    description:
      'Make our APIs delightful to integrate with. Experience with OpenAPI and developer portals is ideal.',
    recruiterId: 'u2',
    postedAt: '2026-03-08',
  },
  {
    id: 'j10',
    title: 'Engineering Manager',
    company: 'Nova Labs',
    location: 'Singapore · Hybrid',
    skills: ['Leadership', 'React', 'Node.js', 'Hiring', 'Roadmaps'],
    experience: '8+ years',
    salary: 'Competitive + equity',
    description:
      'Lead a cross-functional squad. Balance delivery with mentorship and stakeholder alignment.',
    recruiterId: 'u2',
    postedAt: '2026-04-01',
  },
]
