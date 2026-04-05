import { motion } from 'framer-motion'
import { ArrowRight, Briefcase, LineChart, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

const fade = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-mesh">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.15),_transparent_50%)]" />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-lg">
            E
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">EmployX</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
          </Link>
          <Link to="/signup">
            <Button size="sm">Get started</Button>
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 lg:pt-20">
        <motion.div
          initial="initial"
          animate="animate"
          transition={{ staggerChildren: 0.08 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div variants={fade} className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700 shadow-sm backdrop-blur dark:border-indigo-500/30 dark:bg-slate-900/60 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            Job Recommendation System
          </motion.div>
          <motion.h1
            variants={fade}
            className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            Land your next role with{' '}
            <span className="text-gradient">precision matches</span>
          </motion.h1>
          <motion.p
            variants={fade}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400"
          >
            EmployX scores every opening against your skills so you spend time on interviews—not endless scrolling.
            Built for seekers, recruiters, and teams who care about fit.
          </motion.p>
          <motion.div variants={fade} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="gap-2">
                Create free account
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="lg">
                View demo login
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mx-auto mt-20 grid max-w-5xl gap-6 md:grid-cols-3"
        >
          {[
            {
              icon: Briefcase,
              title: 'Role-aware matches',
              body: 'Match scores from your real skill graph—not keyword stuffing.',
            },
            {
              icon: LineChart,
              title: 'Track everything',
              body: 'Applications, bookmarks, and recruiter tools in one glassmorphic hub.',
            },
            {
              icon: Sparkles,
              title: 'Feels like a product',
              body: 'Motion, dark mode, and polish that belong in a seed-round deck.',
            },
          ].map((item) => {
            const FeatureIcon = item.icon
            return (
            <motion.div
              key={item.title}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="glass rounded-2xl p-6 text-left shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-xl bg-indigo-100 p-3 dark:bg-indigo-900/40">
                <FeatureIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-300" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.body}</p>
            </motion.div>
            )
          })}
        </motion.div>
      </section>
    </div>
  )
}
