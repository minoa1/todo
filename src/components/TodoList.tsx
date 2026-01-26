import { memo } from 'react'
import TodoItem from './TodoItem'
import { useFilteredTodos } from '../hooks/useFilteredTodos'
import { useTodos } from '../context/TodoContext'
import styles from './TodoList.module.css'

function TodoList() {
  const { todos, searchQuery, filter, selectedTags } = useTodos()
  const filteredTodos = useFilteredTodos()

  if (filteredTodos.length === 0) {
    const hasFilters = searchQuery || filter !== 'all' || selectedTags.length > 0
    const isEmpty = todos.length === 0

    return (
      <div className={styles.emptyState} role="status" aria-live="polite">
        <div className={styles.emptyIcon}>
          {isEmpty ? (
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2v6" />
              <path d="M12 22v-6" />
              <path d="M4.93 4.93l4.24 4.24" />
              <path d="M14.83 14.83l4.24 4.24" />
              <path d="M2 12h6" />
              <path d="M16 12h6" />
              <path d="M4.93 19.07l4.24-4.24" />
              <path d="M14.83 9.17l4.24-4.24" />
            </svg>
          ) : (
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
              <path d="M8 11h6" />
            </svg>
          )}
        </div>
        <p className={styles.emptyTitle}>
          {isEmpty ? '할 일이 없습니다' : '검색 결과가 없습니다'}
        </p>
        <p className={styles.emptySubtitle}>
          {isEmpty
            ? '새로운 할 일을 추가해보세요!'
            : hasFilters
              ? '필터 조건을 변경하거나 검색어를 수정해보세요.'
              : '할 일을 추가해보세요!'
          }
        </p>
      </div>
    )
  }

  return (
    <div className={styles.list} role="list" aria-label="할일 목록">
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}

export default memo(TodoList)
