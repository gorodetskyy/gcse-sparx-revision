import type { SubjectAccentColor } from '../types/quiz'

export interface SubjectThemeClasses {
  badgeBg: string
  badgeText: string
  iconBg: string
  iconText: string
  barFill: string
  borderAccent: string
  ringFocus: string
  buttonPrimary: string
}

export const SUBJECT_THEMES: Record<SubjectAccentColor, SubjectThemeClasses> = {
  indigo: {
    badgeBg: 'bg-indigo-50 dark:bg-indigo-950/60',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
    iconBg: 'bg-indigo-600/10 dark:bg-indigo-400/15',
    iconText: 'text-indigo-600 dark:text-indigo-300',
    barFill: 'bg-indigo-600 dark:bg-indigo-400',
    borderAccent: 'border-indigo-500/40',
    ringFocus: 'focus-visible:ring-indigo-500',
    buttonPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  teal: {
    badgeBg: 'bg-teal-50 dark:bg-teal-950/60',
    badgeText: 'text-teal-700 dark:text-teal-300',
    iconBg: 'bg-teal-600/10 dark:bg-teal-400/15',
    iconText: 'text-teal-600 dark:text-teal-300',
    barFill: 'bg-teal-600 dark:bg-teal-400',
    borderAccent: 'border-teal-500/40',
    ringFocus: 'focus-visible:ring-teal-500',
    buttonPrimary: 'bg-teal-600 hover:bg-teal-700 text-white',
  },
  emerald: {
    badgeBg: 'bg-emerald-50 dark:bg-emerald-950/60',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    iconBg: 'bg-emerald-600/10 dark:bg-emerald-400/15',
    iconText: 'text-emerald-600 dark:text-emerald-300',
    barFill: 'bg-emerald-600 dark:bg-emerald-400',
    borderAccent: 'border-emerald-500/40',
    ringFocus: 'focus-visible:ring-emerald-500',
    buttonPrimary: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  blue: {
    badgeBg: 'bg-blue-50 dark:bg-blue-950/60',
    badgeText: 'text-blue-700 dark:text-blue-300',
    iconBg: 'bg-blue-600/10 dark:bg-blue-400/15',
    iconText: 'text-blue-600 dark:text-blue-300',
    barFill: 'bg-blue-600 dark:bg-blue-400',
    borderAccent: 'border-blue-500/40',
    ringFocus: 'focus-visible:ring-blue-500',
    buttonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  violet: {
    badgeBg: 'bg-violet-50 dark:bg-violet-950/60',
    badgeText: 'text-violet-700 dark:text-violet-300',
    iconBg: 'bg-violet-600/10 dark:bg-violet-400/15',
    iconText: 'text-violet-600 dark:text-violet-300',
    barFill: 'bg-violet-600 dark:bg-violet-400',
    borderAccent: 'border-violet-500/40',
    ringFocus: 'focus-visible:ring-violet-500',
    buttonPrimary: 'bg-violet-600 hover:bg-violet-700 text-white',
  },
  amber: {
    badgeBg: 'bg-amber-50 dark:bg-amber-950/60',
    badgeText: 'text-amber-700 dark:text-amber-300',
    iconBg: 'bg-amber-600/10 dark:bg-amber-400/15',
    iconText: 'text-amber-600 dark:text-amber-300',
    barFill: 'bg-amber-600 dark:bg-amber-400',
    borderAccent: 'border-amber-500/40',
    ringFocus: 'focus-visible:ring-amber-500',
    buttonPrimary: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  rose: {
    badgeBg: 'bg-rose-50 dark:bg-rose-950/60',
    badgeText: 'text-rose-700 dark:text-rose-300',
    iconBg: 'bg-rose-600/10 dark:bg-rose-400/15',
    iconText: 'text-rose-600 dark:text-rose-300',
    barFill: 'bg-rose-600 dark:bg-rose-400',
    borderAccent: 'border-rose-500/40',
    ringFocus: 'focus-visible:ring-rose-500',
    buttonPrimary: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  cyan: {
    badgeBg: 'bg-cyan-50 dark:bg-cyan-950/60',
    badgeText: 'text-cyan-700 dark:text-cyan-300',
    iconBg: 'bg-cyan-600/10 dark:bg-cyan-400/15',
    iconText: 'text-cyan-600 dark:text-cyan-300',
    barFill: 'bg-cyan-600 dark:bg-cyan-400',
    borderAccent: 'border-cyan-500/40',
    ringFocus: 'focus-visible:ring-cyan-500',
    buttonPrimary: 'bg-cyan-600 hover:bg-cyan-700 text-white',
  },
}
