import { BookOpen, Lightbulb, Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { Topic } from '../types/quiz'

interface KnowledgeDrawerProps {
  topic: Topic | null
  open: boolean
  onClose: () => void
}

export function KnowledgeDrawer({
  topic,
  open,
  onClose,
}: KnowledgeDrawerProps) {
  if (!open || !topic) return null
  return <KnowledgeDrawerContent key={topic.id} topic={topic} onClose={onClose} />
}

function KnowledgeDrawerContent({
  topic,
  onClose,
}: {
  topic: Topic
  onClose: () => void
}) {
  const [termQuery, setTermQuery] = useState('')

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const filteredTerms = useMemo(() => {
    const q = termQuery.trim().toLowerCase()
    if (!q) return topic.knowledgeCard.keyTerms
    return topic.knowledgeCard.keyTerms.filter(
      (kt) =>
        kt.term.toLowerCase().includes(q) ||
        kt.definition.toLowerCase().includes(q),
    )
  }, [topic, termQuery])

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="knowledge-drawer-title"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 dark:border-slate-700/80 dark:bg-[#151E30]"
        style={{ transitionTimingFunction: 'var(--ease-drawer)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#121E3D] px-6 py-5 text-white dark:border-slate-700/80">
          <div className="min-w-0">
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-md bg-teal-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-teal-300 ring-1 ring-teal-400/30">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Knowledge Card · {topic.code}</span>
            </div>
            <h2
              id="knowledge-drawer-title"
              className="text-lg leading-snug font-bold text-white"
            >
              {topic.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="sparx-press shrink-0 rounded-lg bg-white/10 p-2 text-slate-200 hover:bg-white/20"
            aria-label="Close Knowledge Card"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {/* Summary */}
          <section className="rounded-xl border border-indigo-200/80 bg-indigo-50/60 p-4 dark:border-indigo-500/30 dark:bg-indigo-950/30">
            <h3 className="mb-1.5 text-xs font-bold tracking-wide text-indigo-700 uppercase dark:text-indigo-300">
              Core Concept Overview
            </h3>
            <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {topic.knowledgeCard.summary}
            </p>
          </section>

          {/* Exam Tips */}
          <section className="rounded-xl border border-amber-200/90 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-950/25">
            <div className="mb-2 flex items-center gap-2 text-amber-800 dark:text-amber-300">
              <Lightbulb className="h-4 w-4 shrink-0" />
              <h3 className="text-xs font-bold tracking-wide uppercase">
                Examiner Tips
              </h3>
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-amber-950/90 dark:text-amber-100/90">
              {topic.knowledgeCard.examTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Key Terms */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Key Definitions ({topic.knowledgeCard.keyTerms.length})
              </h3>
              <div className="relative w-full sm:w-56">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={termQuery}
                  onChange={(e) => setTermQuery(e.target.value)}
                  placeholder="Filter key terms..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-700/80">
              {filteredTerms.length === 0 ? (
                <p className="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
                  No key terms match &ldquo;{termQuery}&rdquo;.
                </p>
              ) : (
                filteredTerms.map((item) => (
                  <div
                    key={item.term}
                    className="bg-white p-3.5 dark:bg-slate-900/40"
                  >
                    <dt className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.term}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.definition}
                    </dd>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-6 py-3.5 dark:border-slate-700/80 dark:bg-slate-900/60">
          <button
            type="button"
            onClick={onClose}
            className="sparx-press w-full rounded-xl bg-[#121E3D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d2e5c] dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            Back to Question
          </button>
        </div>
      </aside>
    </div>
  )
}
