import { Check, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { McqQuestion } from '../../types/quiz'

interface McqRendererProps {
  question: McqQuestion
  disabled: boolean
  revealCorrect: boolean
  attemptKey: number
  /** Optional anti-streak target slot (0..options.length-1) assigned per session. */
  targetCorrectSlot?: number
  onSubmit: (result: { correct: boolean; marksAwarded: number }) => void
}

interface ShuffledOption {
  text: string
  originalIndex: number
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

function randomInt(maxExclusive: number): number {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    return buf[0] % maxExclusive
  }
  return Math.floor(Math.random() * maxExclusive)
}

function cryptoShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function buildShuffledOptions(
  options: readonly string[],
  correctIndex: number,
  targetCorrectSlot: number | undefined,
  attemptKey: number,
): ShuffledOption[] {
  const n = options.length
  const indexed: ShuffledOption[] = options.map((text, originalIndex) => ({
    text,
    originalIndex,
  }))

  if (targetCorrectSlot === undefined || n < 2) {
    return cryptoShuffle(indexed)
  }

  // On retries, move the correct option to a different random slot
  const baseSlot = ((targetCorrectSlot % n) + n) % n
  const chosenSlot =
    attemptKey === 0 ? baseSlot : (baseSlot + 1 + randomInt(n - 1)) % n

  const correctOpt = indexed[correctIndex]
  const distractors = cryptoShuffle(
    indexed.filter((_, idx) => idx !== correctIndex),
  )

  const result: ShuffledOption[] = []
  let dIdx = 0
  for (let pos = 0; pos < n; pos++) {
    if (pos === chosenSlot) {
      result.push(correctOpt)
    } else {
      result.push(distractors[dIdx++])
    }
  }
  return result
}

export function McqRenderer({
  question,
  disabled,
  revealCorrect,
  attemptKey,
  targetCorrectSlot,
  onSubmit,
}: McqRendererProps) {
  const [shuffledOptions] = useState<ShuffledOption[]>(() =>
    buildShuffledOptions(
      question.options,
      question.correctIndex,
      targetCorrectSlot,
      attemptKey,
    ),
  )
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleCheck = () => {
    if (selected === null || disabled || submitted) return
    setSubmitted(true)
    const chosen = shuffledOptions[selected]
    const correct = chosen?.originalIndex === question.correctIndex
    onSubmit({ correct, marksAwarded: correct ? question.marks : 0 })
  }

  useEffect(() => {
    if (disabled || submitted) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }
      const num = Number(e.key)
      if (num >= 1 && num <= shuffledOptions.length) {
        setSelected(num - 1)
      } else if (e.key === 'Enter' && selected !== null) {
        e.preventDefault()
        handleCheck()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <div className="space-y-4">
      <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
        {shuffledOptions.map((option, idx) => {
          const isSelected = selected === idx
          const isCorrect = option.originalIndex === question.correctIndex

          let cardClass =
            'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700/80 dark:bg-slate-900/40 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/30'
          let badgeClass =
            'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'

          if (submitted) {
            if (isSelected && isCorrect) {
              cardClass =
                'border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500/30 dark:border-emerald-400 dark:bg-emerald-950/40'
              badgeClass = 'bg-emerald-600 text-white'
            } else if (isSelected && !isCorrect) {
              cardClass =
                'border-rose-400 bg-rose-50/80 ring-1 ring-rose-400/30 dark:border-rose-500 dark:bg-rose-950/40'
              badgeClass = 'bg-rose-600 text-white'
            } else if (revealCorrect && isCorrect) {
              cardClass =
                'border-emerald-400 bg-emerald-50/50 dark:border-emerald-500/70 dark:bg-emerald-950/25'
              badgeClass = 'bg-emerald-600 text-white'
            } else {
              cardClass =
                'border-slate-200/70 bg-slate-50/50 opacity-65 dark:border-slate-800 dark:bg-slate-900/20'
            }
          } else if (isSelected) {
            cardClass =
              'border-indigo-600 bg-indigo-50/80 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/45'
            badgeClass = 'bg-indigo-600 text-white dark:bg-indigo-500'
          }

          return (
            <button
              key={option.originalIndex}
              type="button"
              disabled={disabled || submitted}
              onClick={() => setSelected(idx)}
              role="radio"
              aria-checked={isSelected}
              className={`sparx-press flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-colors ${cardClass}`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${badgeClass}`}
              >
                {LETTERS[idx] ?? idx + 1}
              </span>
              <span className="flex-1 text-sm leading-snug font-medium text-slate-800 sm:text-[15px] dark:text-slate-100">
                {option.text}
              </span>
              {submitted && isSelected && isCorrect && (
                <Check className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {submitted && isSelected && !isCorrect && (
                <X className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              {submitted && !isSelected && revealCorrect && isCorrect && (
                <Check className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
            </button>
          )
        })}
      </div>

      {!submitted && (
        <div className="flex items-center justify-between pt-2">
          <span className="hidden text-xs text-slate-400 sm:inline dark:text-slate-500">
            Tip: Press 1–{shuffledOptions.length} to pick, Enter to check
          </span>
          <button
            type="button"
            disabled={selected === null || disabled}
            onClick={handleCheck}
            className="sparx-press ml-auto rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
          >
            Check Answer
          </button>
        </div>
      )}
    </div>
  )
}
