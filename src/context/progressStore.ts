import { createContext, useContext } from 'react'
import type { SessionHistoryItem, UserProgress } from '../types/progress'

export type ThemeMode = 'light' | 'dark'
export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'offline'

export interface ProfileSummary {
  username: string
  xp: number
  masteredCount: number
  lastActiveDate: string | null
  createdAt: string
}

export interface RecordAttemptInput {
  questionId: string
  subjectId: string
  topicId: string
  correct: boolean
  firstTryInSession: boolean
  marksAwarded: number
  maxMarks: number
  xpDelta: number
}

export type UsernameSignInResult =
  | { ok: true; source: 'cloud' | 'local'; displayName: string }
  | { ok: false; notFound?: boolean; error: string }

export interface ProgressContextValue {
  username: string | null
  registeredUsernames: ProfileSummary[]
  progress: UserProgress
  syncStatus: SyncStatus
  theme: ThemeMode
  toggleTheme: () => void
  signInWithUsername: (username: string) => Promise<UsernameSignInResult>
  registerUsername: (
    username: string,
  ) => Promise<{ ok: boolean; error?: string }>
  signOutProfile: () => void
  recordAttempt: (input: RecordAttemptInput) => void
  recordSession: (session: SessionHistoryItem) => void
  resetProgress: () => void
}

export const ProgressContext = createContext<ProgressContextValue | null>(null)

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider')
  }
  return ctx
}
