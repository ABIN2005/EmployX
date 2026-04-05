import { Menu, Moon, Search, Sun } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useTheme } from '../../hooks/useTheme'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { NotificationDropdown } from '../shared/NotificationDropdown'

export function Navbar({ onMenuClick, searchProps }) {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()

  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark')
    else if (theme === 'dark') setTheme('system')
    else setTheme('light')
  }

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Sun

  return (
    <header className="sticky top-0 z-20 border-b border-white/40 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
      <div className="flex items-center gap-3 px-4 py-3 lg:pl-72">
        <button
          type="button"
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="relative hidden max-w-xl flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search jobs, skills, companies…"
            className="pl-10"
            value={searchProps?.value ?? ''}
            onChange={(e) => searchProps?.onChange?.(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchProps?.onSubmit) {
                searchProps.onSubmit()
              }
            }}
            aria-label="Global job search"
          />
        </div>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={cycleTheme}
            aria-label="Toggle theme"
          >
            <ThemeIcon className="h-5 w-5" />
            <span className="hidden text-xs font-medium capitalize lg:inline">{theme}</span>
          </Button>
          <NotificationDropdown />
          <button
            type="button"
            onClick={() => navigate('/app/profile')}
            className="flex items-center gap-2 rounded-xl border border-transparent px-2 py-1.5 text-left transition hover:border-slate-200 hover:bg-slate-50 dark:hover:border-slate-700 dark:hover:bg-slate-800"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
              {user?.name?.charAt(0) ?? '?'}
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}
