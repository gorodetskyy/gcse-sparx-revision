import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { KnowledgeDrawer } from '../components/KnowledgeDrawer'
import { CategoriseRenderer } from '../components/questions/CategoriseRenderer'
import { FillBlanksRenderer } from '../components/questions/FillBlanksRenderer'
import { MatchingRenderer } from '../components/questions/MatchingRenderer'
import { McqRenderer } from '../components/questions/McqRenderer'
import { MultiSelectRenderer } from '../components/questions/MultiSelectRenderer'
import { ShortAnswerRenderer } from '../components/questions/ShortAnswerRenderer'
import { useProgress } from '../context/progressStore'
import { getSubjectById } from '../data/subjects'
import type { MasteryStatus, QuizMode } from '../types/quiz'
import {
  buildQuickRecallQueue,
  findTopicInSubject,
  getAllQuestions,
  getAllTopics,
  getQuestionTypeLabel,
  getTopicStats,
  type QuestionWithContext,
} from '../utils/quizHelpers'

interface QuizSessionPageProps {
  mode: QuizMode
}

interface QueueSlot {
  slotId: string
  item: QuestionWithContext
  isRequeued: boolean
  status: 'pending' | 'first-try' | 'retry-mastered' | 'missed' | 'skipped'
  attemptsOnSlot: number
  /** Pre-assigned non-repeating random letter slot (0..3) for MCQ items. */
  mcqTargetSlot?: number
}

function cryptoRandomInt(maxExclusive: number): number {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    return buf[0] % maxExclusive
  }
  return Math.floor(Math.random() * maxExclusive)
}

