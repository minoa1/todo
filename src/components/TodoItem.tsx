import { useState } from 'react'
import type { Todo, Priority } from '../types/todo'
import { useTodos } from '../context/TodoContext'
import styles from './TodoItem.module.css'

interface Props {
  todo: Todo
}

const priorityLabels: Record<Priority, string> = {
  low: '낮음',
  medium: '중간',
  high: '높음'
}

export default function TodoItem({ todo }: Props) {
  const { toggleTodo, updateTodo, deleteTodo } = useTodos()
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority)
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '')

  const handleSave = () => {
    if (!editText.trim()) return
    updateTodo(todo.id, editText.trim(), editPriority, editDueDate || null)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setEditPriority(todo.priority)
    setEditDueDate(todo.dueDate || '')
    setIsEditing(false)
  }

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed

  if (isEditing) {
    return (
      <div className={styles.item}>
        <div className={styles.editForm}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className={styles.editInput}
            autoFocus
          />
          <div className={styles.editOptions}>
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as Priority)}
              className={styles.editSelect}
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
            />
          </div>
          <div className={styles.editActions}>
            <button onClick={handleSave} className={styles.saveButton}>저장</button>
            <button onClick={handleCancel} className={styles.cancelButton}>취소</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.item} ${todo.completed ? styles.completed : ''}`}>
      <div className={styles.checkbox} onClick={() => toggleTodo(todo.id)}>
        {todo.completed && <span className={styles.checkmark}>✓</span>}
      </div>
      <div className={styles.content}>
        <span className={styles.text}>{todo.text}</span>
        <div className={styles.meta}>
          <span className={`${styles.priority} ${styles[todo.priority]}`}>
            {priorityLabels[todo.priority]}
          </span>
          {todo.dueDate && (
            <span className={`${styles.dueDate} ${isOverdue ? styles.overdue : ''}`}>
              {todo.dueDate}
            </span>
          )}
        </div>
      </div>
      <div className={styles.actions}>
        <button onClick={() => setIsEditing(true)} className={styles.editButton}>
          수정
        </button>
        <button onClick={() => deleteTodo(todo.id)} className={styles.deleteButton}>
          삭제
        </button>
      </div>
    </div>
  )
}
