import { createContext, useContext } from 'react'
import type { SessionHistoryItem, UserProgress } from '../types/progress'

export type ThemeMode = 'light' | 'dark'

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

export interface ProgressContextValue {
  username: string | null
  registeredUsernames: ProfileSummary[]
  progress: UserProgress
  theme: ThemeMode
  toggleTheme: () => void
  hasProfile: (username: string) => boolean
  signInWithUsername: (username: string) => { ok: boolean; error?: string }
  registerUsername: (username: string) => { ok: boolean; error?: string }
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
