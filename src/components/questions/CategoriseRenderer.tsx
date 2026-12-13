import { Check, GripVertical, RotateCcw, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { CategoriseQuestion } from '../../types/quiz'
import { seededShuffle } from '../../utils/quizHelpers'

interface CategoriseRendererProps {
  question: CategoriseQuestion
  disabled: boolean
  revealCorrect: boolean
  attemptKey: number
  onSubmit: (result: { correct: boolean; marksAwarded: number }) => void
}

export function CategoriseRenderer({
  question,
  disabled,
  revealCorrect,
  attemptKey,
  onSubmit,
}: CategoriseRendererProps) {
  const shuffledItems = useMemo(
    () => seededShuffle(question.items, `${question.id}-cat-${attemptKey}`),
    [question.id, question.items, attemptKey],
  )

  // Maps itemId -> categoryId
  const [placements, setPlacements] = useState<Record<string, string>>({})
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null)
  const [dragOverCat, setDragOverCat] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const unplacedItems = shuffledItems.filter((item) => !placements[item.id])
  const allPlaced = unplacedItems.length === 0

  const placeItem = (itemId: string, categoryId: string) => {
    if (disabled || submitted) return
    setPlacements((prev) => ({ ...prev, [itemId]: categoryId }))
    setSelectedItemId(null)
  }

  const removeItem = (itemId: string) => {
    if (disabled || submitted) return
    setPlacements((prev) => {
      const next = { ...prev }
      delete next[itemId]
      return next
    })
  }

  const handleBucketClick = (categoryId: string) => {
    if (disabled || submitted) return
    if (selectedItemId) {
      placeItem(selectedItemId, categoryId)
    } else if (unplacedItems.length === 1) {
      // Convenience: if only one item left in tray, clicking bucket drops it right in
      placeItem(unplacedItems[0].id, categoryId)
    }
  }

  const handleCheck = () => {
    if (!allPlaced || disabled || submitted) return
    setSubmitted(true)
    const isAllCorrect = question.items.every(
      (item) => placements[item.id] === item.categoryId,
    )
    onSubmit({
      correct: isAllCorrect,
      marksAwarded: isAllCorrect ? question.marks : 0,
    })
  }

  const categoryLabelById = useMemo(() => {
    const map: Record<string, string> = {}
    for (const c of question.categories) map[c.id] = c.label
    return map
  }, [question.categories])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>
          Click an item then click a bucket — or drag &amp; drop items into the
          correct category.
        </span>
        {!submitted && Object.keys(placements).length > 0 && (
          <button
            type="button"
            onClick={() => {
              setPlacements({})
              setSelectedItemId(null)
            }}
            className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      {/* Unplaced items tray */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragOverCat('__tray')
        }}
        onDragLeave={() => setDragOverCat(null)}
        onDrop={(e) => {
          e.preventDefault()
          const itemId = e.dataTransfer.getData('text/plain')
          if (itemId) removeItem(itemId)
          setDragOverCat(null)
        }}
        className={`min-h-[64px] rounded-xl border border-dashed p-3 transition-colors ${
          dragOverCat === '__tray'
            ? 'border-indigo-400 bg-indigo-50/50 dark:border-indigo-500 dark:bg-indigo-950/30'
            : 'border-slate-300 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-900/40'
        }`}
      >
        {unplacedItems.length === 0 ? (
          <p className="py-1.5 text-center text-xs font-medium text-slate-400 dark:text-slate-500">
            All items sorted! Click any item inside a bucket to move it back.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {unplacedItems.map((item) => {
              const isSelected = selectedItemId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable={!disabled && !submitted}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', item.id)
                    setSelectedItemId(item.id)
                  }}
                  onClick={() =>
                    setSelectedItemId((prev) =>
                      prev === item.id ? null : item.id,
                    )
                  }
                  disabled={disabled || submitted}
                  className={`sparx-press inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold shadow-2xs transition-colors ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 text-white ring-2 ring-indigo-500/30'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-400'
                  }`}
                >
                  <GripVertical className="h-3.5 w-3.5 opacity-50" />
                  <span>{item.text}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Category Buckets */}
      <div
        className={`grid grid-cols-1 gap-3 ${
          question.categories.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
        }`}
      >
        {question.categories.map((cat) => {
          const itemsInBucket = shuffledItems.filter(
            (i) => placements[i.id] === cat.id,
          )
          const isDropTarget = dragOverCat === cat.id || Boolean(selectedItemId)

          return (
            <div
              key={cat.id}
              onClick={() => handleBucketClick(cat.id)}
              onDragOver={(e) => {
                e.preventDefault()
                setDragOverCat(cat.id)
              }}
              onDragLeave={() => setDragOverCat(null)}
              onDrop={(e) => {
                e.preventDefault()
                const itemId = e.dataTransfer.getData('text/plain')
                if (itemId) placeItem(itemId, cat.id)
                setDragOverCat(null)
              }}
              className={`flex min-h-[150px] flex-col rounded-xl border-2 p-3.5 transition-colors ${
                dragOverCat === cat.id
                  ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-950/40'
                  : isDropTarget && !submitted
                    ? 'cursor-pointer border-indigo-300/80 bg-white hover:border-indigo-500 dark:border-indigo-500/40 dark:bg-slate-900/60 dark:hover:border-indigo-400'
                    : 'border-slate-200 bg-white dark:border-slate-700/80 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2.5 border-b border-slate-100 pb-2 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {cat.label}
                  </h4>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600 tabular-nums dark:bg-slate-800 dark:text-slate-300">
                    {itemsInBucket.length}
                  </span>
                </div>
                {cat.description && (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {cat.description}
                  </p>
                )}
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {itemsInBucket.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-200 p-3 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
                    {selectedItemId
                      ? 'Click here to place selected item'
                      : 'Drop items here'}
                  </div>
                ) : (
                  itemsInBucket.map((item) => {
                    const isCorrect = submitted && item.categoryId === cat.id
                    const isWrong = submitted && item.categoryId !== cat.id

                    let itemCls =
                      'border-indigo-200 bg-indigo-50/70 text-slate-800 hover:bg-indigo-100/70 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-slate-100'
                    if (submitted) {
                      itemCls = isCorrect
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-500/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500/60 dark:bg-rose-950/40 dark:text-rose-200'
                    }

                    return (
                      <button
                        key={item.id}
                        type="button"
                        draggable={!disabled && !submitted}
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', item.id)
                        }}
                        disabled={disabled || submitted}
                        onClick={(e) => {
                          e.stopPropagation()
                          removeItem(item.id)
                        }}
                        title={submitted ? undefined : 'Click to return to tray'}
                        className={`sparx-press flex items-start justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-semibold sm:text-sm ${itemCls}`}
                      >
                        <span className="flex-1">
                          {item.text}
                          {isWrong && revealCorrect && (
                            <span className="mt-1 block text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                              Belongs in: {categoryLabelById[item.categoryId]}
                            </span>
                          )}
                        </span>
                        {submitted && isCorrect && (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                        {submitted && isWrong && (
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                        )}
                      </button>
                    )
                  })
                )}
              </div>
            </div>
          )
        })}
      </div>

      {!submitted && (
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
            {Object.keys(placements).length} / {question.items.length} sorted
          </span>
          <button
            type="button"
            disabled={!allPlaced || disabled}
            onClick={handleCheck}
            className="sparx-press rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
          >
            Check Categories
          </button>
        </div>
      )}
    </div>
  )
}
