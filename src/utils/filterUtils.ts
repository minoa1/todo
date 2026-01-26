import type { Todo, FilterType, SortType, SortOrder, DateGroupBy } from '../types/todo'
import { PRIORITY_ORDER } from '../constants'
import { compareDates } from './dateUtils'

export const filterByStatus = (todos: Todo[], filter: FilterType): Todo[] => {
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed)
    case 'completed':
      return todos.filter(todo => todo.completed)
    default:
      return todos
  }
}

export const filterBySearch = (todos: Todo[], searchQuery: string): Todo[] => {
  if (!searchQuery.trim()) return todos
  const query = searchQuery.toLowerCase()
  return todos.filter(todo => todo.text.toLowerCase().includes(query))
}

export const filterByDate = (
  todos: Todo[],
  selectedDate: string | null,
  dateGroupBy: DateGroupBy
): Todo[] => {
  if (!selectedDate) return todos
  return todos.filter(todo => {
    const targetDate = dateGroupBy === 'dueDate' ? todo.dueDate : todo.createdAt
    return targetDate?.split('T')[0] === selectedDate
  })
}

export const filterByTags = (todos: Todo[], selectedTags: string[]): Todo[] => {
  if (selectedTags.length === 0) return todos
  return todos.filter(todo =>
    todo.tags && todo.tags.some(tagId => selectedTags.includes(tagId))
  )
}

export const sortTodos = (todos: Todo[], sortBy: SortType, sortOrder: SortOrder): Todo[] => {
  const sorted = [...todos]
  const multiplier = sortOrder === 'asc' ? 1 : -1

  sorted.sort((a, b) => {
    switch (sortBy) {
      case 'priority':
        return (PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]) * multiplier
      case 'dueDate':
        return compareDates(a.dueDate, b.dueDate, sortOrder === 'asc')
      case 'createdAt':
        return compareDates(a.createdAt, b.createdAt, sortOrder === 'asc')
      case 'name':
        return a.text.localeCompare(b.text, 'ko') * multiplier
      default:
        return 0
    }
  })

  return sorted
}

export const applyAllFilters = (
  todos: Todo[],
  filter: FilterType,
  searchQuery: string,
  selectedDate: string | null,
  dateGroupBy: DateGroupBy,
  selectedTags: string[],
  sortBy: SortType,
  sortOrder: SortOrder
): Todo[] => {
  let result = todos
  result = filterByStatus(result, filter)
  result = filterBySearch(result, searchQuery)
  result = filterByDate(result, selectedDate, dateGroupBy)
  result = filterByTags(result, selectedTags)
  result = sortTodos(result, sortBy, sortOrder)
  return result
}
