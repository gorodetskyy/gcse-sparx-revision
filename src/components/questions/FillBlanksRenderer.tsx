import { RotateCcw } from 'lucide-react'
import { Fragment, useMemo, useState } from 'react'
import type { FillBlanksQuestion } from '../../types/quiz'
import { seededShuffle } from '../../utils/quizHelpers'

interface FillBlanksRendererProps {
  question: FillBlanksQuestion
  disabled: boolean
  revealCorrect: boolean
  attemptKey: number
  onSubmit: (result: { correct: boolean; marksAwarded: number }) => void
}

export function FillBlanksRenderer({
  question,
  disabled,
  revealCorrect,
  attemptKey,
  onSubmit,
}: FillBlanksRendererProps) {
  const blankCount = question.answers.length
  const shuffledBank = useMemo(
    () =>
      seededShuffle(
        question.wordBank.map((word, idx) => ({ id: idx, word })),
        `${question.id}-bank-${attemptKey}`,
      ),
    [question.id, question.wordBank, attemptKey],
  )

  // Stores the bank item index placed into each blank, or null if empty
  const [slots, setSlots] = useState<(number | null)[]>(() =>
    Array.from({ length: blankCount }, () => null),
  )
  const [activeBlank, setActiveBlank] = useState<number>(0)
  const [submitted, setSubmitted] = useState(false)

  const usedBankIds = useMemo(
    () => new Set(slots.filter((v): v is number => v !== null)),
    [slots],
  )

  const getWordByBankId = (bankId: number | null) =>
    bankId === null ? null : question.wordBank[bankId] ?? null

  const handleChipClick = (bankId: number) => {
    if (disabled || submitted || usedBankIds.has(bankId)) return
    const next = [...slots]
    let target = activeBlank
    if (target < 0 || target >= blankCount || next[target] !== null) {
      target = next.findIndex((s) => s === null)
    }
    if (target === -1) return
    next[target] = bankId
    setSlots(next)
    const nextOpen = next.findIndex((s) => s === null)
    setActiveBlank(nextOpen === -1 ? target : nextOpen)
  }

  const handleBlankClick = (blankIdx: number) => {
    if (disabled || submitted) return
    if (slots[blankIdx] !== null) {
      const next = [...slots]
      next[blankIdx] = null
      setSlots(next)
    }
    setActiveBlank(blankIdx)
  }

  const handleClear = () => {
    if (disabled || submitted) return
    setSlots(Array.from({ length: blankCount }, () => null))
    setActiveBlank(0)
  }

  const allFilled = slots.every((s) => s !== null)

  const handleCheck = () => {
    if (!allFilled || disabled || submitted) return
    setSubmitted(true)
    const isAllCorrect = slots.every(
      (bankId, idx) => getWordByBankId(bankId) === question.answers[idx],
    )
    onSubmit({
      correct: isAllCorrect,
      marksAwarded: isAllCorrect ? question.marks : 0,
    })
  }

  return (
    <div className="space-y-5">
      {/* Sentence with inline clickable blanks */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-[15px] leading-9 text-slate-800 sm:p-5 sm:text-base sm:leading-10 dark:border-slate-700/80 dark:bg-slate-900/50 dark:text-slate-100">
        {question.segments.map((segment, idx) => {
          const isLastSegment = idx === question.segments.length - 1
          const bankId = slots[idx] ?? null
          const filledWord = getWordByBankId(bankId)
          const isSlotCorrect =
            submitted && filledWord === question.answers[idx]
          const isSlotWrong = submitted && filledWord !== question.answers[idx]

          let slotStyle =
            'border-dashed border-slate-400 bg-white text-slate-400 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-500'
          if (submitted) {
            if (isSlotCorrect) {
              slotStyle =
                'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-200'
            } else if (isSlotWrong) {
              slotStyle =
                'border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-400 dark:bg-rose-950/50 dark:text-rose-200'
            }
          } else if (filledWord) {
            slotStyle =
              activeBlank === idx
                ? 'border-indigo-600 bg-indigo-100 text-indigo-900 ring-2 ring-indigo-500/25 dark:border-indigo-400 dark:bg-indigo-900/60 dark:text-indigo-100'
                : 'border-indigo-400 bg-indigo-50 text-indigo-900 hover:bg-indigo-100 dark:border-indigo-500/70 dark:bg-indigo-950/50 dark:text-indigo-200'
          } else if (activeBlank === idx) {
            slotStyle =
              'border-indigo-600 bg-indigo-50/70 text-indigo-500 ring-2 ring-indigo-500/25 dark:border-indigo-400 dark:bg-indigo-950/40 dark:text-indigo-300'
          }

          return (
            <Fragment key={idx}>
              <span>{segment}</span>
              {!isLastSegment && (
                <span className="mx-1 inline-flex flex-wrap items-center gap-1 align-baseline">
                  <button
                    type="button"
                    disabled={disabled || submitted}
                    onClick={() => handleBlankClick(idx)}
                    title={
                      filledWord
                        ? 'Click to remove word'
                        : `Select blank ${idx + 1}`
                    }
                    className={`sparx-press inline-flex min-w-[96px] items-center justify-center rounded-lg border-2 px-2.5 py-0.5 text-sm font-bold leading-6 ${slotStyle}`}
                  >
                    {filledWord ?? `Blank ${idx + 1}`}
                  </button>
                  {isSlotWrong && revealCorrect && (
                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                      → {question.answers[idx]}
                    </span>
                  )}
                </span>
              )}
            </Fragment>
          )
        })}
      </div>

      {/* Word Bank */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Word Bank (click a chip to fill the highlighted blank)
          </span>
          {!submitted && slots.some((s) => s !== null) && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear blanks
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {shuffledBank.map((chip) => {
            const isUsed = usedBankIds.has(chip.id)
            return (
              <button
                key={chip.id}
                type="button"
                disabled={disabled || submitted || isUsed}
                onClick={() => handleChipClick(chip.id)}
                className={`sparx-press rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isUsed
                    ? 'cursor-default border-slate-200 bg-slate-100 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-600'
                    : 'border-slate-300 bg-white text-slate-800 shadow-2xs hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:bg-indigo-950/40'
                }`}
              >
                {chip.word}
              </button>
            )
          })}
        </div>
      </div>

      {!submitted && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            disabled={!allFilled || disabled}
            onClick={handleCheck}
            className="sparx-press rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
          >
            Check Sentence
          </button>
        </div>
      )}
    </div>
  )
}
