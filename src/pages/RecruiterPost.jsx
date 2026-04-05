import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input, Textarea } from '../components/ui/Input'
import { useAuth } from '../hooks/useAuth'
import { useData } from '../hooks/useData'

function RecruiterPostForm({ editId, existing, user, addJob, updateJob, navigate }) {
  const [title, setTitle] = useState(existing?.title ?? '')
  const [company, setCompany] = useState(existing?.company ?? user?.company ?? '')
  const [location, setLocation] = useState(existing?.location ?? '')
  const [experience, setExperience] = useState(existing?.experience ?? '')
  const [salary, setSalary] = useState(existing?.salary ?? '')
  const [skills, setSkills] = useState(existing?.skills?.join(', ') ?? '')
  const [description, setDescription] = useState(existing?.description ?? '')

  function onSubmit(e) {
    e.preventDefault()
    const payload = {
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      experience: experience.trim(),
      salary: salary.trim(),
      skills: skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: description.trim(),
    }
    if (editId && existing) {
      updateJob(editId, payload)
      navigate(`/app/jobs/${editId}`)
    } else {
      const j = addJob(payload)
      navigate(`/app/jobs/${j.id}`)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            {editId ? 'Edit job' : 'Post a job'}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">Adds to mock data — persisted in this browser.</p>
        </div>
        <Link to="/app/dashboard" className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
          Cancel
        </Link>
      </div>
      <Card>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input label="Job title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} required />
          <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} required />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Experience" value={experience} onChange={(e) => setExperience(e.target.value)} required />
            <Input label="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} required />
          </div>
          <Input
            label="Skills (comma-separated)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            required
          />
          <Textarea label="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
          <Button type="submit" className="w-full sm:w-auto">
            {editId ? 'Save changes' : 'Publish job'}
          </Button>
        </form>
      </Card>
    </motion.div>
  )
}

export function RecruiterPost() {
  const { user } = useAuth()
  const { addJob, updateJob, allJobs } = useData()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const editId = params.get('edit')

  const existing = useMemo(() => (editId ? allJobs.find((j) => j.id === editId) : undefined), [allJobs, editId])

  return (
    <RecruiterPostForm
      key={editId ?? 'new'}
      editId={editId}
      existing={existing}
      user={user}
      addJob={addJob}
      updateJob={updateJob}
      navigate={navigate}
    />
  )
}
