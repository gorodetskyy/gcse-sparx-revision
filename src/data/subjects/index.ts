import type { Subject } from '../../types/quiz'
import { wjecIctUnit1 } from './wjec-ict-unit1'

/**
 * Central Subject Registry.
 * To add any new GCSE subject, create its self-contained folder under
 * `src/data/subjects/<subject-id>/` and append the exported `Subject` here.
 * See `docs/ADD_SUBJECT_GUIDE.md` for full instructions and validation rules.
 */
export const SUBJECTS: Subject[] = [wjecIctUnit1]

export function getSubjectById(subjectId: string): Subject | undefined {
  return SUBJECTS.find((s) => s.id === subjectId)
}
