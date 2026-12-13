import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  User,
  UserPlus,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { useProgress } from '../context/progressStore'

interface UsernameModalProps {
  open: boolean
  canDismiss: boolean
  onClose: () => void
}

export function UsernameModal({
  open,
  canDismiss,
  onClose,
}: UsernameModalProps) {
  if (!open) return null
  return <UsernameModalContent canDismiss={canDismiss} onClose={onClose} />
}

function UsernameModalContent({
  canDismiss,
  onClose,
}: {
  canDismiss: boolean
  onClose: () => void
}) {
  const {
    username: activeUsername,
    registeredUsernames,
    hasProfile,
    signInWithUsername,
    registerUsername,
  } = useProgress()

  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [unrecognizedName, setUnrecognizedName] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const trimmed = inputValue.trim()
    if (trimmed.length < 2) {
      setError('Enter a username with at least 2 characters.')
      return
    }

    // If recognised, load saved progress immediately
    if (hasProfile(trimmed)) {
      const res = signInWithUsername(trimmed)
      if (res.ok) {
        onClose()
      } else {
        setError(res.error ?? 'Could not open profile.')
      }
      return
    }

    // First-ever profile on this browser: register straight away in one step
    if (registeredUsernames.length === 0) {
      const res = registerUsername(trimmed)
      if (res.ok) {
        onClose()
      } else {
        setError(res.error ?? 'Could not create profile.')
      }
      return
    }

    // Otherwise pause and inform the user it wasn't recognised (typo check vs create new)
    setUnrecognizedName(trimmed)
  }

  const handleCreateConfirmed = () => {
    const target = unrecognizedName ?? inputValue.trim()
    const res = registerUsername(target)
    if (res.ok) {
      setUnrecognizedName(null)
      onClose()
    } else {
      setError(res.error ?? 'Could not create profile.')
    }
  }

  const handleQuickPick = (name: string) => {
    const res = signInWithUsername(name)
    if (res.ok) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="username-modal-title"
      onClick={canDismiss ? onClose : undefined}
    >
      <div
        className="sparx-modal-enter w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#151E30]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#121E3D] via-[#192A56] to-[#13294B] px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/40">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <h2
                  id="username-modal-title"
                  className="text-lg font-extrabold tracking-tight text-white"
                >
                  {activeUsername
                    ? 'Switch Revision Profile'
                    : 'Enter Your Username'}
                </h2>
                <p className="text-xs text-slate-300">
                  No password needed — progress saves automatically.
                </p>
              </div>
            </div>
            {canDismiss && (
              <button
                type="button"
                onClick={onClose}
                className="sparx-press rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20"
                aria-label="Close profile dialog"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-5 p-6">
          <form onSubmit={handleSubmit} className="space-y-3">
            <label
              htmlFor="revision-username-input"
              className="block text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              {registeredUsernames.length > 0
                ? 'Enter a registered username to resume, or type a new one'
                : 'Choose a username to start saving your progress automatically'}
            </label>

            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="revision-username-input"
                type="text"
                autoFocus
                autoComplete="username"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value)
                  setError(null)
                  setUnrecognizedName(null)
                }}
                placeholder="e.g. alex_gcse"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-indigo-400"
              />
            </div>

            {error && (
              <p className="sparx-enter flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{error}</span>
              </p>
            )}

            {unrecognizedName ? (
              <div className="sparx-enter space-y-3 rounded-xl border border-amber-300 bg-amber-50/90 p-3.5 dark:border-amber-700/70 dark:bg-amber-950/35">
                <p className="text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                  <strong>@{unrecognizedName}</strong> wasn&apos;t recognised
                  among saved profiles on this browser. Double-check your
                  registered username above to access past progress, or register
                  it as a new profile.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCreateConfirmed}
                    className="sparx-press inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    Create @{unrecognizedName}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnrecognizedName(null)}
                    className="sparx-press rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-amber-50 dark:border-amber-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    Re-enter
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="submit"
                className="sparx-press flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                {registeredUsernames.length === 0
                  ? 'Start Revising'
                  : 'Continue'}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </form>

          {/* Existing saved profiles on this browser */}
          {registeredUsernames.length > 0 && (
            <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Saved Profiles on This Device
              </p>
              <div className="max-h-40 space-y-1.5 overflow-y-auto">
                {registeredUsernames.map((prof) => {
                  const isCurrent = activeUsername === prof.username
                  return (
                    <button
                      key={prof.username}
                      type="button"
                      onClick={() => handleQuickPick(prof.username)}
                      className={`sparx-press flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        isCurrent
                          ? 'border-teal-400 bg-teal-50/70 dark:border-teal-500/60 dark:bg-teal-950/35'
                          : 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700/80 dark:bg-slate-900/50 dark:hover:border-indigo-500/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600/10 text-xs font-extrabold text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300">
                          {prof.username.slice(0, 1).toUpperCase()}
                        </span>
                        <div>
                          <span className="block text-sm font-bold text-slate-900 dark:text-white">
                            @{prof.username}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                            {prof.xp.toLocaleString()} XP · {prof.masteredCount}{' '}
                            mastered
                          </span>
                        </div>
                      </div>
                      {isCurrent ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
                          <CheckCircle2 className="h-3 w-3" /> Active
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                          Load →
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <p className="text-center text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">
            Progress auto-saves immediately after every question in this
            browser.
          </p>
        </div>
      </div>
    </div>
  )
}
