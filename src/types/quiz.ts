export type Difficulty = 'foundation' | 'core' | 'exam-challenge'

export type QuestionType =
  | 'mcq'
  | 'multi-select'
  | 'fill-blanks'
  | 'matching'
  | 'categorise'
  | 'short-answer'

export type SubjectAccentColor =
  | 'indigo'
  | 'teal'
  | 'emerald'
  | 'blue'
  | 'violet'
  | 'amber'
  | 'rose'
  | 'cyan'

export type SubjectIconName =
  | 'monitor'
  | 'flask-conical'
  | 'calculator'
  | 'book-open'
  | 'globe'
  | 'cpu'
  | 'atom'
  | 'microscope'
  | 'landmark'
  | 'code-2'
  | 'briefcase'
  | 'heart-pulse'
  | 'music'
  | 'palette'
  | 'scale'

export interface KeyTerm {
  term: string
  definition: string
}

export interface KnowledgeCard {
  summary: string
  keyTerms: KeyTerm[]
  examTips: string[]
}

export interface BaseQuestion {
  /** Sparx-style unique code, e.g. "ICT-1.2.3-Q01" */
  id: string
  type: QuestionType
  difficulty: Difficulty
  prompt: string
  scenario?: string
  hint: string
  explanation: string
  marks: number
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq'
  options: string[]
  correctIndex: number
}

export interface MultiSelectQuestion extends BaseQuestion {
  type: 'multi-select'
  options: string[]
  /** Exact 0-based indices that must all be selected (no extras, no omissions). */
  correctIndices: number[]
}

export interface FillBlanksQuestion extends BaseQuestion {
  type: 'fill-blanks'
  /**
   * Static text chunks around blanks. There are `segments.length - 1` blanks.
   * Example: ["A ", " converts domain names into ", " addresses."] -> 2 blanks.
   */
  segments: string[]
  /** Correct chip text for each blank, in order (`answers.length === segments.length - 1`). */
  answers: string[]
  /** Interactive word-bank chips (must contain all `answers` plus distractors). */
  wordBank: string[]
}

export interface MatchingPair {
  id: string
  left: string
  right: string
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching'
  pairs: MatchingPair[]
}

export interface CategoriseBucket {
  id: string
  label: string
  description?: string
}

export interface CategoriseItem {
  id: string
  text: string
  categoryId: string
}

export interface CategoriseQuestion extends BaseQuestion {
  type: 'categorise'
  categories: CategoriseBucket[]
  items: CategoriseItem[]
}

export interface MarkSchemePoint {
  id: string
  point: string
  /** Case-insensitive keywords/phrases detected in student text to give live cues. */
  keywords: string[]
  marks: number
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short-answer'
  placeholder?: string
  modelAnswer: string
  markScheme: MarkSchemePoint[]
  /** Minimum self-awarded marks to count as mastered (defaults to ceil(marks * 0.6)). */
  minPassMarks?: number
}

export type Question =
  | McqQuestion
  | MultiSelectQuestion
  | FillBlanksQuestion
  | MatchingQuestion
  | CategoriseQuestion
  | ShortAnswerQuestion

export interface Topic {
  id: string
  code: string
  title: string
  knowledgeCard: KnowledgeCard
  questions: Question[]
}

export interface Unit {
  id: string
  code: string
  title: string
  description?: string
  topics: Topic[]
}

export interface Subject {
  id: string
  name: string
  examBoard: string
  code: string
  description: string
  accentColor: SubjectAccentColor
  icon: SubjectIconName
  units: Unit[]
}

export type QuizMode = 'practice' | 'exam' | 'recall' | 'review-mistakes'

export type MasteryStatus = 'not-started' | 'in-progress' | 'mastered'
