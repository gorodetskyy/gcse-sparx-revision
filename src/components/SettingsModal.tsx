import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Loader2,
  Moon,
  RotateCcw,
  Sun,
  User,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useProgress } from '../context/progressStore'

interface SettingsModalProps {
  open: boolean
  onClose: () => void
  onSwitchProfile: () => void
}

export function SettingsModal({
  open,
  onClose,
  onSwitchProfile,
}: SettingsModalProps) {
  if (!open) return null
  return (
    <SettingsModalContent
      onClose={onClose}
      onSwitchProfile={onSwitchProfile}
    />
  )
}

function SettingsModalContent({
  onClose,
  onSwitchProfile,
}: {
  onClose: () => void
  onSwitchProfile: () => void
}) {
  const { username, progress, syncStatus, theme, toggleTheme, resetProgress } =
    useProgress()

  const [confirmReset, setConfirmReset] = useState(false)
  const [resetDone, setResetDone] = useState(false)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const masteredCount = Object.values(progress.questions).filter(
    (q) => q.mastered,
  ).length

  const handleReset = () => {
    resetProgress()
    setConfirmReset(false)
    setResetDone(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div
        className="sparx-modal-enter w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#151E30]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-700/80">
          <div>
            <h2
              id="settings-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              Revision Settings
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your XP, streaks, and topic mastery save automatically to the
              cloud after every answer.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="sparx-press rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Close settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Active Username Profile + Live Cloud Sync Status */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-teal-200/90 bg-teal-50/60 px-4 py-3.5 dark:border-teal-500/30 dark:bg-teal-950/30">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600/15 text-teal-700 dark:bg-teal-400/20 dark:text-teal-300">
                <User className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                  {username ? `@${username}` : 'No profile selected'}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 dark:text-teal-300">
                  {syncStatus === 'syncing' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                      Syncing to cloud...
                    </>
                  ) : syncStatus === 'offline' ? (
                    <>
                      <CloudOff className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span className="text-amber-700 dark:text-amber-300">
                        Saved locally (will sync when online)
                      </span>
                    </>
                  ) : (
                    <>
                      <Cloud className="h-3.5 w-3.5 shrink-0" />
                      Cloud auto-save synced
                    </>
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose()
                onSwitchProfile()
              }}
              className="sparx-press inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-teal-300 bg-white px-3 py-1.5 text-xs font-bold text-teal-800 hover:bg-teal-50 dark:border-teal-600/70 dark:bg-slate-900 dark:text-teal-300 dark:hover:bg-teal-950/60"
            >
              <Users className="h-3.5 w-3.5" />
              Switch User
            </button>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/60">
            <div>
              <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Total XP
              </span>
              <span className="text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                {progress.xp.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Mastered Qs
              </span>
              <span className="text-lg font-extrabold text-teal-600 tabular-nums dark:text-teal-400">
                {masteredCount}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Best Streak
              </span>
              <span className="text-lg font-extrabold text-amber-600 tabular-nums dark:text-amber-400">
                {progress.bestStreak}
              </span>
            </div>
          </div>

          {/* Appearance */}
          <div className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700/80">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? (
                <Moon className="h-5 w-5 text-indigo-400" />
              ) : (
                <Sun className="h-5 w-5 text-amber-500" />
              )}
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Appearance
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {theme === 'dark'
                    ? 'Dark mode active'
                    : 'Crisp Sparx light mode active'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="sparx-press rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Switch to {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>

          {resetDone && (
            <div className="sparx-enter flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                Progress for {username ? `@${username}` : 'this profile'} has
                been reset and synced to cloud.
              </span>
            </div>
          )}

          {/* Reset */}
          <div className="border-t border-slate-200 pt-4 dark:border-slate-700/80">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => {
                  setResetDone(false)
                  setConfirmReset(true)
                }}
                className="sparx-press flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/60"
              >
                <RotateCcw className="h-4 w-4" />
                Reset All Progress
              </button>
            ) : (
              <div className="rounded-xl border border-rose-300 bg-rose-50 p-3.5 dark:border-rose-800 dark:bg-rose-950/40">
                <p className="text-xs font-semibold text-rose-800 dark:text-rose-200">
                  Are you sure? This permanently erases XP, streaks, and topic
                  mastery for{' '}
                  <strong>{username ? `@${username}` : 'this profile'}</strong>{' '}
                  across devices.
                </p>
                <div className="mt-3 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="sparx-press rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="sparx-press rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    Yes, Reset Progress
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
