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
  type ProfileSummary,
  type ProgressContextValue,
  type RecordAttemptInput,
  type ThemeMode,
} from './progressStore'

const LEGACY_STORAGE_KEY = 'gcse_sparx_revision_progress_v1'
const PROFILES_STORAGE_KEY = 'gcse_sparx_revision_profiles_v2'
const ACTIVE_USER_KEY = 'gcse_sparx_revision_active_user_v2'
const THEME_KEY = 'gcse_sparx_theme'

interface StoredProfileEntry {
  displayName: string
  createdAt: string
  progress: UserProgress
}

type ProfilesMap = Record<string, StoredProfileEntry>

function normalizeKey(raw: string): string {
  return raw.trim().toLowerCase()
}

function cleanDisplayName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ')
}

function validateUsername(raw: string): string | null {
  const cleaned = cleanDisplayName(raw)
  if (cleaned.length < 2) {
    return 'Username must be at least 2 characters.'
  }
  if (cleaned.length > 24) {
    return 'Username must be 24 characters or fewer.'
  }
  if (!/^[a-zA-Z0-9._ -]+$/.test(cleaned)) {
    return 'Use only letters, numbers, spaces, dots, hyphens, or underscores.'
  }
  return null
}

function sanitizeProgress(parsed: Partial<UserProgress> | undefined): UserProgress {
  if (!parsed || typeof parsed !== 'object') return DEFAULT_USER_PROGRESS
  return {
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
      typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
    questions:
      parsed.questions && typeof parsed.questions === 'object'
        ? (parsed.questions as Record<string, QuestionAttemptRecord>)
        : {},
    sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
  }
}

function loadLegacyProgress(): UserProgress | null {
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    const cleaned = sanitizeProgress(parsed)
    const hasActivity =
      cleaned.xp > 0 || Object.keys(cleaned.questions).length > 0
    return hasActivity ? cleaned : null
  } catch {
    return null
  }
}

