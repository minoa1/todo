export const toLocalDateString = (date: Date): string => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const formatDate = (dateString: string | null): string | null => {
  if (!dateString) return null
  const date = new Date(dateString)
  return date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })
}

export const isOverdue = (dueDate: string | null, completed: boolean): boolean => {
  if (!dueDate || completed) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dueDate)
  return due < today
}

export const compareDates = (a: string | null, b: string | null, ascending: boolean = true): number => {
  if (!a && !b) return 0
  if (!a) return ascending ? 1 : -1
  if (!b) return ascending ? -1 : 1
  const dateA = new Date(a).getTime()
  const dateB = new Date(b).getTime()
  return ascending ? dateA - dateB : dateB - dateA
}
