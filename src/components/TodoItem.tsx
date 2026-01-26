import { useState, useCallback, memo } from 'react'
import type { Todo, Priority } from '../types/todo'
import { useTodos } from '../context/TodoContext'
import { PRIORITY_LABELS } from '../constants'
import styles from './TodoItem.module.css'

interface Props {
  todo: Todo
}

function TodoItem({ todo }: Props) {
  const { toggleTodo, updateTodo, deleteTodo, tags } = useTodos()
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority)
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '')
  const [editTags, setEditTags] = useState<string[]>(todo.tags)

  const handleSave = useCallback(() => {
    if (!editText.trim()) return
    updateTodo(todo.id, editText.trim(), editPriority, editDueDate || null, editTags)
    setIsEditing(false)
  }, [todo.id, editText, editPriority, editDueDate, editTags, updateTodo])

  const handleCancel = useCallback(() => {
    setEditText(todo.text)
    setEditPriority(todo.priority)
    setEditDueDate(todo.dueDate || '')
    setEditTags(todo.tags)
    setIsEditing(false)
  }, [todo])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleCancel()
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSave()
    }
  }, [handleCancel, handleSave])

  const toggleEditTag = useCallback((tagId: string) => {
    setEditTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    )
  }, [])

  const todoTags = tags.filter(tag => todo.tags.includes(tag.id))
  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed

  if (isEditing) {
    return (
      <div className={styles.item} role="article" aria-label={`${todo.text} 수정 중`}>
        <div className={styles.editForm}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className={styles.editInput}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="할 일 내용 수정"
          />
          <div className={styles.editOptions}>
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as Priority)}
              className={styles.editSelect}
              aria-label="우선순위"
            >
              <option value="low">낮음</option>
              <option value="medium">중간</option>
              <option value="high">높음</option>
            </select>
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className={styles.editDate}
              aria-label="마감일"
            />
          </div>
          {tags.length > 0 && (
            <div className={styles.editTags} role="group" aria-label="태그 수정">
              {tags.map(tag => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleEditTag(tag.id)}
                  className={`${styles.tagChip} ${editTags.includes(tag.id) ? styles.selected : ''}`}
                  style={{
                    '--tag-color': tag.color,
                    borderColor: editTags.includes(tag.id) ? tag.color : 'transparent'
                  } as React.CSSProperties}
                  aria-pressed={editTags.includes(tag.id)}
                >
                  <span className={styles.tagDot} style={{ background: tag.color }} />
                  {tag.name}
                </button>
              ))}
            </div>
          )}
          <div className={styles.editActions}>
            <button onClick={handleSave} className={styles.saveButton} aria-label="저장">저장</button>
            <button onClick={handleCancel} className={styles.cancelButton} aria-label="취소">취소</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`${styles.item} ${todo.completed ? styles.completed : ''}`}
      role="article"
      aria-label={`${todo.text}, ${todo.completed ? '완료됨' : '미완료'}`}
    >
      <div
        className={styles.checkbox}
        onClick={() => toggleTodo(todo.id)}
        onKeyDown={(e) => e.key === 'Enter' && toggleTodo(todo.id)}
        role="checkbox"
        aria-checked={todo.completed}
        tabIndex={0}
        aria-label={`${todo.text} ${todo.completed ? '완료 해제' : '완료 처리'}`}
      >
        {todo.completed && <span className={styles.checkmark}>✓</span>}
      </div>
      <div className={styles.content}>
        <span className={styles.text}>{todo.text}</span>
        <div className={styles.meta}>
          <span className={`${styles.priority} ${styles[todo.priority]}`}>
            {PRIORITY_LABELS[todo.priority]}
          </span>
          {todo.dueDate && (
            <span className={`${styles.dueDate} ${isOverdue ? styles.overdue : ''}`}>
              {todo.dueDate}
            </span>
          )}
        </div>
        {todoTags.length > 0 && (
          <div className={styles.tagDisplay}>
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
      </div>
      <div className={styles.actions}>
        <button
          onClick={() => setIsEditing(true)}
          className={styles.editButton}
          aria-label="수정"
        >
          수정
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className={styles.deleteButton}
          aria-label="삭제"
        >
          삭제
        </button>
      </div>
    </div>
  )
}

export default memo(TodoItem, (prevProps, nextProps) => {
  return (
    prevProps.todo.id === nextProps.todo.id &&
    prevProps.todo.text === nextProps.todo.text &&
    prevProps.todo.completed === nextProps.todo.completed &&
    prevProps.todo.priority === nextProps.todo.priority &&
    prevProps.todo.dueDate === nextProps.todo.dueDate &&
    prevProps.todo.status === nextProps.todo.status &&
    JSON.stringify(prevProps.todo.tags) === JSON.stringify(nextProps.todo.tags)
  )
})
