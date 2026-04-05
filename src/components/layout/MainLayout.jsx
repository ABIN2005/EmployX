import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [navSearch, setNavSearch] = useState('')
  const navigate = useNavigate()

  return (
    <div className="bg-mesh min-h-screen">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="lg:pl-64">
        <Navbar
          onMenuClick={() => setMobileOpen(true)}
          searchProps={{
            value: navSearch,
            onChange: setNavSearch,
            onSubmit: () =>
              navigate(`/app/jobs${navSearch.trim() ? `?q=${encodeURIComponent(navSearch.trim())}` : ''}`),
          }}
        />
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet context={{ navSearch }} />
        </main>
      </div>
    </div>
  )
}
