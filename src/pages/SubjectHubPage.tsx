import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  FolderPlus,
  Layers,
  Shuffle,
  Target,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProgress } from '../context/progressStore'
import { SUBJECTS } from '../data/subjects'
import { getSubjectStats } from '../utils/quizHelpers'
import { SubjectIcon } from '../utils/subjectIcons'
import { SUBJECT_THEMES } from '../utils/subjectThemes'

export function SubjectHubPage() {
  const { progress } = useProgress()

  const totals = SUBJECTS.reduce(
    (acc, subject) => {
      const s = getSubjectStats(subject, progress)
      acc.questions += s.totalQuestions
      acc.masteredQuestions += s.masteredQuestions
      acc.topics += s.totalTopics
      acc.masteredTopics += s.masteredTopics
      acc.attempted += s.attemptedQuestions
      return acc
    },
    {
      questions: 0,
      masteredQuestions: 0,
      topics: 0,
      masteredTopics: 0,
      attempted: 0,
    },
  )

  const overallAccuracy = (() => {
    const records = Object.values(progress.questions)
    if (records.length === 0) return 0
    const firstTry = records.filter((r) => r.firstTryCorrect).length
    return Math.round((firstTry / records.length) * 100)
  })()

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Hero / Progress Overview Banner */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs dark:border-slate-800 dark:bg-[#151E30]">
        <div className="bg-gradient-to-r from-[#121E3D] via-[#182852] to-[#13294B] px-6 py-7 text-white sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-300 ring-1 ring-teal-400/30">
                <Award className="h-3.5 w-3.5" />
                <span>Mastery-First GCSE Revision</span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Choose a subject and build lasting exam mastery
              </h1>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                Practise with adaptive retry loops, interactive matching and
                categorisation tasks, real exam-board scenarios, and instant
                Knowledge Cards.
              </p>
            </div>

            {SUBJECTS[0] && (
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/subject/${SUBJECTS[0].id}`}
                  className="sparx-press inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm hover:bg-teal-400"
                >
                  Open {SUBJECTS[0].name}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/subject/${SUBJECTS[0].id}/recall`}
                  className="sparx-press inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"
                >
                  <Shuffle className="h-4 w-4 text-teal-300" />
                  Quick Recall Mix
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 sm:grid-cols-4 sm:divide-y-0 dark:divide-slate-800">
          <div className="flex items-center gap-3.5 p-4 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Topics Mastered
              </p>
              <p className="text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                {totals.masteredTopics}{' '}
                <span className="text-xs font-semibold text-slate-400">
                  / {totals.topics}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Target className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                First-Try Accuracy
              </p>
              <p className="text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                {totals.attempted > 0 ? `${overallAccuracy}%` : '—'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Best Streak
              </p>
              <p className="text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                {progress.bestStreak}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Zap className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Total XP
              </p>
              <p className="text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                {progress.xp.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subject Hub Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              Your GCSE Subjects
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Select a subject to explore its full specification map and
              knowledge cards.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <Layers className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            {SUBJECTS.length} {SUBJECTS.length === 1 ? 'subject' : 'subjects'}{' '}
            installed · {totals.questions} questions
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SUBJECTS.map((subject) => {
            const stats = getSubjectStats(subject, progress)
            const theme = SUBJECT_THEMES[subject.accentColor]

            return (
              <article
                key={subject.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors hover:border-indigo-300 lg:col-span-2 dark:border-slate-800 dark:bg-[#151E30] dark:hover:border-indigo-500/60"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${theme.iconBg} ${theme.iconText}`}
                      >
                        <SubjectIcon name={subject.icon} className="h-6 w-6" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-md px-2 py-0.5 text-xs font-bold ${theme.badgeBg} ${theme.badgeText}`}
                          >
                            {subject.examBoard}
                          </span>
                          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                            Spec {subject.code}
                          </span>
                        </div>
                        <h3 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                          {subject.name}
                        </h3>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block text-2xl font-extrabold text-teal-600 tabular-nums dark:text-teal-400">
                        {stats.pct}%
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        mastered
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {subject.description}
                  </p>

                  {/* Progress bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-teal-500 transition-[width] duration-300 dark:bg-teal-400"
                        style={{ width: `${stats.pct}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                      <span>
                        {stats.masteredQuestions} of {stats.totalQuestions}{' '}
                        questions mastered
                      </span>
                      <span>
                        {stats.masteredTopics} / {stats.totalTopics} topics
                        complete
                      </span>
                    </div>
                  </div>

                  {/* Unit pills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {subject.units.map((u) => (
                      <span
                        key={u.id}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300"
                      >
                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          {u.code}
                        </span>
                        <span className="truncate max-w-[200px]">
                          {u.title}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Link
                    to={`/subject/${subject.id}`}
                    className="sparx-press inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    <BookOpen className="h-4 w-4" />
                    Open Topic Map
                  </Link>
                  <Link
                    to={`/subject/${subject.id}/recall`}
                    className="sparx-press inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-teal-300 hover:bg-teal-50/70 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-500/60"
                  >
                    <Shuffle className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    10-Q Recall Mix
                  </Link>
                </div>
              </article>
            )
          })}

          {/* Extensible Multi-Subject Architecture Info Card */}
          <aside className="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 dark:border-slate-700 dark:bg-slate-900/40">
            <div className="space-y-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <FolderPlus className="h-5 w-5" />
              </span>
              <div>
                <span className="inline-block rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
                  Modular Multi-Subject Ready
                </span>
                <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                  Add any GCSE subject next
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Want AQA Science, Edexcel Maths, OCR Computer Science, or
                  History? Drop a new subject folder into{' '}
                  <code className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[11px] text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    src/data/subjects/
                  </code>{' '}
                  and register it once — zero UI or quiz engine edits required.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                Built-in Schema &amp; Validation
              </p>
              <p className="mt-1 leading-relaxed text-slate-500 dark:text-slate-400">
                See{' '}
                <code className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                  docs/ADD_SUBJECT_GUIDE.md
                </code>{' '}
                and run{' '}
                <code className="font-mono text-[11px] text-teal-600 dark:text-teal-400">
                  npm run validate
                </code>{' '}
                when adding new specifications.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
