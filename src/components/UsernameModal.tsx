import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Loader2,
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
    signInWithUsername,
    registerUsername,
  } = useProgress()

  const [inputValue, setInputValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [unrecognizedName, setUnrecognizedName] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy) return
    setError(null)
    const trimmed = inputValue.trim()
    if (trimmed.length < 2) {
      setError('Enter a username with at least 2 characters.')
      return
    }

    setBusy(true)
    try {
      const res = await signInWithUsername(trimmed)
      if (res.ok) {
        onClose()
      } else if (res.notFound) {
        // Not registered in cloud or locally yet — confirm so returning users can fix a typo first
        setUnrecognizedName(trimmed)
      } else {
        setError(res.error)
      }
    } finally {
      setBusy(false)
    }
  }

  const handleCreateConfirmed = async () => {
    if (busy) return
    const target = unrecognizedName ?? inputValue.trim()
    setBusy(true)
    setError(null)
    try {
      const res = await registerUsername(target)
      if (res.ok) {
        setUnrecognizedName(null)
        onClose()
      } else {
        setError(res.error ?? 'Could not create profile.')
      }
    } finally {
      setBusy(false)
    }
  }

  const handleQuickPick = async (name: string) => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      const res = await signInWithUsername(name)
      if (res.ok) {
        onClose()
      } else {
        setError(res.error)
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="username-modal-title"
      onClick={canDismiss && !busy ? onClose : undefined}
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
                  No password needed — syncs automatically across devices.
                </p>
              </div>
            </div>
            {canDismiss && (
              <button
                type="button"
                disabled={busy}
                onClick={onClose}
                className="sparx-press rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 disabled:opacity-50"
                aria-label="Close profile dialog"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-5 p-6">
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
            <label
              htmlFor="revision-username-input"
              className="block text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              Enter your registered username to resume past progress, or create
              a new one
            </label>

            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="revision-username-input"
                type="text"
                autoFocus
                disabled={busy}
                autoComplete="username"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value)
                  setError(null)
                  setUnrecognizedName(null)
                }}
                placeholder="e.g. alex_gcse"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-indigo-400"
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
                  yet. If you already created a username before, check your
                  spelling and re-enter it to load past progress — or register{' '}
                  <strong>@{unrecognizedName}</strong> as a new profile.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleCreateConfirmed()}
                    className="sparx-press inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    {busy ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <UserPlus className="h-3.5 w-3.5" />
                    )}
                    Create @{unrecognizedName}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setUnrecognizedName(null)}
                    className="sparx-press rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-amber-50 disabled:opacity-60 dark:border-amber-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    Re-enter
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="submit"
                disabled={busy}
                className="sparx-press flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                {busy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Checking profile...
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </form>

          {/* Recent saved profiles cached on this browser */}
          {registeredUsernames.length > 0 && (
            <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Recent Profiles on This Device
              </p>
              <div className="max-h-40 space-y-1.5 overflow-y-auto">
                {registeredUsernames.map((prof) => {
                  const isCurrent = activeUsername === prof.username
                  return (
                    <button
                      key={prof.username}
                      type="button"
                      disabled={busy}
                      onClick={() => void handleQuickPick(prof.username)}
                      className={`sparx-press flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors disabled:opacity-60 ${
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

          <p className="flex items-center justify-center gap-1.5 text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            <Cloud className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>
              Cloud auto-save active — enter the same username on any phone or
              PC.
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
