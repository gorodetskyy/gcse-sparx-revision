import {
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Sparkles,
  Square,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { ShortAnswerQuestion } from '../../types/quiz'

interface ShortAnswerRendererProps {
  question: ShortAnswerQuestion
  disabled: boolean
  attemptKey: number
  onSubmit: (result: {
    correct: boolean
    marksAwarded: number
    partial?: boolean
  }) => void
}

export function ShortAnswerRenderer({
  question,
  disabled,
  onSubmit,
}: ShortAnswerRendererProps) {
  const [answerText, setAnswerText] = useState('')
  const [phase, setPhase] = useState<'writing' | 'self-marking' | 'confirmed'>(
    'writing',
  )
  const [checkedPoints, setCheckedPoints] = useState<Record<string, boolean>>(
    {},
  )
  const [showModel, setShowModel] = useState(false)
  const [showNudge, setShowNudge] = useState(false)

  // Detect which mark-scheme points have keyword hits in the student's draft
  const keywordHits = useMemo(() => {
    const lower = answerText.toLowerCase()
    const hits: Record<string, boolean> = {}
    for (const ms of question.markScheme) {
      hits[ms.id] = ms.keywords.some((kw) => lower.includes(kw.toLowerCase()))
    }
    return hits
  }, [answerText, question.markScheme])

  const hitCount = useMemo(
    () => Object.values(keywordHits).filter(Boolean).length,
    [keywordHits],
  )

  const handleRevealMarkScheme = () => {
    if (answerText.trim().length < 10) return
    // Pre-tick points where keywords matched as a helpful starting point for honest self-marking
    const initial: Record<string, boolean> = {}
    for (const ms of question.markScheme) {
      initial[ms.id] = Boolean(keywordHits[ms.id])
    }
    setCheckedPoints(initial)
    setPhase('self-marking')
  }

  const toggleMarkPoint = (id: string) => {
    if (phase !== 'self-marking') return
    setCheckedPoints((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const awardedMarks = useMemo(() => {
    return question.markScheme.reduce(
      (sum, ms) => sum + (checkedPoints[ms.id] ? ms.marks : 0),
      0,
    )
  }, [checkedPoints, question.markScheme])

  const minPassMarks =
    question.minPassMarks ?? Math.ceil(question.marks * 0.6)

  const handleConfirmSelfMark = () => {
    if (phase !== 'self-marking' || disabled) return
    setPhase('confirmed')
    const passed = awardedMarks >= minPassMarks
    onSubmit({
      correct: passed,
      marksAwarded: awardedMarks,
      partial: !passed && awardedMarks > 0,
    })
  }

  const wordCount = answerText.trim()
    ? answerText.trim().split(/\s+/).length
    : 0

  return (
    <div className="space-y-4">
      {phase === 'writing' ? (
        <>
          <div className="space-y-2">
            <label
              htmlFor={`sa-input-${question.id}`}
              className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              <span>Write your full exam response below</span>
              <span className="font-mono text-slate-400 tabular-nums">
                {wordCount} {wordCount === 1 ? 'word' : 'words'}
              </span>
            </label>
            <textarea
              id={`sa-input-${question.id}`}
              rows={5}
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              disabled={disabled}
              placeholder={
                question.placeholder ??
                'Structure your answer clearly — aim to make one developed point per mark...'
              }
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
            />
          </div>

          {/* Non-spoiler live keyword coverage meter */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-700/80 dark:bg-slate-900/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span>
                  Live keyword cues spotted:{' '}
                  <strong className="font-mono tabular-nums">
                    {hitCount} / {question.markScheme.length}
                  </strong>{' '}
                  marking areas
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowNudge((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showNudge ? 'Hide hint' : 'Need a hint?'}
              </button>
            </div>

            <div className="mt-2.5 flex gap-1.5">
              {question.markScheme.map((ms, idx) => (
                <div
                  key={ms.id}
                  className={`h-2 flex-1 rounded-full transition-colors duration-200 ${
                    idx < hitCount
                      ? 'bg-teal-500 dark:bg-teal-400'
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>

            {showNudge && (
              <p className="sparx-enter mt-2.5 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                <strong>Hint:</strong> {question.hint}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {answerText.trim().length < 10
                ? 'Write at least a short sentence before checking the mark scheme.'
                : 'Ready to compare with the official mark scheme.'}
            </span>
            <button
              type="button"
              disabled={answerText.trim().length < 10 || disabled}
              onClick={handleRevealMarkScheme}
              className="sparx-press rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
            >
              Reveal Mark Scheme
            </button>
          </div>
        </>
      ) : (
        <div className="sparx-enter space-y-4">
          {/* Student's answer recap */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700/80 dark:bg-slate-900/50">
            <p className="mb-1 text-[11px] font-bold tracking-wide text-slate-400 uppercase dark:text-slate-500">
              Your Written Answer
            </p>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {answerText}
            </p>
          </div>

          {/* Official Mark-Scheme Checklist */}
          <div className="rounded-xl border border-indigo-200 bg-white p-4 dark:border-indigo-500/30 dark:bg-slate-900/60">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Official Mark-Scheme Self-Check
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tick every marking point you clearly explained (pass mark:{' '}
                  {minPassMarks}/{question.marks}).
                </p>
              </div>
              <span className="rounded-full bg-indigo-100 px-3 py-1 font-mono text-xs font-bold text-indigo-800 tabular-nums dark:bg-indigo-950 dark:text-indigo-200">
                {awardedMarks} / {question.marks} marks
              </span>
            </div>

            <div className="space-y-2">
              {question.markScheme.map((ms) => {
                const checked = Boolean(checkedPoints[ms.id])
                const matchedKw = Boolean(keywordHits[ms.id])
                return (
                  <button
                    key={ms.id}
                    type="button"
                    disabled={phase === 'confirmed'}
                    onClick={() => toggleMarkPoint(ms.id)}
                    className={`sparx-press flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                      checked
                        ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-500/60 dark:bg-emerald-950/35'
                        : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 dark:border-slate-700/80 dark:bg-slate-800/40'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm leading-snug font-medium text-slate-800 dark:text-slate-100">
                        {ms.point}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                          +{ms.marks} {ms.marks === 1 ? 'mark' : 'marks'}
                        </span>
                        {matchedKw && (
                          <span className="rounded bg-teal-100 px-1.5 py-0.5 text-[11px] font-semibold text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
                            Keyword detected in your answer
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Collapsible Model Answer */}
            <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowModel((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                {showModel ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
                {showModel
                  ? 'Hide Full-Marks Model Answer'
                  : 'View Full-Marks Model Answer'}
              </button>
              {showModel && (
                <div className="sparx-enter mt-2 rounded-lg border border-teal-200 bg-teal-50/60 p-3 text-sm leading-relaxed text-slate-800 dark:border-teal-500/30 dark:bg-teal-950/30 dark:text-slate-200">
                  {question.modelAnswer}
                </div>
              )}
            </div>
          </div>

          {phase === 'self-marking' && (
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setPhase('writing')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              >
                ← Edit my written answer
              </button>
              <button
                type="button"
                onClick={handleConfirmSelfMark}
                className="sparx-press rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400"
              >
                Confirm Self-Mark ({awardedMarks}/{question.marks})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
