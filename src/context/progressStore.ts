import { createContext, useContext } from 'react'
import type { SessionHistoryItem, UserProgress } from '../types/progress'

export type ThemeMode = 'light' | 'dark'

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
  progress: UserProgress
  theme: ThemeMode
  toggleTheme: () => void
  recordAttempt: (input: RecordAttemptInput) => void
  recordSession: (session: SessionHistoryItem) => void
  exportProgressJson: () => string
  importProgressJson: (raw: string) => { ok: boolean; error?: string }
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
