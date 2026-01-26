import { useState, useCallback, useMemo, memo } from 'react'
import { useTodos } from '../context/TodoContext'
import type { TodoStatus } from '../types/todo'
import { PRIORITY_LABELS } from '../constants'
import { formatDate } from '../utils/dateUtils'
import styles from './KanbanBoard.module.css'

const columns: { status: TodoStatus; title: string }[] = [
  { status: 'todo', title: '할 일' },
  { status: 'in-progress', title: '진행중' },
  { status: 'done', title: '완료' }
]

function KanbanBoard() {
  const { todos, updateTodoStatus, deleteTodo, searchQuery, selectedDate, dateGroupBy, tags } = useTodos()
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<TodoStatus | null>(null)

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesDate = !selectedDate || (() => {
        if (dateGroupBy === 'dueDate') {
          return todo.dueDate?.split('T')[0] === selectedDate
        }
        return todo.createdAt.split('T')[0] === selectedDate
      })()

      return matchesSearch && matchesDate
    })
  }, [todos, searchQuery, selectedDate, dateGroupBy])

  const handleDragStart = useCallback((e: React.DragEvent, todoId: string) => {
    e.dataTransfer.setData('todoId', todoId)
    e.dataTransfer.effectAllowed = 'move'
    setDraggedId(todoId)
  }, [])

  const handleDragEnd = useCallback(() => {
    setDraggedId(null)
    setDragOverColumn(null)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }, [])

  const handleDragEnter = useCallback((status: TodoStatus) => {
    setDragOverColumn(status)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    const relatedTarget = e.relatedTarget as HTMLElement
    if (!relatedTarget?.closest(`.${styles.column}`)) {
      setDragOverColumn(null)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent, status: TodoStatus) => {
    e.preventDefault()
    const todoId = e.dataTransfer.getData('todoId')
    updateTodoStatus(todoId, status)
    setDraggedId(null)
    setDragOverColumn(null)
  }, [updateTodoStatus])

  const getTodoTags = useCallback((tagIds: string[]) => {
    return tags.filter(tag => tagIds.includes(tag.id))
  }, [tags])

  const getColumnTodos = useCallback((status: TodoStatus) => {
    return filteredTodos.filter(todo => todo.status === status)
  }, [filteredTodos])

  return (
    <div className={styles.kanbanBoard} role="region" aria-label="칸반 보드">
      {columns.map(column => {
        const columnTodos = getColumnTodos(column.status)
        const isDropTarget = dragOverColumn === column.status

        return (
          <div
            key={column.status}
            className={`${styles.column} ${isDropTarget ? styles.dropTarget : ''}`}
            onDragOver={handleDragOver}
            onDragEnter={() => handleDragEnter(column.status)}
            onDragLeave={handleDragLeave}
            onDrop={e => handleDrop(e, column.status)}
            role="region"
            aria-label={`${column.title} 열`}
          >
            <div className={styles.columnHeader}>
              <h3>{column.title}</h3>
              <span className={styles.count} aria-label={`${columnTodos.length}개 항목`}>
                {columnTodos.length}
              </span>
            </div>
            <div className={styles.columnContent}>
              {columnTodos.length === 0 ? (
                <div className={styles.emptyColumn} role="status">
                  <span className={styles.emptyIcon}>
                    {column.status === 'todo' && '📋'}
                    {column.status === 'in-progress' && '⏳'}
                    {column.status === 'done' && '✅'}
                  </span>
                  <span className={styles.emptyText}>
                    {column.status === 'todo' && '할 일을 추가하세요'}
                    {column.status === 'in-progress' && '진행 중인 작업 없음'}
                    {column.status === 'done' && '완료된 작업 없음'}
                  </span>
                </div>
              ) : (
                columnTodos.map(todo => {
                  const todoTags = getTodoTags(todo.tags)
                  const isDragging = draggedId === todo.id

                  return (
                    <div
                      key={todo.id}
                      className={`${styles.card} ${isDragging ? styles.dragging : ''}`}
                      draggable
                      onDragStart={e => handleDragStart(e, todo.id)}
                      onDragEnd={handleDragEnd}
                      role="article"
                      aria-label={`${todo.text}, ${PRIORITY_LABELS[todo.priority]} 우선순위`}
                    >
                      <div className={styles.cardHeader}>
                        <span className={`${styles.priority} ${styles[todo.priority]}`}>
                          {PRIORITY_LABELS[todo.priority]}
                        </span>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => deleteTodo(todo.id)}
                          aria-label="삭제"
                        >
                          ×
                        </button>
                      </div>
                      <p className={styles.cardText}>{todo.text}</p>
                      {todoTags.length > 0 && (
                        <div className={styles.cardTags}>
                          {todoTags.map(tag => (
                            <span
                              key={tag.id}
                              className={styles.tagBadge}
                              style={{ background: tag.color }}
                            >
                              {tag.name}
                            </span>
                          ))}
                        </div>
                      )}
                      {todo.dueDate && (
                        <div className={styles.dueDate}>
                          📅 {formatDate(todo.dueDate)}
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default memo(KanbanBoard)
