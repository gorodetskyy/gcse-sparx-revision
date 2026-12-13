import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  DEFAULT_USER_PROGRESS,
  type QuestionAttemptRecord,
  type SessionHistoryItem,
  type UserProgress,
} from '../types/progress'
import {
  ProgressContext,
  type ProgressContextValue,
  type RecordAttemptInput,
  type ThemeMode,
} from './progressStore'

const STORAGE_KEY = 'gcse_sparx_revision_progress_v1'
const THEME_KEY = 'gcse_sparx_theme'

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_USER_PROGRESS
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    if (parsed && parsed.version === 1 && typeof parsed.questions === 'object') {
      return {
        version: 1,
        xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
        currentStreak:
          typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
        bestStreak:
          typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
        lastActiveDate:
          typeof parsed.lastActiveDate === 'string'
            ? parsed.lastActiveDate
            : null,
        questions: parsed.questions ?? {},
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      }
    }
  } catch {
    // Corrupted storage falls back cleanly
  }
  return DEFAULT_USER_PROGRESS
}

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Ignore storage access failures
  }
  return 'light'
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(loadProgress)
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore quota errors gracefully
    }
  }, [progress])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Ignore storage access failures
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const recordAttempt = useCallback((input: RecordAttemptInput) => {
    const now = new Date().toISOString()
    const today = now.slice(0, 10)

    setProgress((prev) => {
      const existing: QuestionAttemptRecord | undefined =
        prev.questions[input.questionId]

      const nextRecord: QuestionAttemptRecord = {
        questionId: input.questionId,
        subjectId: input.subjectId,
        topicId: input.topicId,
        attempts: (existing?.attempts ?? 0) + 1,
        firstTryCorrect: existing
          ? existing.firstTryCorrect || (input.correct && input.firstTryInSession)
          : input.correct && input.firstTryInSession,
        mastered: existing
          ? existing.mastered || input.correct
          : input.correct,
        lastCorrect: input.correct,
        lastMarksAwarded: input.marksAwarded,
        maxMarks: input.maxMarks,
        updatedAt: now,
      }

      const nextStreak = input.correct ? prev.currentStreak + 1 : 0
      const nextBestStreak = Math.max(prev.bestStreak, nextStreak)

      return {
        ...prev,
        xp: prev.xp + Math.max(0, input.xpDelta),
        currentStreak: nextStreak,
        bestStreak: nextBestStreak,
        lastActiveDate: today,
        questions: {
          ...prev.questions,
          [input.questionId]: nextRecord,
        },
      }
    })
  }, [])

  const recordSession = useCallback((session: SessionHistoryItem) => {
    setProgress((prev) => ({
      ...prev,
      sessions: [session, ...prev.sessions].slice(0, 50),
    }))
  }, [])

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(progress, null, 2)
  }, [progress])

  const importProgressJson = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(raw) as Partial<UserProgress>
        if (!parsed || parsed.version !== 1) {
          return {
            ok: false,
            error: 'Invalid backup format: missing version 1 header.',
          }
        }
        if (typeof parsed.questions !== 'object' || parsed.questions === null) {
          return {
            ok: false,
            error: 'Invalid backup format: missing questions map.',
          }
        }
        const cleaned: UserProgress = {
          version: 1,
          xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 0,
          currentStreak:
            typeof parsed.currentStreak === 'number' && parsed.currentStreak >= 0
              ? parsed.currentStreak
              : 0,
          bestStreak:
            typeof parsed.bestStreak === 'number' && parsed.bestStreak >= 0
              ? parsed.bestStreak
              : 0,
          lastActiveDate:
            typeof parsed.lastActiveDate === 'string'
              ? parsed.lastActiveDate
              : null,
          questions: parsed.questions as Record<string, QuestionAttemptRecord>,
          sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        }
        setProgress(cleaned)
        return { ok: true }
      } catch {
        return {
          ok: false,
          error:
            'Could not parse JSON file. Make sure you selected a valid progress export.',
        }
      }
    },
    [],
  )

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_USER_PROGRESS)
  }, [])

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      theme,
      toggleTheme,
      recordAttempt,
      recordSession,
      exportProgressJson,
      importProgressJson,
      resetProgress,
    }),
    [
      progress,
      theme,
      toggleTheme,
      recordAttempt,
      recordSession,
      exportProgressJson,
      importProgressJson,
      resetProgress,
    ],
  )

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}
