import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  createCloudProfile,
  fetchCloudProfile,
  saveCloudProfile,
} from '../lib/supabaseSync'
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
  type SyncStatus,
  type ThemeMode,
  type UsernameSignInResult,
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
  return raw.trim().replace(/\s+/g, ' ').toLowerCase()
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

function sanitizeProgress(
  parsed: Partial<UserProgress> | undefined,
): UserProgress {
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

function mergeProgress(local: UserProgress, cloud: UserProgress): UserProgress {
  const mergedQuestions: Record<string, QuestionAttemptRecord> = {
    ...cloud.questions,
  }
  for (const [qId, localRec] of Object.entries(local.questions)) {
    const cloudRec = mergedQuestions[qId]
    if (!cloudRec) {
      mergedQuestions[qId] = localRec
    } else {
      const localNewer = (localRec.updatedAt || '') > (cloudRec.updatedAt || '')
      mergedQuestions[qId] = {
        ...(localNewer ? localRec : cloudRec),
        attempts: Math.max(localRec.attempts, cloudRec.attempts),
        firstTryCorrect: localRec.firstTryCorrect || cloudRec.firstTryCorrect,
        mastered: localRec.mastered || cloudRec.mastered,
      }
    }
  }

  const sessionMap = new Map<string, SessionHistoryItem>()
  for (const s of [...cloud.sessions, ...local.sessions]) {
    sessionMap.set(s.id, s)
  }
  const mergedSessions = [...sessionMap.values()]
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
    .slice(0, 50)

  const latestDate =
    (local.lastActiveDate ?? '') > (cloud.lastActiveDate ?? '')
      ? local.lastActiveDate
      : cloud.lastActiveDate

  return {
    version: 1,
    xp: Math.max(local.xp, cloud.xp),
    currentStreak:
      local.xp >= cloud.xp ? local.currentStreak : cloud.currentStreak,
    bestStreak: Math.max(local.bestStreak, cloud.bestStreak),
    lastActiveDate: latestDate,
    questions: mergedQuestions,
    sessions: mergedSessions,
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
    const parsed = JSON.parse(raw) as Record<
      string,
      Partial<StoredProfileEntry>
    >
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
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle')
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme)

  const profilesRef = useRef(profiles)
  const syncSeqRef = useRef(0)

  useEffect(() => {
    profilesRef.current = profiles
  }, [profiles])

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

  const pushToCloud = useCallback(
    async (key: string, displayName: string, nextProgress: UserProgress) => {
      const seq = ++syncSeqRef.current
      setSyncStatus('syncing')
      const res = await saveCloudProfile(key, displayName, nextProgress)
      if (seq !== syncSeqRef.current) return
      setSyncStatus(res.ok ? 'synced' : 'offline')
    },
    [],
  )

  // Quietly refresh active profile from Supabase cloud on app startup
  useEffect(() => {
    if (!activeKey) return
    let cancelled = false
    const key = activeKey

    const hydrate = async () => {
      setSyncStatus('syncing')
      const cloudRes = await fetchCloudProfile(key)
      if (cancelled) return

      const localEntry = profilesRef.current[key]
      if (cloudRes.status === 'found') {
        const cloudProgress = sanitizeProgress(cloudRes.record.progress)
        const merged = localEntry
          ? mergeProgress(localEntry.progress, cloudProgress)
          : cloudProgress

        setProfiles((prev) => ({
          ...prev,
          [key]: {
            displayName: cloudRes.record.display_name,
            createdAt: cloudRes.record.created_at,
            progress: merged,
          },
        }))

        // If local had extra offline progress, push merged result back to cloud
        if (
          localEntry &&
          JSON.stringify(merged) !== JSON.stringify(cloudProgress)
        ) {
          const writeRes = await saveCloudProfile(
            key,
            cloudRes.record.display_name,
            merged,
          )
          if (!cancelled) {
            setSyncStatus(writeRes.ok ? 'synced' : 'offline')
          }
        } else {
          setSyncStatus('synced')
        }
      } else if (cloudRes.status === 'not_found' && localEntry) {
        // Profile existed locally prior to cloud sync: upload it seamlessly
        const writeRes = await createCloudProfile(
          key,
          localEntry.displayName,
          localEntry.progress,
        )
        if (!cancelled) {
          setSyncStatus(writeRes.ok ? 'synced' : 'offline')
        }
      } else if (cloudRes.status === 'error') {
        setSyncStatus('offline')
      }
    }

    void hydrate()
    return () => {
      cancelled = true
    }
  }, [activeKey])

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

  const signInWithUsername = useCallback(
    async (raw: string): Promise<UsernameSignInResult> => {
      const validationError = validateUsername(raw)
      if (validationError) return { ok: false, error: validationError }

      const cleaned = cleanDisplayName(raw)
      const key = normalizeKey(cleaned)

      // 1. Check Supabase cloud first so any device recognises registered usernames
      setSyncStatus('syncing')
      const cloudRes = await fetchCloudProfile(key)
      if (cloudRes.status === 'found') {
        const cloudProgress = sanitizeProgress(cloudRes.record.progress)
        const localEntry = profilesRef.current[key]
        const nextProgress = localEntry
          ? mergeProgress(localEntry.progress, cloudProgress)
          : cloudProgress

        setProfiles((prev) => ({
          ...prev,
          [key]: {
            displayName: cloudRes.record.display_name,
            createdAt: cloudRes.record.created_at,
            progress: nextProgress,
          },
        }))
        setActiveKey(key)
        setSyncStatus('synced')
        return {
          ok: true,
          source: 'cloud',
          displayName: cloudRes.record.display_name,
        }
      }

      // 2. Fallback to existing local profile (and auto-upload to cloud if reachable)
      const localEntry = profilesRef.current[key]
      if (localEntry) {
        setActiveKey(key)
        if (cloudRes.status === 'not_found') {
          void pushToCloud(key, localEntry.displayName, localEntry.progress)
        } else {
          setSyncStatus('offline')
        }
        return {
          ok: true,
          source: 'local',
          displayName: localEntry.displayName,
        }
      }

      setSyncStatus(cloudRes.status === 'error' ? 'offline' : 'idle')
      return {
        ok: false,
        notFound: true,
        error: `Username "@${cleaned}" wasn't recognised yet.`,
      }
    },
    [pushToCloud],
  )

  const registerUsername = useCallback(
    async (raw: string): Promise<{ ok: boolean; error?: string }> => {
      const validationError = validateUsername(raw)
      if (validationError) return { ok: false, error: validationError }

      const displayName = cleanDisplayName(raw)
      const key = normalizeKey(displayName)

      // Double-check cloud in case another device already created this username
      const existingCloud = await fetchCloudProfile(key)
      if (existingCloud.status === 'found') {
        setProfiles((prev) => ({
          ...prev,
          [key]: {
            displayName: existingCloud.record.display_name,
            createdAt: existingCloud.record.created_at,
            progress: sanitizeProgress(existingCloud.record.progress),
          },
        }))
        setActiveKey(key)
        setSyncStatus('synced')
        return { ok: true }
      }

      const isFirstLocal = Object.keys(profilesRef.current).length === 0
      const migrated = isFirstLocal ? loadLegacyProgress() : null
      if (migrated) {
        try {
          localStorage.removeItem(LEGACY_STORAGE_KEY)
        } catch {
          // Ignore
        }
      }

      const initialProgress = migrated ?? DEFAULT_USER_PROGRESS
      const nowIso = new Date().toISOString()

      setSyncStatus('syncing')
      const cloudWrite = await createCloudProfile(
        key,
        displayName,
        initialProgress,
      )

      setProfiles((prev) => ({
        ...prev,
        [key]: {
          displayName,
          createdAt:
            cloudWrite.ok && cloudWrite.record
              ? cloudWrite.record.created_at
              : nowIso,
          progress: initialProgress,
        },
      }))
      setActiveKey(key)
      setSyncStatus(cloudWrite.ok ? 'synced' : 'offline')
      return { ok: true }
    },
    [],
  )

  const signOutProfile = useCallback(() => {
    setActiveKey(null)
    setSyncStatus('idle')
  }, [])

  const recordAttempt = useCallback(
    (input: RecordAttemptInput) => {
      if (!activeKey) return
      const key = activeKey
      const entry = profilesRef.current[key]
      if (!entry) return

      const now = new Date().toISOString()
      const today = now.slice(0, 10)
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
        mastered: existing ? existing.mastered || input.correct : input.correct,
        lastCorrect: input.correct,
        lastMarksAwarded: input.marksAwarded,
        maxMarks: input.maxMarks,
        updatedAt: now,
      }

      const nextStreak = input.correct ? current.currentStreak + 1 : 0
      const nextBestStreak = Math.max(current.bestStreak, nextStreak)

      const nextProgress: UserProgress = {
        ...current,
        xp: current.xp + Math.max(0, input.xpDelta),
        currentStreak: nextStreak,
        bestStreak: nextBestStreak,
        lastActiveDate: today,
        questions: {
          ...current.questions,
          [input.questionId]: nextRecord,
        },
      }

      setProfiles((prev) => ({
        ...prev,
        [key]: {
          ...entry,
          progress: nextProgress,
        },
      }))

      void pushToCloud(key, entry.displayName, nextProgress)
    },
    [activeKey, pushToCloud],
  )

  const recordSession = useCallback(
    (session: SessionHistoryItem) => {
      if (!activeKey) return
      const key = activeKey
      const entry = profilesRef.current[key]
      if (!entry) return

      const nextProgress: UserProgress = {
        ...entry.progress,
        sessions: [session, ...entry.progress.sessions].slice(0, 50),
      }

      setProfiles((prev) => ({
        ...prev,
        [key]: {
          ...entry,
          progress: nextProgress,
        },
      }))

      void pushToCloud(key, entry.displayName, nextProgress)
    },
    [activeKey, pushToCloud],
  )

  const resetProgress = useCallback(() => {
    if (!activeKey) return
    const key = activeKey
    const entry = profilesRef.current[key]
    if (!entry) return

    setProfiles((prev) => ({
      ...prev,
      [key]: {
        ...entry,
        progress: DEFAULT_USER_PROGRESS,
      },
    }))

    void pushToCloud(key, entry.displayName, DEFAULT_USER_PROGRESS)
  }, [activeKey, pushToCloud])

  const value = useMemo<ProgressContextValue>(
    () => ({
      username,
      registeredUsernames,
      progress,
      syncStatus,
      theme,
      toggleTheme,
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
      syncStatus,
      theme,
      toggleTheme,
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
