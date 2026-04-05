import { motion } from 'framer-motion'
import { useState } from 'react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input, Textarea } from '../components/ui/Input'
import { useAuth } from '../hooks/useAuth'

function ProfileForm({ user, updateProfile }) {
  const [name, setName] = useState(user.name ?? '')
  const [headline, setHeadline] = useState(user.headline ?? '')
  const [location, setLocation] = useState(user.location ?? '')
  const [bio, setBio] = useState(user.bio ?? '')
  const [skillsStr, setSkillsStr] = useState((user.skills || []).join(', '))

  function onSave(e) {
    e.preventDefault()
    updateProfile({
      name: name.trim(),
      headline: headline.trim(),
      location: location.trim(),
      bio: bio.trim(),
      skills: skillsStr
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    })
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Profile</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Keep your story sharp — better matches follow.</p>
      </div>

      <Card>
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-2xl font-bold text-white">
            {user.name?.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{user.email}</p>
            <Badge tone="brand" className="mt-1 capitalize">
              {user.role}
            </Badge>
          </div>
        </div>
        <form onSubmit={onSave} className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Headline" value={headline} onChange={(e) => setHeadline(e.target.value)} />
          <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
          <Textarea label="Bio" value={bio} onChange={(e) => setBio(e.target.value)} />
          <Input
            label="Skills (comma-separated)"
            value={skillsStr}
            onChange={(e) => setSkillsStr(e.target.value)}
          />
          <Button type="submit">Save profile</Button>
        </form>
      </Card>
    </motion.div>
  )
}

export function Profile() {
  const { user, updateProfile } = useAuth()
  if (!user) return null
  return <ProfileForm key={user.id} user={user} updateProfile={updateProfile} />
}
