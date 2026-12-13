import {
  ChevronRight,
  Flame,
  Moon,
  Settings,
  Sparkles,
  Sun,
  User,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProgress } from '../context/progressStore'
import type { Subject } from '../types/quiz'

interface NavbarProps {
  activeSubject?: Subject
  onOpenSettings: () => void
  onOpenProfileSwitcher: () => void
}

export function Navbar({
  activeSubject,
  onOpenSettings,
  onOpenProfileSwitcher,
}: NavbarProps) {
  const { username, progress, theme, toggleTheme } = useProgress()

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#121E3D] text-white shadow-sm">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            to="/"
            className="sparx-press flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/40">
              <Sparkles className="h-5 w-5" />
            </span>
            <div className="leading-tight whitespace-nowrap">
              <span className="block text-sm font-extrabold tracking-tight text-white sm:text-base">
                GCSE Mastery
              </span>
              <span className="hidden text-[11px] font-medium text-slate-300 sm:block">
                Sparx-Style Revision
              </span>
            </div>
          </Link>

          {activeSubject && (
            <div className="hidden min-w-0 items-center gap-2 lg:flex">
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              <Link
                to={`/subject/${activeSubject.id}`}
                className="truncate rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-slate-100 transition-colors hover:bg-white/15"
              >
                {activeSubject.examBoard} · {activeSubject.name}
              </Link>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {username && (
            <button
              type="button"
              onClick={onOpenProfileSwitcher}
              title="Switch username profile"
              className="sparx-press hidden max-w-[140px] shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-slate-100 ring-1 ring-white/15 hover:bg-white/15 sm:inline-flex"
            >
              <User className="h-3.5 w-3.5 shrink-0 text-teal-300" />
              <span className="truncate">@{username}</span>
            </button>
          )}

          <div
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-bold whitespace-nowrap text-amber-300 ring-1 ring-amber-400/30 tabular-nums"
            title={`Current streak: ${progress.currentStreak} (Best: ${progress.bestStreak})`}
          >
            <Flame className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-400" />
            <span>{progress.currentStreak}</span>
          </div>

          <div
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-teal-500/15 px-2.5 py-1 text-xs font-bold whitespace-nowrap text-teal-300 ring-1 ring-teal-400/30 tabular-nums"
            title="Total revision XP earned"
          >
            <Zap className="h-3.5 w-3.5 shrink-0 fill-teal-300 text-teal-300" />
            <span>{progress.xp.toLocaleString()} XP</span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="sparx-press flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-slate-200 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" />
            ) : (
              <Moon className="h-4 w-4 text-slate-200" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="sparx-press flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-xs font-semibold whitespace-nowrap text-slate-100 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 sm:px-3"
            aria-label="Open progress settings"
          >
            <Settings className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </div>
    </header>
  )
}
