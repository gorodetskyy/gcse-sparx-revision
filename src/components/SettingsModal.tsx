import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useProgress } from '../context/progressStore'

interface SettingsModalProps {
  open: boolean
  onClose: () => void
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  if (!open) return null
  return <SettingsModalContent onClose={onClose} />
}

function SettingsModalContent({ onClose }: { onClose: () => void }) {
  const {
    progress,
    theme,
    toggleTheme,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useProgress()

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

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

  const handleExport = () => {
    const json = exportProgressJson()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const dateStamp = new Date().toISOString().slice(0, 10)
    a.href = url
    a.download = `gcse-sparx-progress-${dateStamp}.json`
    a.click()
    URL.revokeObjectURL(url)
    setStatusMessage({
      type: 'success',
      text: 'Progress backup downloaded as JSON.',
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = importProgressJson(String(reader.result ?? ''))
      if (result.ok) {
        setStatusMessage({
          type: 'success',
          text: 'Progress imported successfully.',
        })
      } else {
        setStatusMessage({
          type: 'error',
          text: result.error ?? 'Import failed.',
        })
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleReset = () => {
    resetProgress()
    setConfirmReset(false)
    setStatusMessage({
      type: 'success',
      text: 'All local progress has been cleared.',
    })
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
              Revision Settings & Backup
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Progress is stored automatically in this browser&apos;s local
              storage.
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

          {/* Export / Import */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Transfer or Back Up Progress
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleExport}
                className="sparx-press flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-indigo-500/50"
              >
                <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Export Progress (JSON)
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="sparx-press flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-teal-300 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-teal-500/50"
              >
                <Upload className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                Import Progress (JSON)
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          {statusMessage && (
            <div
              className={`sparx-enter flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          {/* Reset */}
          <div className="border-t border-slate-200 pt-4 dark:border-slate-700/80">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="sparx-press flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/60"
              >
                <RotateCcw className="h-4 w-4" />
                Reset All Progress
              </button>
            ) : (
              <div className="rounded-xl border border-rose-300 bg-rose-50 p-3.5 dark:border-rose-800 dark:bg-rose-950/40">
                <p className="text-xs font-semibold text-rose-800 dark:text-rose-200">
                  Are you sure? This permanently erases your XP, streaks, and
                  topic mastery in this browser.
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
