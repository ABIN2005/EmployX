import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input, Textarea } from '../components/ui/Input'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'

export function Signup() {
  const { signup, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('jobseeker')
  const [skills, setSkills] = useState('React, Node.js')
  const [headline, setHeadline] = useState('')
  const [location, setLocation] = useState('')
  const [bio, setBio] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) navigate('/app/dashboard', { replace: true })
  }, [isAuthenticated, navigate])

  async function onSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await signup({
        name,
        email,
        password,
        role,
        skills: skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        headline,
        location,
        bio,
      })
      showToast('Account created', 'success')
      navigate('/app/dashboard', { replace: true })
    } catch (err) {
      showToast(err.message || 'Could not sign up', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-mesh px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <Link to="/" className="font-display text-xl font-bold text-slate-900 dark:text-white">
            EmployX
          </Link>
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">Create account</h1>
        </div>
        <Card>
          <form onSubmit={onSubmit} className="space-y-4">
            <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Role</label>
            <div className="grid grid-cols-3 gap-2">
              {['jobseeker', 'recruiter', 'admin'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold capitalize transition ${
                    role === r
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-white/80 dark:border-slate-700 dark:bg-slate-900/60'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <Input
              label="Skills (comma-separated)"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
            <Input label="Headline" value={headline} onChange={(e) => setHeadline(e.target.value)} />
            <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            <Textarea label="Bio (optional)" value={bio} onChange={(e) => setBio(e.target.value)} />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating…' : 'Sign up'}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              Log in
            </Link>
          </p>
        </Card>
      </motion.div>
    </div>
  )
}