function cryptoShuffleList<T>(list: readonly T[]): T[] {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = cryptoRandomInt(i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Generates a balanced, non-repeating random sequence of MCQ letter slots (0..3)
 * so no two consecutive MCQs in a session ever share the same answer letter
 * and every topic session gets its own unique random pattern.
 */
function buildNonRepeatingMcqSlots(count: number): number[] {
  const out: number[] = []
  while (out.length < count) {
    const bag = cryptoShuffleList([0, 1, 2, 3])
    if (out.length > 0 && bag[0] === out[out.length - 1]) {
      ;[bag[0], bag[1]] = [bag[1], bag[0]]
    }
    out.push(...bag)
  }
  return out.slice(0, count)
}

interface FeedbackState {
  correct: boolean
  partial?: boolean
  marksAwarded: number
  isRetrySuccess: boolean
  requeueScheduled: boolean
  canRetryNow: boolean
}

const DIFFICULTY_STYLES = {
  foundation:
    'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  core: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  'exam-challenge':
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
} as const

const DIFFICULTY_LABELS = {
  foundation: 'Foundation',
  core: 'Core',
  'exam-challenge': 'Exam Question',
} as const

export function QuizSessionPage({ mode }: QuizSessionPageProps) {
  const { subjectId, topicId } = useParams<{
    subjectId: string
    topicId?: string
  }>()
  const location = useLocation()
  const sessionKey = `${subjectId ?? ''}-${mode}-${topicId ?? ''}-${location.key}`

  return (
    <QuizSessionInner
      key={sessionKey}
      mode={mode}
      subjectId={subjectId}
      topicId={topicId}
    />
  )
}

function QuizSessionInner({
  mode,
  subjectId,
  topicId,
}: {
  mode: QuizMode
  subjectId?: string
  topicId?: string
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const { progress, recordAttempt, recordSession } = useProgress()

  const subject = subjectId ? getSubjectById(subjectId) : undefined
  const routeState = (location.state ?? {}) as { questionIds?: string[] }

  const [initialQueue] = useState<QueueSlot[]>(() => {
    if (!subject) return []
    let items: QuestionWithContext[] = []

    if (mode === 'practice' && topicId) {
      const ctx = findTopicInSubject(subject, topicId)
      if (ctx) {
        const allItems = ctx.topic.questions.map((question) => ({
          subject: ctx.subject,
          unit: ctx.unit,
          topic: ctx.topic,
          question,
        }))
        // Randomly shuffle interactive questions per session while keeping long exam short-answer questions at the end
        const regular = cryptoShuffleList(
          allItems.filter((i) => i.question.type !== 'short-answer'),
        )
        const examWritten = allItems.filter(
          (i) => i.question.type === 'short-answer',
        )
        items = [...regular, ...examWritten]
      }
    } else if (mode === 'recall') {
      items = buildQuickRecallQueue(subject, progress, 10)
    } else if (mode === 'review-mistakes') {
      const all = getAllQuestions(subject)
      if (routeState.questionIds && routeState.questionIds.length > 0) {
        const idSet = new Set(routeState.questionIds)
        items = all.filter((q) => idSet.has(q.question.id))
      } else {
        items = all
          .filter((q) => {
            const rec = progress.questions[q.question.id]
            return rec && (!rec.mastered || !rec.lastCorrect)
          })
          .slice(0, 10)
      }
    }

    const mcqCount = items.filter((i) => i.question.type === 'mcq').length
    const mcqSlots = buildNonRepeatingMcqSlots(mcqCount)
    let mcqCursor = 0

    return items.map((item, idx) => ({
      slotId: `slot-${idx}-${item.question.id}`,
      item,
      isRequeued: false,
      status: 'pending',
      attemptsOnSlot: 0,
      mcqTargetSlot:
        item.question.type === 'mcq' ? mcqSlots[mcqCursor++] : undefined,
    }))
  })

  // Snapshot topic statuses at session start to detect newly mastered topics on finish
  const [initialTopicStatuses] = useState<Record<string, MasteryStatus>>(() => {
    if (!subject) return {}
    const snap: Record<string, MasteryStatus> = {}
    for (const { topic } of getAllTopics(subject)) {
      snap[topic.id] = getTopicStats(topic, progress).status
    }
    return snap
  })
  const sessionStartRef = useRef<number>(0)
  const recordedFinishRef = useRef<boolean>(false)

  useEffect(() => {
    sessionStartRef.current = Date.now()
  }, [])

  const [queue, setQueue] = useState<QueueSlot[]>(initialQueue)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [attemptKey, setAttemptKey] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [sessionXp, setSessionXp] = useState(0)
  const [sessionStreak, setSessionStreak] = useState(0)
  const [sessionBestStreak, setSessionBestStreak] = useState(0)
  const [missedIds, setMissedIds] = useState<string[]>([])
  const [requeuedOnceIds, setRequeuedOnceIds] = useState<Set<string>>(
    () => new Set(),
  )
  const [marksEarned, setMarksEarned] = useState(0)
  const [marksPossible, setMarksPossible] = useState(0)
  const [completed, setCompleted] = useState(false)

  const totalSessionMarks = useMemo(
    () => initialQueue.reduce((sum, s) => sum + s.item.question.marks, 0),
    [initialQueue],
  )

  const currentSlot = queue[currentIdx]
  const currentItem = currentSlot?.item

  // Count distinct initial questions for clean summary accuracy
  const initialCount = initialQueue.length
  const firstTryCount = useMemo(
    () => queue.filter((s) => !s.isRequeued && s.status === 'first-try').length,
    [queue],
  )
  const retryMasteredCount = useMemo(() => {
    const masteredIds = new Set(
      queue
        .filter((s) => s.status === 'retry-mastered')
        .map((s) => s.item.question.id),
    )
    return masteredIds.size
  }, [queue])
  const skippedCount = useMemo(() => {
    const skippedIds = new Set(
      queue
        .filter((s) => s.status === 'skipped')
        .map((s) => s.item.question.id),
    )
    return skippedIds.size
  }, [queue])

  // Record session summary once on completion
  useEffect(() => {
    if (!completed || recordedFinishRef.current || !subject || initialCount === 0)
      return
    recordedFinishRef.current = true
    const accuracyPct = Math.round((firstTryCount / initialCount) * 100)
    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - sessionStartRef.current) / 1000),
    )
    recordSession({
      id: `sess-${Date.now()}`,
      subjectId: subject.id,
      mode,
      topicId,
      completedAt: new Date().toISOString(),
      totalQuestions: initialCount,
      firstTryCorrect: firstTryCount,
      accuracyPct,
      xpEarned: sessionXp,
      durationSeconds,
    })
  }, [
    completed,
    subject,
    initialCount,
    firstTryCount,
    recordSession,
    mode,
    topicId,
    sessionXp,
  ])

  const newlyMasteredTopics = useMemo(() => {
    if (!completed || !subject) return []
    const unlocked: { code: string; title: string }[] = []
    for (const { topic } of getAllTopics(subject)) {
      const before = initialTopicStatuses[topic.id]
      const after = getTopicStats(topic, progress).status
      if (before !== 'mastered' && after === 'mastered') {
        unlocked.push({ code: topic.code, title: topic.title })
      }
    }
    return unlocked
  }, [completed, subject, progress, initialTopicStatuses])

  const handleQuestionSubmit = useCallback(
    (result: { correct: boolean; marksAwarded: number; partial?: boolean }) => {
      if (!currentSlot || !subject) return
      const q = currentSlot.item.question
      const isFirstTryOverall =
        !currentSlot.isRequeued &&
        currentSlot.attemptsOnSlot === 0 &&
        !missedIds.includes(q.id)

      const xpDelta = result.correct
        ? isFirstTryOverall
          ? q.marks * 15
          : q.marks * 8
        : 0

      recordAttempt({
        questionId: q.id,
        subjectId: subject.id,
        topicId: currentSlot.item.topic.id,
        correct: result.correct,
        firstTryInSession: isFirstTryOverall,
        marksAwarded: result.marksAwarded,
        maxMarks: q.marks,
        xpDelta,
      })

      if (!currentSlot.isRequeued && currentSlot.attemptsOnSlot === 0) {
        setMarksEarned((prev) => prev + result.marksAwarded)
        setMarksPossible((prev) => prev + q.marks)
      }

      if (result.correct) {
        setSessionXp((prev) => prev + xpDelta)
        setSessionStreak((prev) => {
          const next = prev + 1
          setSessionBestStreak((best) => Math.max(best, next))
          return next
        })

        const nextStatus = isFirstTryOverall ? 'first-try' : 'retry-mastered'
        let scheduledReinforcement = false

        setQueue((prev) => {
          const updated = prev.map((slot, i) =>
            i === currentIdx
              ? {
                  ...slot,
                  status: nextStatus as QueueSlot['status'],
                  attemptsOnSlot: slot.attemptsOnSlot + 1,
                }
              : slot,
          )

          // Sparx Mastery Loop: if student needed a retry on an initial slot
          // and there are >= 2 slots ahead, schedule one spaced re-check later in session
          const remainingAhead = updated.length - 1 - currentIdx
          if (
            !currentSlot.isRequeued &&
            !isFirstTryOverall &&
            remainingAhead >= 2 &&
            !requeuedOnceIds.has(q.id)
          ) {
            scheduledReinforcement = true
            const insertAt = Math.min(updated.length, currentIdx + 3)
            const recheckSlot: QueueSlot = {
              slotId: `recheck-${Date.now()}-${q.id}`,
              item: currentSlot.item,
              isRequeued: true,
              status: 'pending',
              attemptsOnSlot: 0,
              mcqTargetSlot:
                q.type === 'mcq'
                  ? ((currentSlot.mcqTargetSlot ?? 0) + 1 + cryptoRandomInt(3)) % 4
                  : undefined,
            }
            updated.splice(insertAt, 0, recheckSlot)
          }
          return updated
        })

        if (scheduledReinforcement) {
          setRequeuedOnceIds((prev) => new Set(prev).add(q.id))
        }

        setFeedback({
          correct: true,
          marksAwarded: result.marksAwarded,
          isRetrySuccess: !isFirstTryOverall,
          requeueScheduled: scheduledReinforcement,
          canRetryNow: false,
        })
      } else {
        setSessionStreak(0)
        setMissedIds((prev) => (prev.includes(q.id) ? prev : [...prev, q.id]))

        setQueue((prev) =>
          prev.map((slot, i) =>
            i === currentIdx
              ? {
                  ...slot,
                  attemptsOnSlot: slot.attemptsOnSlot + 1,
                }
              : slot,
          ),
        )

        setFeedback({
          correct: false,
          partial: result.partial,
          marksAwarded: result.marksAwarded,
          isRetrySuccess: false,
          requeueScheduled: false,
          canRetryNow: true,
        })
      }
    },
    [currentSlot, subject, missedIds, recordAttempt, currentIdx, requeuedOnceIds],
  )

  const handleContinue = useCallback(() => {
    setFeedback(null)
    setAttemptKey(0)
    if (currentIdx + 1 >= queue.length) {
      setCompleted(true)
    } else {
      setCurrentIdx((prev) => prev + 1)
    }
  }, [currentIdx, queue.length])

  const handleTryAgainNow = useCallback(() => {
    setFeedback(null)
    setAttemptKey((prev) => prev + 1)
  }, [])

  const handleRequeueLater = useCallback(() => {
    if (!currentSlot) return
    const q = currentSlot.item.question
    setQueue((prev) => {
      const updated = prev.map((slot, i) =>
        i === currentIdx ? { ...slot, status: 'missed' as const } : slot,
      )
      const insertAt = Math.min(updated.length, currentIdx + 3)
      updated.splice(insertAt, 0, {
        slotId: `requeue-${Date.now()}-${q.id}`,
        item: currentSlot.item,
        isRequeued: true,
        status: 'pending',
        attemptsOnSlot: 0,
        mcqTargetSlot:
          q.type === 'mcq'
            ? ((currentSlot.mcqTargetSlot ?? 0) + 1 + cryptoRandomInt(3)) % 4
            : undefined,
      })
      return updated
    })
    setRequeuedOnceIds((prev) => new Set(prev).add(q.id))
    setFeedback(null)
    setAttemptKey(0)
    setCurrentIdx((prev) => prev + 1)
  }, [currentSlot, currentIdx])

  const handleSkipQuestion = useCallback(() => {
    if (!currentSlot || !subject) return
    const q = currentSlot.item.question

    // Record as incorrect (0 marks, 0 XP, not mastered) if not already recorded on this turn
    if (feedback === null) {
      recordAttempt({
        questionId: q.id,
        subjectId: subject.id,
        topicId: currentSlot.item.topic.id,
        correct: false,
        firstTryInSession: false,
        marksAwarded: 0,
        maxMarks: q.marks,
        xpDelta: 0,
      })

      if (!currentSlot.isRequeued && currentSlot.attemptsOnSlot === 0) {
        setMarksPossible((prev) => prev + q.marks)
      }
    }

    setSessionStreak(0)
    setMissedIds((prev) => (prev.includes(q.id) ? prev : [...prev, q.id]))
    setQueue((prev) =>
      prev.map((slot, i) =>
        i === currentIdx ? { ...slot, status: 'skipped' as const } : slot,
      ),
    )

    setFeedback(null)
    setAttemptKey(0)
    if (currentIdx + 1 >= queue.length) {
      setCompleted(true)
    } else {
      setCurrentIdx((prev) => prev + 1)
    }
  }, [currentSlot, subject, feedback, recordAttempt, currentIdx, queue.length])

  // Enter keyboard shortcut to continue once feedback is shown (when not typing)
  useEffect(() => {
    if (!feedback || drawerOpen || completed) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        if (feedback.correct) {
          handleContinue()
        } else if (feedback.canRetryNow) {
          handleTryAgainNow()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [feedback, drawerOpen, completed, handleContinue, handleTryAgainNow])

  if (!subject) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Subject not found
        </h1>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Subject Hub
        </Link>
      </main>
    )
  }

  if (queue.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-[#151E30]">
          <CheckCircle2 className="mx-auto h-12 w-12 text-teal-500" />
          <h1 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
            No questions waiting in this set
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            You&apos;ve cleared every mistake in this queue. Head back to the
            Topic Map to tackle another section!
          </p>
          <Link
            to={`/subject/${subject.id}`}
            className="sparx-press mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Topic Map
          </Link>
        </div>
      </main>
    )
  }

  // End-of-Session Summary Screen
  if (completed) {
    const accuracyPct =
      initialCount > 0 ? Math.round((firstTryCount / initialCount) * 100) : 0
    const modeTitle =
      mode === 'recall'
        ? 'Quick Recall Mix Complete'
        : mode === 'review-mistakes'
          ? 'Mistakes Review Complete'
          : 'Practice Complete'

    return (
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="sparx-enter overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#151E30]">
          <div className="bg-gradient-to-r from-[#121E3D] via-[#1B2C59] to-[#113148] px-6 py-8 text-center text-white">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/40">
              <Trophy className="h-7 w-7" />
            </span>
            <h1 className="mt-4 text-2xl font-extrabold tracking-tight">
              {modeTitle}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              {currentItem
                ? mode === 'recall'
                  ? `${subject.name} · Spaced-Repetition Mix`
                  : `${currentItem.topic.code} — ${currentItem.topic.title}`
                : subject.name}
            </p>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            {/* Key metrics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-900/50">
                <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  1st-Try Accuracy
                </span>
                <span className="mt-1 block text-2xl font-extrabold text-teal-600 tabular-nums dark:text-teal-400">
                  {accuracyPct}%
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-900/50">
                <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  XP Earned
                </span>
                <span className="mt-1 block text-2xl font-extrabold text-indigo-600 tabular-nums dark:text-indigo-400">
                  +{sessionXp}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-900/50">
                <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Best Streak
                </span>
                <span className="mt-1 block text-2xl font-extrabold text-amber-600 tabular-nums dark:text-amber-400">
                  {sessionBestStreak}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-900/50">
                <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Marks Scored
                </span>
                <span className="mt-1 block text-2xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                  {marksEarned}
                  <span className="text-sm font-semibold text-slate-400">
                    /{marksPossible || totalSessionMarks}
                  </span>
                </span>
              </div>
            </div>

            {/* Breakdown strip */}
            <div className="flex flex-wrap items-center justify-center gap-4 rounded-xl bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600 dark:bg-slate-900/50 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                {firstTryCount} first-try correct
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                {retryMasteredCount} mastered on retry
              </span>
              {skippedCount > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                  {skippedCount} skipped
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                {missedIds.length} needed extra practice
              </span>
            </div>

            {/* Newly Mastered Topics */}
            {newlyMasteredTopics.length > 0 && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/35">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  <Award className="h-4 w-4" />
                  <span>Newly Mastered Topics!</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {newlyMasteredTopics.map((t) => (
                    <span
                      key={t.code}
                      className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs dark:bg-emerald-900/60 dark:text-emerald-200"
                    >
                      {t.code} · {t.title}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {missedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/subject/${subject.id}/review`, {
                      state: { questionIds: missedIds },
                    })
                  }
                  className="sparx-press inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-xs hover:bg-amber-400"
                >
                  <RotateCcw className="h-4 w-4" />
                  Review Mistakes ({missedIds.length})
                </button>
              )}

              <Link
                to={`/subject/${subject.id}`}
                className="sparx-press inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                Back to Topic Map
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  const question = currentItem.question
  const revealCorrect =
    Boolean(feedback?.correct) || currentSlot.attemptsOnSlot >= 2

  return (
    <>
      <div className="min-h-[calc(100vh-4rem)] pb-14">
        {/* Sparx In-Quiz Session Bar */}
        <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#151E30]">
          <div className="mx-auto max-w-4xl space-y-3 px-4 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5">
                <Link
                  to={`/subject/${subject.id}`}
                  className="sparx-press inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Exit
                </Link>
                <span className="rounded-lg bg-[#121E3D] px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-indigo-600">
                  {question.id}
                </span>
                {currentSlot.isRequeued && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    Re-queued Review
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 tabular-nums dark:bg-amber-950/50 dark:text-amber-300"
                  title="Session streak"
                >
                  <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  {sessionStreak}
                </span>

                <span
                  className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-700 tabular-nums dark:bg-teal-950/50 dark:text-teal-300"
                  title="Session XP"
                >
                  <Zap className="h-3.5 w-3.5 fill-teal-500 text-teal-500" />+
                  {sessionXp}
                </span>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="sparx-press inline-flex items-center gap-1.5 rounded-lg border border-teal-300 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800 hover:bg-teal-100 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-900/60"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Need Help?
                </button>
              </div>
            </div>

            {/* Visual Progress Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {queue.map((slot, idx) => {
                const isCurrent = idx === currentIdx
                let pillClass =
                  'border-slate-300 bg-transparent dark:border-slate-700'

                if (slot.status === 'first-try') {
                  pillClass =
                    'border-emerald-500 bg-emerald-500 dark:border-emerald-400 dark:bg-emerald-400'
                } else if (slot.status === 'retry-mastered') {
                  pillClass =
                    'border-amber-500 bg-amber-500 dark:border-amber-400 dark:bg-amber-400'
                } else if (slot.status === 'missed') {
                  pillClass =
                    'border-rose-400 bg-rose-400/75 dark:border-rose-500 dark:bg-rose-500/75'
                } else if (slot.status === 'skipped') {
                  pillClass =
                    'border-slate-400 bg-slate-300 dark:border-slate-500 dark:bg-slate-600'
                } else if (isCurrent) {
                  pillClass =
                    'border-indigo-600 bg-indigo-600 ring-2 ring-indigo-500/30 dark:border-indigo-400 dark:bg-indigo-400'
                } else if (slot.isRequeued) {
                  pillClass =
                    'border-dashed border-amber-500 bg-amber-50 dark:bg-amber-950/40'
                }

                return (
                  <div
                    key={slot.slotId}
                    title={`Q${idx + 1}: ${slot.item.question.id}${slot.status === 'skipped' ? ' (Skipped)' : slot.isRequeued ? ' (Re-queued)' : ''}`}
                    className={`h-2.5 min-w-[20px] flex-1 rounded-full border transition-colors ${pillClass}`}
                  />
                )
              })}
              <span className="ml-2 shrink-0 font-mono text-xs font-bold text-slate-500 tabular-nums dark:text-slate-400">
                {currentIdx + 1}/{queue.length}
              </span>
            </div>
          </div>
        </div>

        {/* Centered Crisp White Question Card */}
        <main className="mx-auto mt-6 max-w-3xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-[#151E30]">
            {/* Card Metadata Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-6 py-3.5 dark:border-slate-800 dark:bg-slate-900/40">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                  {currentItem.topic.code}
                </span>
                <span className="text-slate-400">·</span>
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  {currentItem.topic.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {getQuestionTypeLabel(question.type)}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${DIFFICULTY_STYLES[question.difficulty]}`}
                >
                  {DIFFICULTY_LABELS[question.difficulty]}
                </span>
                <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-slate-700">
                  {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
                </span>
              </div>
            </div>

            {/* Question Body */}
            <div className="space-y-5 p-6 sm:p-7">
              {question.scenario && (
                <div className="rounded-xl border-l-4 border-indigo-600 bg-indigo-50/60 px-4 py-3.5 text-sm leading-relaxed text-slate-700 dark:border-indigo-400 dark:bg-indigo-950/30 dark:text-slate-200">
                  <span className="mb-1 block text-[11px] font-bold tracking-wide text-indigo-700 uppercase dark:text-indigo-300">
                    Scenario
                  </span>
                  {question.scenario}
                </div>
              )}

              <h1 className="text-lg leading-snug font-bold text-slate-900 sm:text-xl dark:text-white">
                {question.prompt}
              </h1>

              {/* Active Interactive Renderer */}
              <div className="pt-1">
                {question.type === 'mcq' && (
                  <McqRenderer
                    key={`${currentSlot.slotId}-${attemptKey}`}
                    question={question}
                    disabled={feedback !== null}
                    revealCorrect={revealCorrect}
                    attemptKey={attemptKey}
                    targetCorrectSlot={currentSlot.mcqTargetSlot}
                    onSubmit={handleQuestionSubmit}
                  />
                )}
                {question.type === 'multi-select' && (
                  <MultiSelectRenderer
                    key={`${currentSlot.slotId}-${attemptKey}`}
                    question={question}
                    disabled={feedback !== null}
                    revealCorrect={revealCorrect}
                    attemptKey={attemptKey}
                    onSubmit={handleQuestionSubmit}
                  />
                )}
                {question.type === 'fill-blanks' && (
                  <FillBlanksRenderer
                    key={`${currentSlot.slotId}-${attemptKey}`}
                    question={question}
                    disabled={feedback !== null}
                    revealCorrect={revealCorrect}
                    attemptKey={attemptKey}
                    onSubmit={handleQuestionSubmit}
                  />
                )}
                {question.type === 'matching' && (
                  <MatchingRenderer
                    key={`${currentSlot.slotId}-${attemptKey}`}
                    question={question}
                    disabled={feedback !== null}
                    revealCorrect={revealCorrect}
                    attemptKey={attemptKey}
                    onSubmit={handleQuestionSubmit}
                  />
                )}
                {question.type === 'categorise' && (
                  <CategoriseRenderer
                    key={`${currentSlot.slotId}-${attemptKey}`}
                    question={question}
                    disabled={feedback !== null}
                    revealCorrect={revealCorrect}
                    attemptKey={attemptKey}
                    onSubmit={handleQuestionSubmit}
                  />
                )}
                {question.type === 'short-answer' && (
                  <ShortAnswerRenderer
                    key={`${currentSlot.slotId}-${attemptKey}`}
                    question={question}
                    disabled={feedback !== null}
                    attemptKey={attemptKey}
                    onSubmit={handleQuestionSubmit}
                  />
                )}
              </div>
            </div>

            {/* Skip footer strip while question is unanswered */}
            {!feedback && (
              <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-3 sm:px-7 dark:border-slate-800 dark:bg-slate-900/35">
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  Not sure? Check Need Help? or skip without credit.
                </span>
                <button
                  type="button"
                  onClick={handleSkipQuestion}
                  className="sparx-press inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  Skip Question
                </button>
              </div>
            )}

            {/* Immediate Feedback Banner */}
            {feedback && (
              <div
                className={`sparx-enter border-t px-6 py-5 sm:px-7 ${
                  feedback.correct
                    ? feedback.isRetrySuccess
                      ? 'border-amber-200 bg-amber-50/90 dark:border-amber-800/80 dark:bg-amber-950/40'
                      : 'border-emerald-200 bg-emerald-50/90 dark:border-emerald-800/80 dark:bg-emerald-950/40'
                    : 'border-rose-200 bg-rose-50/90 dark:border-rose-800/80 dark:bg-rose-950/40'
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      {feedback.correct ? (
                        <CheckCircle2
                          className={`h-5 w-5 shrink-0 ${
                            feedback.isRetrySuccess
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                        />
                      ) : (
                        <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                      <h2
                        className={`text-sm font-extrabold sm:text-base ${
                          feedback.correct
                            ? feedback.isRetrySuccess
                              ? 'text-amber-900 dark:text-amber-200'
                              : 'text-emerald-900 dark:text-emerald-200'
                            : 'text-rose-900 dark:text-rose-200'
                        }`}
                      >
                        {feedback.correct
                          ? feedback.isRetrySuccess
                            ? 'Mastered on retry!'
                            : 'Spot on! First-try mastery'
                          : feedback.partial
                            ? `Partial credit (${feedback.marksAwarded}/${question.marks}) — review and sharpen your points`
                            : 'Not quite there yet — use the hint and try again'}
                      </h2>
                    </div>

                    {!feedback.correct && (
                      <p className="flex items-start gap-1.5 text-xs leading-relaxed font-semibold text-amber-900 sm:text-sm dark:text-amber-200">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span>
                          <strong>Hint:</strong> {question.hint}
                        </span>
                      </p>
                    )}

                    <p
                      className={`text-xs leading-relaxed sm:text-sm ${
                        feedback.correct
                          ? feedback.isRetrySuccess
                            ? 'text-amber-900/90 dark:text-amber-100/90'
                            : 'text-emerald-900/90 dark:text-emerald-100/90'
                          : 'text-rose-900/90 dark:text-rose-100/90'
                      }`}
                    >
                      {question.explanation}
                    </p>

                    {feedback.requeueScheduled && (
                      <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                        Sparx Mastery Loop: we&apos;ve scheduled a quick
                        re-check of this concept later in the session to lock it
                        in.
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {feedback.correct ? (
                      <button
                        type="button"
                        onClick={handleContinue}
                        className="sparx-press inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                      >
                        {currentIdx + 1 >= queue.length
                          ? 'Finish Session'
                          : 'Continue'}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={handleSkipQuestion}
                          className="sparx-press inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          <SkipForward className="h-3.5 w-3.5" />
                          Skip
                        </button>
                        <button
                          type="button"
                          onClick={handleRequeueLater}
                          className="sparx-press rounded-xl border border-rose-300 bg-white px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-700 dark:bg-slate-900 dark:text-rose-300 dark:hover:bg-rose-950/60"
                        >
                          Re-queue Later
                        </button>
                        <button
                          type="button"
                          onClick={handleTryAgainNow}
                          className="sparx-press inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-xs hover:bg-amber-400"
                        >
                          <RotateCcw className="h-4 w-4" />
                          Try Again
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      <KnowledgeDrawer
        topic={currentItem.topic}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  )
}
