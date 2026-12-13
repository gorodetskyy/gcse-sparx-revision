import { Check, Link2, RotateCcw, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { MatchingQuestion } from '../../types/quiz'
import { seededShuffle } from '../../utils/quizHelpers'

interface MatchingRendererProps {
  question: MatchingQuestion
  disabled: boolean
  revealCorrect: boolean
  attemptKey: number
  onSubmit: (result: { correct: boolean; marksAwarded: number }) => void
}

const PAIR_BADGE_COLORS = [
  'bg-indigo-600 text-white',
  'bg-teal-600 text-white',
  'bg-violet-600 text-white',
  'bg-amber-600 text-white',
  'bg-sky-600 text-white',
  'bg-pink-600 text-white',
]

export function MatchingRenderer({
  question,
  disabled,
  revealCorrect,
  attemptKey,
  onSubmit,
}: MatchingRendererProps) {
  // Shuffle right-hand column deterministically and avoid trivial 1-to-1 alignment
  const shuffledRight = useMemo(() => {
    let list = seededShuffle(question.pairs, `${question.id}-right-${attemptKey}`)
    if (
      list.length >= 2 &&
      list.every((item, idx) => item.id === question.pairs[idx].id)
    ) {
      list = [...list.slice(1), list[0]]
    }
    return list
  }, [question.id, question.pairs, attemptKey])

  // Maps left pairId -> selected right pairId
  const [matches, setMatches] = useState<Record<string, string>>({})
  const [activeLeft, setActiveLeft] = useState<string | null>(null)
  const [activeRight, setActiveRight] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const pairOrder = useMemo(() => {
    const map = new Map<string, number>()
    question.pairs.forEach((p, idx) => map.set(p.id, idx))
    return map
  }, [question.pairs])

  // Reverse lookup rightId -> leftId
  const rightToLeft = useMemo(() => {
    const rev: Record<string, string> = {}
    for (const [l, r] of Object.entries(matches)) {
      rev[r] = l
    }
    return rev
  }, [matches])

  const linkPair = (leftId: string, rightId: string) => {
    setMatches((prev) => {
      const next = { ...prev }
      // Remove any existing assignment pointing to rightId
      for (const [existingL, existingR] of Object.entries(next)) {
        if (existingR === rightId) delete next[existingL]
      }
      next[leftId] = rightId
      return next
    })
    setActiveLeft(null)
    setActiveRight(null)
  }

  const handleLeftClick = (leftId: string) => {
    if (disabled || submitted) return
    if (activeRight) {
      linkPair(leftId, activeRight)
      return
    }
    if (activeLeft === leftId) {
      setActiveLeft(null)
    } else if (matches[leftId]) {
      // Unlink when clicking an already paired left term without active right
      setMatches((prev) => {
        const next = { ...prev }
        delete next[leftId]
        return next
      })
      setActiveLeft(leftId)
    } else {
      setActiveLeft(leftId)
    }
  }

  const handleRightClick = (rightId: string) => {
    if (disabled || submitted) return
    if (activeLeft) {
      linkPair(activeLeft, rightId)
      return
    }
    if (activeRight === rightId) {
      setActiveRight(null)
    } else if (rightToLeft[rightId]) {
      const ownerLeft = rightToLeft[rightId]
      setMatches((prev) => {
        const next = { ...prev }
        delete next[ownerLeft]
        return next
      })
      setActiveRight(rightId)
    } else {
      setActiveRight(rightId)
    }
  }

  const allPaired = Object.keys(matches).length === question.pairs.length

  const handleCheck = () => {
    if (!allPaired || disabled || submitted) return
    setSubmitted(true)
    const correctPairs = question.pairs.filter(
      (p) => matches[p.id] === p.id,
    ).length
    const isAllCorrect = correctPairs === question.pairs.length
    onSubmit({
      correct: isAllCorrect,
      marksAwarded: isAllCorrect ? question.marks : 0,
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Link2 className="h-3.5 w-3.5 text-indigo-500" />
          Click a term on the left, then click its matching description on the
          right.
        </span>
        {!submitted && Object.keys(matches).length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMatches({})
              setActiveLeft(null)
              setActiveRight(null)
            }}
            className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset pairs
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Left column: Terms */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold tracking-wide text-slate-400 uppercase dark:text-slate-500">
            Terms
          </p>
          {question.pairs.map((pair, idx) => {
            const matchedRightId = matches[pair.id]
            const isSelected = activeLeft === pair.id
            const isCorrect = submitted && matchedRightId === pair.id
            const isWrong = submitted && matchedRightId !== pair.id
            const colorClass =
              PAIR_BADGE_COLORS[idx % PAIR_BADGE_COLORS.length]

            let cls =
              'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-700/80 dark:bg-slate-900/40 dark:hover:border-indigo-500/60'
            if (submitted) {
              cls = isCorrect
                ? 'border-emerald-500 bg-emerald-50/75 dark:border-emerald-400 dark:bg-emerald-950/35'
                : 'border-rose-400 bg-rose-50/75 dark:border-rose-500 dark:bg-rose-950/35'
            } else if (isSelected) {
              cls =
                'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-500/25 dark:border-indigo-400 dark:bg-indigo-950/50'
            } else if (matchedRightId) {
              cls =
                'border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-800/70'
            }

            return (
              <button
                key={pair.id}
                type="button"
                disabled={disabled || submitted}
                onClick={() => handleLeftClick(pair.id)}
                className={`sparx-press flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left text-sm font-semibold text-slate-800 dark:text-slate-100 ${cls}`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                      matchedRightId || isSelected
                        ? colorClass
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span>{pair.left}</span>
                </span>
                {submitted && isCorrect && (
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                )}
                {submitted && isWrong && (
                  <X className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
              </button>
            )
          })}
        </div>

        {/* Right column: Descriptions */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold tracking-wide text-slate-400 uppercase dark:text-slate-500">
            Descriptions
          </p>
          {shuffledRight.map((pair) => {
            const ownerLeftId = rightToLeft[pair.id]
            const ownerIdx =
              ownerLeftId !== undefined ? pairOrder.get(ownerLeftId) : undefined
            const isSelected = activeRight === pair.id
            const isCorrect = submitted && ownerLeftId === pair.id
            const isWrong = submitted && ownerLeftId !== pair.id
            const correctIdx = pairOrder.get(pair.id) ?? 0

            let cls =
              'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-700/80 dark:bg-slate-900/40 dark:hover:border-indigo-500/60'
            if (submitted) {
              cls = isCorrect
                ? 'border-emerald-500 bg-emerald-50/75 dark:border-emerald-400 dark:bg-emerald-950/35'
                : 'border-rose-400 bg-rose-50/75 dark:border-rose-500 dark:bg-rose-950/35'
            } else if (isSelected) {
              cls =
                'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-500/25 dark:border-indigo-400 dark:bg-indigo-950/50'
            } else if (ownerLeftId) {
              cls =
                'border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-800/70'
            }

            return (
              <button
                key={pair.id}
                type="button"
                disabled={disabled || submitted}
                onClick={() => handleRightClick(pair.id)}
                className={`sparx-press flex w-full items-start justify-between gap-2.5 rounded-xl border p-3 text-left text-sm leading-snug text-slate-700 dark:text-slate-200 ${cls}`}
              >
                <span className="flex-1">{pair.right}</span>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  {ownerIdx !== undefined && (
                    <span
                      className={`flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 font-mono text-xs font-bold ${
                        PAIR_BADGE_COLORS[ownerIdx % PAIR_BADGE_COLORS.length]
                      }`}
                    >
                      {ownerIdx + 1}
                    </span>
                  )}
                  {submitted && isWrong && revealCorrect && (
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                      #{correctIdx + 1}
                    </span>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {!submitted && (
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
            {Object.keys(matches).length} / {question.pairs.length} paired
          </span>
          <button
            type="button"
            disabled={!allPaired || disabled}
            onClick={handleCheck}
            className="sparx-press rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
          >
            Check Pairs
          </button>
        </div>
      )}
    </div>
  )
}
