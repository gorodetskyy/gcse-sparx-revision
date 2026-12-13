import type { Unit } from '../../../types/quiz'
import { unit1_3_topicsA } from './unit1-3a'
import { unit1_3_topicsB } from './unit1-3b'

export const unit1_3: Unit = {
  id: 'ict-u1.3',
  code: '1.3',
  title:
    'Legal, moral, ethical, cultural and environmental impacts of IT and the need for cybersecurity',
  description:
    'Cyber threats, breach consequences, logical/physical/policy defences, ethics, UK IT legislation, sustainability, and digital footprints.',
  topics: [...unit1_3_topicsA, ...unit1_3_topicsB],
}
