import { useMemo } from 'react'
import { useTodos } from '../context/TodoContext'
import { applyAllFilters } from '../utils/filterUtils'

export function useFilteredTodos() {
  const {
    todos,
    filter,
    searchQuery,
    selectedDate,
    dateGroupBy,
    selectedTags,
    sortBy,
    sortOrder
  } = useTodos()

  const filteredTodos = useMemo(() => {
    return applyAllFilters(
      todos,
      filter,
      searchQuery,
      selectedDate,
      dateGroupBy,
      selectedTags,
      sortBy,
      sortOrder
    )
  }, [todos, filter, searchQuery, selectedDate, dateGroupBy, selectedTags, sortBy, sortOrder])

  return filteredTodos
}
