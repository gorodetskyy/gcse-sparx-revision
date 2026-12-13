import type {
  MasteryStatus,
  Question,
  Subject,
  Topic,
  Unit,
} from '../types/quiz'
import type { UserProgress } from '../types/progress'

export interface TopicWithContext {
  subject: Subject
  unit: Unit
  topic: Topic
}

export interface QuestionWithContext {
  subject: Subject
  unit: Unit
  topic: Topic
  question: Question
}

export function getAllTopics(subject: Subject): TopicWithContext[] {
  const list: TopicWithContext[] = []
  for (const unit of subject.units) {
    for (const topic of unit.topics) {
      list.push({ subject, unit, topic })
    }
  }
  return list
}

export function getAllQuestions(subject: Subject): QuestionWithContext[] {
  const list: QuestionWithContext[] = []
  for (const unit of subject.units) {
    for (const topic of unit.topics) {
      for (const question of topic.questions) {
        list.push({ subject, unit, topic, question })
      }
    }
  }
  return list
}

export function findTopicInSubject(
  subject: Subject,
  topicId: string,
): TopicWithContext | undefined {
  for (const unit of subject.units) {
    for (const topic of unit.topics) {
      if (topic.id === topicId) {
        return { subject, unit, topic }
      }
    }
  }
  return undefined
}

export function getTopicStats(topic: Topic, progress: UserProgress): {
  total: number
  attempted: number
  mastered: number
  pct: number
  status: MasteryStatus
} {
  const total = topic.questions.length
  let attempted = 0
  let mastered = 0

  for (const q of topic.questions) {
    const rec = progress.questions[q.id]
    if (rec && rec.attempts > 0) {
      attempted++
      if (rec.mastered) {
        mastered++
      }
    }
  }

  const pct = total === 0 ? 0 : Math.round((mastered / total) * 100)
  let status: MasteryStatus = 'not-started'
  if (total > 0 && mastered >= Math.ceil(total * 0.8)) {
    status = 'mastered'
  } else if (attempted > 0) {
    status = 'in-progress'
  }

  return { total, attempted, mastered, pct, status }
}

export function getUnitStats(unit: Unit, progress: UserProgress): {
  totalQuestions: number
  masteredQuestions: number
  masteredTopics: number
  totalTopics: number
  pct: number
} {
  let totalQuestions = 0
  let masteredQuestions = 0
  let masteredTopics = 0

  for (const topic of unit.topics) {
    const stats = getTopicStats(topic, progress)
    totalQuestions += stats.total
    masteredQuestions += stats.mastered
    if (stats.status === 'mastered') {
      masteredTopics++
    }
  }

  const pct =
    totalQuestions === 0
      ? 0
      : Math.round((masteredQuestions / totalQuestions) * 100)

  return {
    totalQuestions,
    masteredQuestions,
    masteredTopics,
    totalTopics: unit.topics.length,
    pct,
  }
}

export function getSubjectStats(subject: Subject, progress: UserProgress): {
  totalQuestions: number
  attemptedQuestions: number
  masteredQuestions: number
  masteredTopics: number
  totalTopics: number
  pct: number
  accuracyPct: number
} {
  let totalQuestions = 0
  let attemptedQuestions = 0
  let masteredQuestions = 0
  let masteredTopics = 0
  let totalTopics = 0
  let firstTryCount = 0

  for (const unit of subject.units) {
    for (const topic of unit.topics) {
      totalTopics++
      const stats = getTopicStats(topic, progress)
      totalQuestions += stats.total
      attemptedQuestions += stats.attempted
      masteredQuestions += stats.mastered
      if (stats.status === 'mastered') {
        masteredTopics++
      }
      for (const q of topic.questions) {
        const rec = progress.questions[q.id]
        if (rec?.firstTryCorrect) {
          firstTryCount++
        }
      }
    }
  }

  const pct =
    totalQuestions === 0
      ? 0
      : Math.round((masteredQuestions / totalQuestions) * 100)
  const accuracyPct =
    attemptedQuestions === 0
      ? 0
      : Math.round((firstTryCount / attemptedQuestions) * 100)

  return {
    totalQuestions,
    attemptedQuestions,
    masteredQuestions,
    masteredTopics,
    totalTopics,
    pct,
    accuracyPct,
  }
}

