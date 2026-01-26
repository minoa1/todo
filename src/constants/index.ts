import type { Priority } from '../types/todo'

export const STORAGE_KEYS = {
  TODOS: 'react-todolist',
  DARK_MODE: 'react-todolist-darkmode',
  TAGS: 'react-todolist-tags'
} as const

export const PRIORITY_COLORS: Record<Priority, { bg: string; color: string; darkBg: string; darkColor: string }> = {
  low: { bg: '#e3f2fd', color: '#1976d2', darkBg: '#1e3a5f', darkColor: '#64b5f6' },
  medium: { bg: '#fff3e0', color: '#f57c00', darkBg: '#4a3728', darkColor: '#ffb74d' },
  high: { bg: '#ffebee', color: '#d32f2f', darkBg: '#4a2828', darkColor: '#ef5350' }
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: '낮음',
  medium: '중간',
  high: '높음'
}

export const DEFAULT_TAG_COLORS = [
  '#ef5350', // red
  '#ec407a', // pink
  '#ab47bc', // purple
  '#7e57c2', // deep purple
  '#5c6bc0', // indigo
  '#42a5f5', // blue
  '#26c6da', // cyan
  '#26a69a', // teal
  '#66bb6a', // green
  '#ffca28', // amber
  '#ff7043', // deep orange
  '#8d6e63'  // brown
]

export const SORT_OPTIONS = [
  { value: 'createdAt', label: '생성일' },
  { value: 'dueDate', label: '마감일' },
  { value: 'priority', label: '우선순위' },
  { value: 'name', label: '이름' }
] as const

export const PRIORITY_ORDER: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2
}
