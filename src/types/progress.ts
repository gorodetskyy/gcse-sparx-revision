import type { QuizMode } from './quiz'

export interface QuestionAttemptRecord {
  questionId: string
  subjectId: string
  topicId: string
  attempts: number
  firstTryCorrect: boolean
  mastered: boolean
  lastCorrect: boolean
  lastMarksAwarded: number
  maxMarks: number
  updatedAt: string
}

export interface SessionHistoryItem {
  id: string
  subjectId: string
  mode: QuizMode
  topicId?: string
  completedAt: string
  totalQuestions: number
  firstTryCorrect: number
  accuracyPct: number
  xpEarned: number
  durationSeconds: number
}

export interface UserProgress {
  version: 1
  xp: number
  currentStreak: number
  bestStreak: number
  lastActiveDate: string | null
  questions: Record<string, QuestionAttemptRecord>
  sessions: SessionHistoryItem[]
}

export const DEFAULT_USER_PROGRESS: UserProgress = {
  version: 1,
  xp: 0,
  currentStreak: 0,
  bestStreak: 0,
  lastActiveDate: null,
  questions: {},
  sessions: [],
}
