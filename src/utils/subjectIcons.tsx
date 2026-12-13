import {
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  Code2,
  Cpu,
  FlaskConical,
  Globe,
  HeartPulse,
  Landmark,
  Microscope,
  Monitor,
  Music,
  Palette,
  Scale,
  type LucideProps,
} from 'lucide-react'
import type { ComponentType } from 'react'
import type { SubjectIconName } from '../types/quiz'

const ICON_MAP: Record<SubjectIconName, ComponentType<LucideProps>> = {
  monitor: Monitor,
  'flask-conical': FlaskConical,
  calculator: Calculator,
  'book-open': BookOpen,
  globe: Globe,
  cpu: Cpu,
  atom: Atom,
  microscope: Microscope,
  landmark: Landmark,
  'code-2': Code2,
  briefcase: Briefcase,
  'heart-pulse': HeartPulse,
  music: Music,
  palette: Palette,
  scale: Scale,
}

export function SubjectIcon({
  name,
  ...props
}: { name: SubjectIconName } & LucideProps) {
  const Icon = ICON_MAP[name] ?? BookOpen
  return <Icon {...props} />
}
