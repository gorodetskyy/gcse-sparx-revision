import type { Subject } from '../../../types/quiz'
import { unit1_1 } from './unit1-1'
import { unit1_2 } from './unit1-2'
import { unit1_3 } from './unit1-3'

export const wjecIctUnit1: Subject = {
  id: 'wjec-ict-unit1',
  name: 'ICT Unit 1: ICT in Society',
  examBoard: 'WJEC Level 1/2',
  code: '5539U1',
  description:
    'Complete specification coverage of hardware, software, IT services, data fitness, validation & verification, networks, connectivity, cybersecurity, ethics, legislation, environmental impacts, and digital footprints.',
  accentColor: 'indigo',
  icon: 'monitor',
  units: [unit1_1, unit1_2, unit1_3],
}
