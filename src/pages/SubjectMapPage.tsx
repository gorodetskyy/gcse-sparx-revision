import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Play,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KnowledgeDrawer } from '../components/KnowledgeDrawer'
import { useProgress } from '../context/progressStore'
import { getSubjectById } from '../data/subjects'
import type { MasteryStatus, Topic } from '../types/quiz'
import {
  getSubjectStats,
  getTopicStats,
  getUnitStats,
} from '../utils/quizHelpers'
import { SubjectIcon } from '../utils/subjectIcons'
import { SUBJECT_THEMES } from '../utils/subjectThemes'

type FilterOption = 'all' | MasteryStatus

export function SubjectMapPage() {
  const { subjectId } = useParams<{ subjectId: string }>()
  const { progress } = useProgress()
  const subject = subjectId ? getSubjectById(subjectId) : undefined

  const [filter, setFilter] = useState<FilterOption>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [collapsedUnits, setCollapsedUnits] = useState<Record<string, boolean>>(
    {},
  )
  const [drawerTopic, setDrawerTopic] = useState<Topic | null>(null)

  const stats = useMemo(
    () => (subject ? getSubjectStats(subject, progress) : null),
    [subject, progress],
  )

  const nextRecommendedTopic = useMemo(() => {
    if (!subject) return null
    for (const unit of subject.units) {
      for (const topic of unit.topics) {
        const ts = getTopicStats(topic, progress)
        if (ts.status !== 'mastered') return topic
      }
    }
    return subject.units[0]?.topics[0] ?? null
  }, [subject, progress])

  if (!subject || !stats) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Subject not found
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          That GCSE subject does not exist in the registry.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Subject Hub
        </Link>
      </main>
    )
  }

  const theme = SUBJECT_THEMES[subject.accentColor]
  const qLower = searchQuery.trim().toLowerCase()

  const toggleUnit = (unitId: string) => {
    setCollapsedUnits((prev) => ({ ...prev, [unitId]: !prev[unitId] }))
  }

  return (
    <>
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6">
        {/* Back link */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Subjects
          </Link>
        </div>

        {/* Subject Hero Card */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#151E30]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <span
                className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ${theme.iconBg} ${theme.iconText}`}
              >
                <SubjectIcon name={subject.icon} className="h-7 w-7" />
              </span>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${theme.badgeBg} ${theme.badgeText}`}
                  >
                    {subject.examBoard}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Spec {subject.code}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    · {stats.totalTopics} subtopics · {stats.totalQuestions}{' '}
                    questions
                  </span>
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {subject.name}
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                  {subject.description}
                </p>
              </div>
            </div>

            {/* Smart Mode Launchers */}
            <div className="flex flex-wrap items-center gap-2.5">
              {nextRecommendedTopic && (
                <Link
                  to={`/subject/${subject.id}/practice/${nextRecommendedTopic.id}`}
                  className="sparx-press inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Continue {nextRecommendedTopic.code}
                </Link>
              )}
              <Link
                to={`/subject/${subject.id}/recall`}
                className="sparx-press inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <Shuffle className="h-4 w-4" />
                Quick Recall Mix (10 Qs)
              </Link>
            </div>
          </div>

          {/* Mastery Progress Bar */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3 dark:border-slate-800">
            <div className="sm:col-span-2">
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">
                  Overall Subject Mastery
                </span>
                <span className="font-mono text-teal-600 tabular-nums dark:text-teal-400">
                  {stats.masteredQuestions} / {stats.totalQuestions} questions (
                  {stats.pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-teal-500 transition-[width] duration-300 dark:bg-teal-400"
                  style={{ width: `${stats.pct}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 sm:justify-around dark:bg-slate-900/60">
              <div>
                <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Mastered
                </span>
                <span className="text-base font-extrabold text-slate-900 tabular-nums dark:text-white">
                  {stats.masteredTopics}/{stats.totalTopics}
                </span>
              </div>
              <div className="h-7 w-px bg-slate-200 dark:bg-slate-700" />
              <div>
                <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  1st-Try Acc.
                </span>
                <span className="text-base font-extrabold text-indigo-600 tabular-nums dark:text-indigo-400">
                  {stats.attemptedQuestions > 0 ? `${stats.accuracyPct}%` : '—'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Search Bar */}
        <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'All Topics' },
                { id: 'not-started', label: 'Not Started' },
                { id: 'in-progress', label: 'In Progress' },
                { id: 'mastered', label: 'Mastered' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`sparx-press rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  filter === opt.id
                    ? 'bg-[#121E3D] text-white dark:bg-indigo-500'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#151E30] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search code (e.g. 1.2.3) or term..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700/80 dark:bg-[#151E30] dark:text-slate-100 dark:focus:border-indigo-400"
            />
          </div>
        </section>

        {/* Units & Subtopics Skill Map */}
        <div className="space-y-6">
          {subject.units.map((unit) => {
            const unitStats = getUnitStats(unit, progress)
            const isCollapsed = Boolean(collapsedUnits[unit.id])

            const visibleTopics = unit.topics.filter((topic) => {
              const tStats = getTopicStats(topic, progress)
              if (filter !== 'all' && tStats.status !== filter) return false
              if (!qLower) return true
              const inTitle =
                topic.code.toLowerCase().includes(qLower) ||
                topic.title.toLowerCase().includes(qLower)
              const inTerms = topic.knowledgeCard.keyTerms.some(
                (kt) =>
                  kt.term.toLowerCase().includes(qLower) ||
                  kt.definition.toLowerCase().includes(qLower),
              )
              return inTitle || inTerms
            })

            if (visibleTopics.length === 0 && (filter !== 'all' || qLower)) {
              return null
            }

            return (
              <section
                key={unit.id}
                className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs dark:border-slate-800 dark:bg-[#151E30]"
              >
                {/* Unit Header */}
                <button
                  type="button"
                  onClick={() => toggleUnit(unit.id)}
                  className="flex w-full items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/80 px-5 py-4 text-left transition-colors hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900/80"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#121E3D] px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-indigo-600">
                        Unit {unit.code}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                        {unitStats.masteredTopics} / {unitStats.totalTopics}{' '}
                        topics mastered
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                      {unit.title}
                    </h2>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <div className="hidden w-28 sm:block">
                      <div className="mb-1 text-right font-mono text-xs font-bold text-teal-600 tabular-nums dark:text-teal-400">
                        {unitStats.pct}%
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full bg-teal-500 transition-[width] duration-300 dark:bg-teal-400"
                          style={{ width: `${unitStats.pct}%` }}
                        />
                      </div>
                    </div>
                    {isCollapsed ? (
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    ) : (
                      <ChevronUp className="h-5 w-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Subtopic Cards */}
                {!isCollapsed && (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {visibleTopics.map((topic) => {
                      const tStats = getTopicStats(topic, progress)

                      let statusBadge = (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                          Not Started
                        </span>
                      )
                      if (tStats.status === 'mastered') {
                        statusBadge = (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Mastered
                          </span>
                        )
                      } else if (tStats.status === 'in-progress') {
                        statusBadge = (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                            <Sparkles className="h-3 w-3" />
                            In Progress
                          </span>
                        )
                      }

                      return (
                        <div
                          key={topic.id}
                          className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-slate-50/70 lg:flex-row lg:items-center dark:hover:bg-slate-800/30"
                        >
                          <div className="min-w-0 flex-1 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                                {topic.code}
                              </span>
                              {statusBadge}
                              <span className="text-xs font-medium text-slate-400 tabular-nums">
                                {topic.questions.length} questions
                              </span>
                            </div>

                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                              {topic.title}
                            </h3>

                            {/* Progress bar */}
                            <div className="flex max-w-md items-center gap-3">
                              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                                <div
                                  className={`h-full rounded-full transition-[width] duration-300 ${
                                    tStats.status === 'mastered'
                                      ? 'bg-emerald-500 dark:bg-emerald-400'
                                      : 'bg-indigo-500 dark:bg-indigo-400'
                                  }`}
                                  style={{ width: `${tStats.pct}%` }}
                                />
                              </div>
                              <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                                {tStats.mastered}/{tStats.total}
                              </span>
                            </div>
                          </div>

                          {/* Topic Quick Actions */}
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setDrawerTopic(topic)}
                              className="sparx-press inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-teal-400 hover:bg-teal-50/60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-teal-500/60"
                            >
                              <BookOpen className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                              Knowledge Card
                            </button>

                            <Link
                              to={`/subject/${subject.id}/exam/${topic.id}`}
                              className="sparx-press inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-amber-400 hover:bg-amber-50/60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-amber-500/60"
                            >
                              <Clock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                              Exam Mode
                            </Link>

                            <Link
                              to={`/subject/${subject.id}/practice/${topic.id}`}
                              className="sparx-press inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                            >
                              <Play className="h-3.5 w-3.5 fill-current" />
                              Practice
                            </Link>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </main>

      <KnowledgeDrawer
        topic={drawerTopic}
        open={drawerTopic !== null}
        onClose={() => setDrawerTopic(null)}
      />
    </>
  )
}