function loadProfiles(): ProfilesMap {
  try {
    const raw = localStorage.getItem(PROFILES_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, Partial<StoredProfileEntry>>
    if (!parsed || typeof parsed !== 'object') return {}
    const result: ProfilesMap = {}
    for (const [key, entry] of Object.entries(parsed)) {
      if (entry && typeof entry.displayName === 'string') {
        result[key] = {
          displayName: entry.displayName,
          createdAt:
            typeof entry.createdAt === 'string'
              ? entry.createdAt
              : new Date().toISOString(),
          progress: sanitizeProgress(entry.progress),
        }
      }
    }
    return result
  } catch {
    return {}
  }
}

function loadActiveUserKey(profiles: ProfilesMap): string | null {
  try {
    const saved = localStorage.getItem(ACTIVE_USER_KEY)
    if (saved && profiles[saved]) return saved
  } catch {
    // Ignore storage access errors
  }
  return null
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
  const [profiles, setProfiles] = useState<ProfilesMap>(loadProfiles)
  const [activeKey, setActiveKey] = useState<string | null>(() =>
    loadActiveUserKey(loadProfiles()),
  )
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme)

  useEffect(() => {
    try {
      localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles))
    } catch {
      // Ignore quota errors gracefully
    }
  }, [profiles])

  useEffect(() => {
    try {
      if (activeKey) {
        localStorage.setItem(ACTIVE_USER_KEY, activeKey)
      } else {
        localStorage.removeItem(ACTIVE_USER_KEY)
      }
    } catch {
      // Ignore storage access failures
    }
  }, [activeKey])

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

  const activeProfile = activeKey ? profiles[activeKey] : undefined
  const username = activeProfile?.displayName ?? null
  const progress = activeProfile?.progress ?? DEFAULT_USER_PROGRESS

  const registeredUsernames = useMemo<ProfileSummary[]>(() => {
    return Object.values(profiles)
      .map((entry) => ({
        username: entry.displayName,
        xp: entry.progress.xp,
        masteredCount: Object.values(entry.progress.questions).filter(
          (q) => q.mastered,
        ).length,
        lastActiveDate: entry.progress.lastActiveDate,
        createdAt: entry.createdAt,
      }))
      .sort((a, b) => b.xp - a.xp || a.username.localeCompare(b.username))
  }, [profiles])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const hasProfile = useCallback(
    (raw: string) => Boolean(profiles[normalizeKey(raw)]),
    [profiles],
  )

  const signInWithUsername = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      const validationError = validateUsername(raw)
      if (validationError) return { ok: false, error: validationError }

      const key = normalizeKey(raw)
      if (!profiles[key]) {
        return {
          ok: false,
          error: `Username "${cleanDisplayName(raw)}" is not registered yet on this browser.`,
        }
      }

      setActiveKey(key)
      return { ok: true }
    },
    [profiles],
  )

  const registerUsername = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      const validationError = validateUsername(raw)
      if (validationError) return { ok: false, error: validationError }

      const displayName = cleanDisplayName(raw)
      const key = normalizeKey(displayName)

      if (profiles[key]) {
        setActiveKey(key)
        return { ok: true }
      }

      // If this is the very first profile on this browser and legacy anonymous progress exists, migrate it!
      const isFirstProfile = Object.keys(profiles).length === 0
      const migrated = isFirstProfile ? loadLegacyProgress() : null
      if (migrated) {
        try {
          localStorage.removeItem(LEGACY_STORAGE_KEY)
        } catch {
          // Ignore
        }
      }

      setProfiles((prev) => ({
        ...prev,
        [key]: {
          displayName,
          createdAt: new Date().toISOString(),
          progress: migrated ?? DEFAULT_USER_PROGRESS,
        },
      }))
      setActiveKey(key)
      return { ok: true }
    },
    [profiles],
  )

  const signOutProfile = useCallback(() => {
    setActiveKey(null)
  }, [])

  const recordAttempt = useCallback(
    (input: RecordAttemptInput) => {
      if (!activeKey) return
      const now = new Date().toISOString()
      const today = now.slice(0, 10)

      setProfiles((prev) => {
        const entry = prev[activeKey]
        if (!entry) return prev
        const current = entry.progress
        const existing: QuestionAttemptRecord | undefined =
          current.questions[input.questionId]

        const nextRecord: QuestionAttemptRecord = {
          questionId: input.questionId,
          subjectId: input.subjectId,
          topicId: input.topicId,
          attempts: (existing?.attempts ?? 0) + 1,
          firstTryCorrect: existing
            ? existing.firstTryCorrect ||
              (input.correct && input.firstTryInSession)
            : input.correct && input.firstTryInSession,
          mastered: existing
            ? existing.mastered || input.correct
            : input.correct,
          lastCorrect: input.correct,
          lastMarksAwarded: input.marksAwarded,
          maxMarks: input.maxMarks,
          updatedAt: now,
        }

        const nextStreak = input.correct ? current.currentStreak + 1 : 0
        const nextBestStreak = Math.max(current.bestStreak, nextStreak)

        return {
          ...prev,
          [activeKey]: {
            ...entry,
            progress: {
              ...current,
              xp: current.xp + Math.max(0, input.xpDelta),
              currentStreak: nextStreak,
              bestStreak: nextBestStreak,
              lastActiveDate: today,
              questions: {
                ...current.questions,
                [input.questionId]: nextRecord,
              },
            },
          },
        }
      })
    },
    [activeKey],
  )

  const recordSession = useCallback(
    (session: SessionHistoryItem) => {
      if (!activeKey) return
      setProfiles((prev) => {
        const entry = prev[activeKey]
        if (!entry) return prev
        return {
          ...prev,
          [activeKey]: {
            ...entry,
            progress: {
              ...entry.progress,
              sessions: [session, ...entry.progress.sessions].slice(0, 50),
            },
          },
        }
      })
    },
    [activeKey],
  )

  const resetProgress = useCallback(() => {
    if (!activeKey) return
    setProfiles((prev) => {
      const entry = prev[activeKey]
      if (!entry) return prev
      return {
        ...prev,
        [activeKey]: {
          ...entry,
          progress: DEFAULT_USER_PROGRESS,
        },
      }
    })
  }, [activeKey])

  const value = useMemo<ProgressContextValue>(
    () => ({
      username,
      registeredUsernames,
      progress,
      theme,
      toggleTheme,
      hasProfile,
      signInWithUsername,
      registerUsername,
      signOutProfile,
      recordAttempt,
      recordSession,
      resetProgress,
    }),
    [
      username,
      registeredUsernames,
      progress,
      theme,
      toggleTheme,
      hasProfile,
      signInWithUsername,
      registerUsername,
      signOutProfile,
      recordAttempt,
      recordSession,
      resetProgress,
    ],
  )

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}