/** Deterministic string hash for reproducible shuffling without Math.random instability. */
export function hashString(input: string): number {
  let hash = 2166136261
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  const arr = [...items]
  let state = hashString(seed) || 1
  for (let i = arr.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const j = state % (i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Selects up to 10 spaced-repetition questions prioritising:
 * 1. Attempted but not yet mastered (weak questions)
 * 2. Unattempted questions spread across topics
 * 3. Oldest mastered questions for retention review
 */
export function buildQuickRecallQueue(
  subject: Subject,
  progress: UserProgress,
  count = 10,
): QuestionWithContext[] {
  const all = getAllQuestions(subject)
  const weak: QuestionWithContext[] = []
  const unattempted: QuestionWithContext[] = []
  const mastered: QuestionWithContext[] = []

  for (const item of all) {
    const rec = progress.questions[item.question.id]
    if (!rec || rec.attempts === 0) {
      unattempted.push(item)
    } else if (!rec.mastered || !rec.lastCorrect) {
      weak.push(item)
    } else {
      mastered.push(item)
    }
  }

  // Sort weak by oldest updated first (or fewest attempts), mastered by oldest updated first
  weak.sort((a, b) => {
    const ra = progress.questions[a.question.id]
    const rb = progress.questions[b.question.id]
    return (ra?.updatedAt ?? '').localeCompare(rb?.updatedAt ?? '')
  })

  mastered.sort((a, b) => {
    const ra = progress.questions[a.question.id]
    const rb = progress.questions[b.question.id]
    return (ra?.updatedAt ?? '').localeCompare(rb?.updatedAt ?? '')
  })

  // Spread unattempted across different topics (round-robin by topic)
  const byTopic = new Map<string, QuestionWithContext[]>()
  for (const item of unattempted) {
    const bucket = byTopic.get(item.topic.id) ?? []
    bucket.push(item)
    byTopic.set(item.topic.id, bucket)
  }
  const spreadUnattempted: QuestionWithContext[] = []
  const seed = new Date().toISOString().slice(0, 13) // rotates hourly
  const topicBuckets = seededShuffle([...byTopic.values()], `${subject.id}-${seed}`).map(
    (b) => seededShuffle(b, `${b[0].topic.id}-${seed}`),
  )
  let added = true
  while (added) {
    added = false
    for (const bucket of topicBuckets) {
      const next = bucket.shift()
      if (next) {
        spreadUnattempted.push(next)
        added = true
      }
    }
  }

  const combined = [...weak, ...spreadUnattempted, ...mastered]
  return combined.slice(0, count)
}

/**
 * Builds an exam-style drill for a topic, prioritising scenario, multi-mark,
 * and exam-challenge / core questions, with realistic time allocation.
 */
export function buildExamDrillQueue(
  ctx: TopicWithContext,
): QuestionWithContext[] {
  const weighted = ctx.topic.questions.map((question) => {
    let score = 0
    if (question.difficulty === 'exam-challenge') score += 4
    else if (question.difficulty === 'core') score += 2
    if (question.scenario) score += 3
    if (question.type === 'short-answer') score += 3
    if (question.marks >= 2) score += 2
    return {
      item: { subject: ctx.subject, unit: ctx.unit, topic: ctx.topic, question },
      score,
    }
  })

  weighted.sort((a, b) => b.score - a.score)
  // Take up to 8 exam-focused questions (or all if topic has <= 8)
  return weighted.slice(0, Math.min(8, weighted.length)).map((w) => w.item)
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function getQuestionTypeLabel(type: Question['type']): string {
  switch (type) {
    case 'mcq':
      return 'Multiple Choice'
    case 'multi-select':
      return 'Select All That Apply'
    case 'fill-blanks':
      return 'Fill the Blanks'
    case 'matching':
      return 'Match Pairs'
    case 'categorise':
      return 'Categorise'
    case 'short-answer':
      return 'Exam Scenario'
  }
}
