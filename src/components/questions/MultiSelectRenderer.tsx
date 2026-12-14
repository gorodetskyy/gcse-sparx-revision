import { Check, Square, SquareCheck, X } from 'lucide-react'
import { useState } from 'react'
import type { MultiSelectQuestion } from '../../types/quiz'

interface MultiSelectRendererProps {
  question: MultiSelectQuestion
  disabled: boolean
  revealCorrect: boolean
  attemptKey: number
  onSubmit: (result: { correct: boolean; marksAwarded: number }) => void
}

interface ShuffledOption {
  text: string
  originalIndex: number
}

function shuffleOptions(options: readonly string[]): ShuffledOption[] {
  const arr: ShuffledOption[] = options.map((text, originalIndex) => ({
    text,
    originalIndex,
  }))
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function MultiSelectRenderer({
  question,
  disabled,
  revealCorrect,
  onSubmit,
}: MultiSelectRendererProps) {
  const [shuffledOptions] = useState<ShuffledOption[]>(() =>
    shuffleOptions(question.options),
  )
  // Stores selected originalIndex values
  const [selected, setSelected] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)

  const toggleIndex = (originalIdx: number) => {
    if (disabled || submitted) return
    setSelected((prev) =>
      prev.includes(originalIdx)
        ? prev.filter((i) => i !== originalIdx)
        : [...prev, originalIdx],
    )
  }

  const handleCheck = () => {
    if (selected.length === 0 || disabled || submitted) return
    setSubmitted(true)
    const correctSet = new Set(question.correctIndices)
    const isExactMatch =
      selected.length === correctSet.size &&
      selected.every((idx) => correctSet.has(idx))
    onSubmit({
      correct: isExactMatch,
      marksAwarded: isExactMatch ? question.marks : 0,
    })
  }

  const correctSet = new Set(question.correctIndices)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>Select all options that apply (exact match required)</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-slate-700 tabular-nums dark:bg-slate-800 dark:text-slate-300">
          {selected.length} selected
        </span>
      </div>

      <div className="space-y-2.5">
        {shuffledOptions.map((option) => {
          const isSelected = selected.includes(option.originalIndex)
          const isCorrect = correctSet.has(option.originalIndex)

          let cardClass =
            'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700/80 dark:bg-slate-900/40 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/30'

          if (submitted) {
            if (isSelected && isCorrect) {
              cardClass =
                'border-emerald-500 bg-emerald-50/80 dark:border-emerald-400 dark:bg-emerald-950/40'
            } else if (isSelected && !isCorrect) {
              cardClass =
                'border-rose-400 bg-rose-50/80 dark:border-rose-500 dark:bg-rose-950/40'
            } else if (!isSelected && revealCorrect && isCorrect) {
              cardClass =
                'border-amber-400 bg-amber-50/70 dark:border-amber-500/70 dark:bg-amber-950/30'
            } else {
              cardClass =
                'border-slate-200/70 bg-slate-50/50 opacity-65 dark:border-slate-800 dark:bg-slate-900/20'
            }
          } else if (isSelected) {
            cardClass =
              'border-indigo-600 bg-indigo-50/80 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/45'
          }

          return (
            <button
              key={option.originalIndex}
              type="button"
              disabled={disabled || submitted}
              onClick={() => toggleIndex(option.originalIndex)}
              role="checkbox"
              aria-checked={isSelected}
              className={`sparx-press flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-colors ${cardClass}`}
            >
              {isSelected ? (
                <SquareCheck className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
              ) : (
                <Square className="h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500" />
              )}
              <span className="flex-1 text-sm leading-snug font-medium text-slate-800 sm:text-[15px] dark:text-slate-100">
                {option.text}
              </span>
              {submitted && isSelected && isCorrect && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                  <Check className="h-3 w-3" /> Right
                </span>
              )}
              {submitted && isSelected && !isCorrect && (
                <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-900/60 dark:text-rose-300">
                  <X className="h-3 w-3" /> Incorrect
                </span>
              )}
              {submitted && !isSelected && revealCorrect && isCorrect && (
                <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-900/60 dark:text-amber-300">
                  Missed
                </span>
              )}
            </button>
          )
        })}
      </div>

      {!submitted && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            disabled={selected.length === 0 || disabled}
            onClick={handleCheck}
            className="sparx-press rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
          >
            Check Selection
          </button>
        </div>
      )}
    </div>
  )
}
